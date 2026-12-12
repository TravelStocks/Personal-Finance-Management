"use client";

import {useEffect, useMemo, useRef, useState, type ChangeEvent} from "react";
import {
  CalendarDays,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Copy,
  Download,
  FileSpreadsheet,
  History,
  ListChecks,
  LoaderCircle,
  Trash2,
  TriangleAlert,
  Upload,
  X,
} from "lucide-react";
import {undatedAmount, type DatedEntry, type LedgerMonth} from "./dated-ledger-model";
import {expenseMonth, expensePeriod} from "./expense-period";
import {reviewMoney} from "./finance-review-model";
import {inspectImportRows, mapImportSheets, readStatementFile} from "./statement-import-model";
import {
  importGroups,
  importKinds,
  type ImportBatch,
  type ImportKind,
  type ImportMapping,
  type ImportRow,
  type ImportSheet,
  type ImportState,
} from "./statement-import-types";
import "./statement-import.css";

type FilterMode = "all" | "pending" | "duplicate";
type RowInspection = {id: string; duplicate: string; errors: string[]; warnings: string[]};

const PAGE_SIZE = 50;
const MAX_TOTAL_SHEET_ROWS = 5000;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_RE = /^\d{4}-\d{2}$/;
const CNY_RE = /^(CNY|RMB|人民币|人民币元|元|156)$/i;
const FINANCIAL_FIELDS: Array<keyof ImportRow> = [
  "date",
  "amount",
  "kind",
  "group",
  "accountId",
  "description",
  "reference",
  "currency",
  "mode",
  "allocationId",
  "decision",
];
const INCOME_GROUP_IDS = new Set<string>(["salary", "otherIncome"]);
const INCOME_GROUPS = importGroups.filter((group) => INCOME_GROUP_IDS.has(group.id));
const EXPENSE_GROUPS = importGroups.filter((group) => !INCOME_GROUP_IDS.has(group.id));
const KIND_OPTIONS = Object.entries(importKinds) as Array<[ImportKind, string]>;
const MAPPING_FIELDS: Array<{key: keyof ImportMapping; label: string}> = [
  {key: "date", label: "日期"},
  {key: "amount", label: "金额"},
  {key: "debit", label: "支出 / 借方"},
  {key: "credit", label: "收入 / 贷方"},
  {key: "direction", label: "收支方向"},
  {key: "description", label: "摘要 / 说明"},
  {key: "reference", label: "交易单号"},
  {key: "currency", label: "币种"},
  {key: "status", label: "交易状态"},
];

function isValidDate(date: string) {
  if (!DATE_RE.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function sumAmount(values: number[]) {
  return values.reduce((total, value) => total + Math.round((Number.isFinite(value) ? value : 0) * 100), 0) / 100;
}

function dedupeStrings(list: string[]) {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of list) {
    const text = item.trim();
    if (!text || seen.has(text)) continue;
    seen.add(text);
    result.push(text);
  }
  return result;
}

function formatSavedAt(value: string) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value || "未知日期";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatPeriodToken(token: string) {
  if (!MONTH_RE.test(token)) return token;
  const range = expensePeriod(token);
  return `${token}（${range.start} 至 ${range.end}）`;
}

function collectPeriods(rows: ImportRow[]) {
  const months = new Set<string>();
  for (const row of rows) {
    if (isValidDate(row.date)) months.add(expenseMonth(row.date));
  }
  return [...months].sort().map((month) => {
    const range = expensePeriod(month);
    return {month, start: range.start, end: range.end, label: `${month}（${range.start} 至 ${range.end}）`};
  });
}

function getSheetColumns(sheet: ImportSheet) {
  const maxIndex = Math.max(0, sheet.rows.length - 1);
  const headerIndex = Math.max(0, Math.min(sheet.headerRow, maxIndex));
  const headerCells = sheet.rows[headerIndex] ?? [];
  let maxCols = headerCells.length;
  for (const row of sheet.rows.slice(0, 20)) {
    if (row.length > maxCols) maxCols = row.length;
  }
  return Array.from({length: maxCols}, (_, index) => {
    const rawHeader = (headerCells[index] ?? "").trim();
    return {
      index,
      label: rawHeader ? `第 ${index + 1} 列：${rawHeader}` : `第 ${index + 1} 列（空表头）`,
    };
  });
}

function getAllocationOptions(row: ImportRow, months: LedgerMonth[], entries: DatedEntry[]) {
  const calendar = isValidDate(row.date) ? row.date.slice(0, 7) : "";
  const orderedMonths = [...months].sort((a, b) => {
    if (calendar) {
      if (a.id === calendar && b.id !== calendar) return -1;
      if (b.id === calendar && a.id !== calendar) return 1;
    }
    return b.id.localeCompare(a.id);
  });
  const options: Array<{id: string; label: string; priority: number}> = [];

  if (row.kind === "income") {
    if (INCOME_GROUP_IDS.has(row.group)) {
      const name = row.group === "salary" ? "工资" : "其他收入";
      for (const month of orderedMonths) {
        const remaining = undatedAmount(month, entries, "income", row.group);
        options.push({
          id: `${month.id}|${row.group}`,
          label: `${month.id} · ${name} · 未标日期 ${reviewMoney(remaining)}`,
          priority: month.id === calendar ? 0 : 1,
        });
      }
    }
    return options;
  }

  if (row.kind === "expense" || row.kind === "refund") {
    for (const month of orderedMonths) {
      for (const budget of month.budgets) {
        if (budget.group !== row.group) continue;
        if (budget.reviewPeriod) {
          const matchesDate =
            isValidDate(row.date) &&
            budget.reviewPeriod.start <= row.date &&
            budget.reviewPeriod.end >= row.date;
          options.push({
            id: `${month.id}|${budget.id}`,
            label: `${month.id} · ${budget.name}（周复盘 ${budget.reviewPeriod.start}~${budget.reviewPeriod.end}）· 未标日期 ${reviewMoney(budget.actual)}`,
            priority: matchesDate ? 0 : 2,
          });
        } else {
          const remaining = undatedAmount(month, entries, "expense", budget.id);
          options.push({
            id: `${month.id}|${budget.id}`,
            label: `${month.id} · ${budget.name} · 未标日期 ${reviewMoney(remaining)}`,
            priority: month.id === calendar ? 1 : 3,
          });
        }
      }
    }
    options.sort((a, b) => a.priority - b.priority);
    return options;
  }

  return options;
}

function formatAllocationLabel(allocationId: string, months: LedgerMonth[]) {
  if (!allocationId) return "未指定";
  const [monthId, sourceId] = allocationId.split("|");
  if (!monthId || !sourceId) return allocationId;
  if (sourceId === "salary") return `${monthId} · 工资`;
  if (sourceId === "otherIncome") return `${monthId} · 其他收入`;
  const budget = months.find((item) => item.id === monthId)?.budgets.find((item) => item.id === sourceId);
  return budget ? `${monthId} · ${budget.name}` : allocationId;
}

function PositiveAmountInput({
  value,
  disabled,
  ariaLabel,
  onCommitValue,
}: {
  value: number;
  disabled?: boolean;
  ariaLabel: string;
  onCommitValue: (next: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const display = draft !== null ? draft : Number.isFinite(value) ? String(value) : "";

  return (
    <input
      type="number"
      min="0"
      step="0.01"
      inputMode="decimal"
      aria-label={ariaLabel}
      disabled={disabled}
      value={display}
      onFocus={() => setDraft(Number.isFinite(value) ? String(value) : "")}
      onChange={(event) => {
        const text = event.target.value;
        setDraft(text);
        if (text.trim() === "") return;
        const parsed = Number(text);
        if (Number.isFinite(parsed) && parsed >= 0) {
          onCommitValue(Math.round(parsed * 100) / 100);
        }
      }}
      onBlur={() => {
        if (draft !== null) {
          const trimmed = draft.trim();
          const parsed = Number(trimmed);
          if (trimmed === "") {
            onCommitValue(0);
          } else if (Number.isFinite(parsed)) {
            onCommitValue(Math.round(Math.abs(parsed) * 100) / 100);
          }
        }
        setDraft(null);
      }}
    />
  );
}

export default function StatementImportPanel(props: {
  state: ImportState;
  accounts: Array<{id: string; name: string}>;
  months: LedgerMonth[];
  entries: DatedEntry[];
  onChange: (next: ImportState) => void;
  onCommit: () => void;
  onBackup: () => void;
}) {
  const {state, accounts, months, entries, onChange, onCommit, onBackup} = props;

  const [readingFiles, setReadingFiles] = useState(false);
  const [committing, setCommitting] = useState(false);
  const [filter, setFilter] = useState<FilterMode>("all");
  const [page, setPage] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [confirmCommitOpen, setConfirmCommitOpen] = useState(false);
  const [confirmRegenOpen, setConfirmRegenOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const readingLockRef = useRef(false);
  const commitDialogRef = useRef<HTMLDialogElement>(null);
  const regenDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = commitDialogRef.current;
    if (!dialog) return;
    if (confirmCommitOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [confirmCommitOpen]);

  useEffect(() => {
    const dialog = regenDialogRef.current;
    if (!dialog) return;
    if (confirmRegenOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [confirmRegenOpen]);

  const accountNames = useMemo(() => new Map(accounts.map((account) => [account.id, account.name])), [accounts]);

  const inspectionResult = useMemo(() => {
    try {
      const list = inspectImportRows(state.rows, state.batches, entries, months);
      const map = new Map<string, RowInspection>();
      for (const item of list) map.set(item.id, item);
      return {map, error: ""};
    } catch (error) {
      return {
        map: new Map<string, RowInspection>(),
        error: error instanceof Error ? error.message : "校验核对清单时发生错误",
      };
    }
  }, [state.rows, state.batches, entries, months]);

  function applyState(next: ImportState, nextSuccess?: string) {
    try {
      setErrorMessage("");
      onChange(next);
      if (nextSuccess !== undefined) setSuccessMessage(nextSuccess);
      return true;
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(error instanceof Error ? error.message : "更新导入状态失败");
      return false;
    }
  }

  const busy = readingFiles || committing;

  async function handleFileSelect(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0 || readingLockRef.current || committing) return;

    readingLockRef.current = true;
    setReadingFiles(true);
    setErrorMessage("");
    setSuccessMessage("");

    const parsedSheets: ImportSheet[] = [];
    const failedFiles: string[] = [];

    try {
      for (const file of files) {
        try {
          const sheets = await readStatementFile(file);
          parsedSheets.push(...sheets);
        } catch (error) {
          const reason = error instanceof Error ? error.message : "无法读取该文件";
          failedFiles.push(`${file.name}：${reason}`);
        }
      }

      const seenIds = new Set(state.sheets.map((sheet) => sheet.id));
      const seenKeys = new Set(state.sheets.map((sheet) => `${sheet.fileHash}::${sheet.sheetName}`));
      const uniqueSheets: ImportSheet[] = [];
      const duplicateLabels: string[] = [];

      for (const sheet of parsedSheets) {
        const key = `${sheet.fileHash}::${sheet.sheetName}`;
        if (seenIds.has(sheet.id) || seenKeys.has(key)) {
          duplicateLabels.push(`${sheet.fileName} / ${sheet.sheetName}`);
          continue;
        }
        seenIds.add(sheet.id);
        seenKeys.add(key);
        uniqueSheets.push(sheet);
      }

      const existingRowCount = state.sheets.reduce((total, sheet) => total + sheet.rows.length, 0);
      const incomingRowCount = uniqueSheets.reduce((total, sheet) => total + sheet.rows.length, 0);
      const notices: string[] = [];
      if (duplicateLabels.length > 0) {
        notices.push(`已跳过重复暂存的工作表：${duplicateLabels.join("、")}`);
      }
      if (failedFiles.length > 0) {
        notices.push(`部分文件读取失败：${failedFiles.join("；")}`);
      }

      if (uniqueSheets.length > 0 && existingRowCount + incomingRowCount > MAX_TOTAL_SHEET_ROWS) {
        notices.unshift(
          `暂存总行数将达到 ${existingRowCount + incomingRowCount} 行，超过单批最多 ${MAX_TOTAL_SHEET_ROWS} 行限制，本次未添加；请分批导入或先移除已有工作表。`,
        );
        setErrorMessage(notices.join("；"));
        return;
      }

      if (uniqueSheets.length > 0) {
        const ok = applyState(
          {...state, sheets: [...state.sheets, ...uniqueSheets]},
          `已读取 ${uniqueSheets.length} 个工作表（共 ${incomingRowCount} 行，尚未修改账本）。`,
        );
        if (ok && notices.length > 0) {
          setErrorMessage(notices.join("；"));
        }
      } else if (notices.length > 0) {
        setErrorMessage(notices.join("；"));
      } else {
        setErrorMessage("所选文件未解析出可用工作表。");
      }
    } finally {
      readingLockRef.current = false;
      setReadingFiles(false);
    }
  }

  function updateSheet(sheetId: string, updater: (sheet: ImportSheet) => ImportSheet) {
    if (readingLockRef.current || readingFiles || committing) return;
    const nextSheets = state.sheets.map((sheet) => (sheet.id === sheetId ? updater(sheet) : sheet));
    applyState({...state, sheets: nextSheets});
  }

  function removeSheet(sheetId: string) {
    if (readingLockRef.current || readingFiles || committing) return;
    const removed = state.sheets.find((sheet) => sheet.id === sheetId);
    if (!removed) return;
    const nextSheets = state.sheets.filter((sheet) => sheet.id !== sheetId);
    const rows = state.rows.filter((row) => row.fileHash !== removed.fileHash || row.sheetName !== removed.sheetName);
    applyState({...state, sheets: nextSheets, rows}, "已移除所选工作表及其待核对流水。");
  }

  function executeGenerateRows() {
    if (readingLockRef.current || readingFiles || committing) return;
    try {
      setErrorMessage("");
      const nextRows = mapImportSheets(state.sheets);
      const ok = applyState(
        {...state, rows: nextRows},
        `已生成 ${nextRows.length} 条核对记录。`,
      );
      if (ok) {
        setFilter("all");
        setPage(1);
      }
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(error instanceof Error ? error.message : "生成核对清单失败");
    }
  }

  function handleGenerateClick() {
    if (state.sheets.length === 0 || readingLockRef.current || readingFiles || committing) return;
    if (state.rows.length > 0) {
      setConfirmRegenOpen(true);
      return;
    }
    executeGenerateRows();
  }

  function updateRow(rowId: string, updater: (row: ImportRow) => ImportRow) {
    if (readingLockRef.current || readingFiles || committing) return;
    const nextRows = state.rows.map((row) => {
      if (row.id !== rowId) return row;
      const updated = updater(row);
      const financialChanged = FINANCIAL_FIELDS.some((field) => updated[field] !== row[field]);
      return financialChanged ? {...updated, reviewed: false} : updated;
    });
    applyState({...state, rows: nextRows});
  }

  function handleKindChange(row: ImportRow, nextKind: ImportKind) {
    updateRow(row.id, (current) => {
      let nextGroup = current.group;
      let nextAllocationId = "";
      let nextMode = current.mode;

      if (nextKind === "income") {
        if (!INCOME_GROUP_IDS.has(nextGroup)) nextGroup = "otherIncome";
        if (nextMode === "allocate" && isValidDate(current.date)) {
          nextAllocationId = `${current.date.slice(0, 7)}|${nextGroup}`;
        }
      } else if (nextKind === "expense" || nextKind === "refund") {
        if (INCOME_GROUP_IDS.has(nextGroup)) nextGroup = "daily";
        if (current.kind === "expense" || current.kind === "refund") {
          nextAllocationId = current.allocationId;
        }
      } else {
        nextMode = "new";
      }

      return {...current, kind: nextKind, group: nextGroup, mode: nextMode, allocationId: nextAllocationId};
    });
  }

  function handleGroupChange(row: ImportRow, nextGroup: ImportRow["group"]) {
    updateRow(row.id, (current) => {
      if (current.mode !== "allocate") return {...current, group: nextGroup};
      if (current.kind === "income") {
        return {
          ...current,
          group: nextGroup,
          allocationId: isValidDate(current.date) ? `${current.date.slice(0, 7)}|${nextGroup}` : "",
        };
      }
      return {...current, group: nextGroup, allocationId: ""};
    });
  }

  function handleModeChange(row: ImportRow, nextMode: "new" | "allocate") {
    updateRow(row.id, (current) => {
      if (nextMode === "new") {
        return {...current, mode: "new", allocationId: ""};
      }
      let nextAllocationId = current.allocationId;
      if (!nextAllocationId && current.kind === "income" && isValidDate(current.date) && INCOME_GROUP_IDS.has(current.group)) {
        nextAllocationId = `${current.date.slice(0, 7)}|${current.group}`;
      }
      return {...current, mode: "allocate", allocationId: nextAllocationId};
    });
  }

  const rowMetrics = useMemo(() => {
    let includeCount = 0;
    let skipCount = 0;
    let reviewedCount = 0;
    let pendingCount = 0;
    let errorRowCount = 0;
    let duplicateCount = 0;

    for (const row of state.rows) {
      const info = inspectionResult.map.get(row.id);
      const errors = info?.errors ?? [];
      const duplicate = info?.duplicate ?? "";

      if (duplicate) duplicateCount += 1;
      if (row.decision === "skip") {
        skipCount += 1;
        continue;
      }

      includeCount += 1;
      if (errors.length > 0) errorRowCount += 1;
      if (row.reviewed && errors.length === 0) {
        reviewedCount += 1;
      } else {
        pendingCount += 1;
      }
    }

    return {includeCount, skipCount, reviewedCount, pendingCount, errorRowCount, duplicateCount};
  }, [state.rows, inspectionResult.map]);

  const filteredRows = useMemo(() => {
    return state.rows.filter((row) => {
      const info = inspectionResult.map.get(row.id);
      const hasErrors = (info?.errors.length ?? 0) > 0;
      const hasDuplicate = Boolean(info?.duplicate);
      if (filter === "pending") return row.decision === "include" && (!row.reviewed || hasErrors);
      if (filter === "duplicate") return hasDuplicate;
      return true;
    });
  }, [state.rows, inspectionResult.map, filter]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pageRows = filteredRows.slice(pageStart, pageStart + PAGE_SIZE);

  const reviewableOnPageIds = useMemo(() => {
    const ids = new Set<string>();
    for (const row of pageRows) {
      if (row.decision !== "include" || row.reviewed) continue;
      const errors = inspectionResult.map.get(row.id)?.errors ?? [];
      if (errors.length === 0) ids.add(row.id);
    }
    return ids;
  }, [pageRows, inspectionResult.map]);

  function handleReviewPage() {
    if (readingLockRef.current || readingFiles || committing || reviewableOnPageIds.size === 0) return;
    const nextRows = state.rows.map((row) => (reviewableOnPageIds.has(row.id) ? {...row, reviewed: true} : row));
    applyState({...state, rows: nextRows}, `已核对本页 ${reviewableOnPageIds.size} 条无错误记录。`);
  }

  const commitSummary = useMemo(() => {
    const included = state.rows.filter((row) => row.decision === "include");
    const byKindAndMode = (kind: ImportKind, mode?: "new" | "allocate") => {
      const items = included.filter((row) => row.kind === kind && (mode === undefined || row.mode === mode));
      return {count: items.length, total: sumAmount(items.map((row) => row.amount))};
    };
    return {
      newIncome: byKindAndMode("income", "new"),
      newExpense: byKindAndMode("expense", "new"),
      newRefund: byKindAndMode("refund", "new"),
      allocateIncome: byKindAndMode("income", "allocate"),
      allocateExpense: byKindAndMode("expense", "allocate"),
      allocateRefund: byKindAndMode("refund", "allocate"),
      transfer: byKindAndMode("transfer"),
      ignore: byKindAndMode("ignore"),
      skipCount: state.rows.length - included.length,
      periods: collectPeriods(included),
    };
  }, [state.rows]);

  const canCommit =
    !readingFiles &&
    !committing &&
    !inspectionResult.error &&
    rowMetrics.includeCount > 0 &&
    rowMetrics.errorRowCount === 0 &&
    rowMetrics.pendingCount === 0;

  function handleCommitConfirm() {
    if (committing) return;
    setCommitting(true);
    setErrorMessage("");
    try {
      onCommit();
      setConfirmCommitOpen(false);
      setSuccessMessage("已确认入账并更新复盘。");
    } catch (error) {
      setConfirmCommitOpen(false);
      setSuccessMessage("");
      setErrorMessage(error instanceof Error ? error.message : "确认入账失败，请检查核对清单后重试。");
    } finally {
      setCommitting(false);
    }
  }

  function handleBackupClick() {
    try {
      setErrorMessage("");
      onBackup();
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(error instanceof Error ? error.message : "下载完整备份失败");
    }
  }

  const orderedBatches = useMemo(() => {
    return [...state.batches].sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  }, [state.batches]);

  const activeAlert = errorMessage || inspectionResult.error;

  return (
    <div className="si-panel">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".xlsx,.xls,.csv"
        className="si-file-input"
        aria-label="选择流水文件"
        disabled={readingFiles || committing}
        onChange={handleFileSelect}
      />

      <header className="si-header">
        <div className="si-header-title">
          <h2>每周流水导入</h2>
          <p>待核对流水 · 仅在本机暂存</p>
        </div>
        <div className="si-actions">
          <button
            type="button"
            className="primary-button si-btn"
            disabled={readingFiles || committing}
            onClick={() => fileInputRef.current?.click()}
          >
            {readingFiles ? <LoaderCircle size={15} className="si-spin" /> : <Upload size={15} />}
            <span>{readingFiles ? "正在读取文件..." : "选择流水文件"}</span>
          </button>
          <button
            type="button"
            className="secondary-button si-btn"
            disabled={committing}
            onClick={handleBackupClick}
          >
            <Download size={15} />
            <span>下载完整备份</span>
          </button>
        </div>
      </header>

      {readingFiles && (
        <div className="si-banner si-banner-loading" role="status" aria-live="polite">
          <div className="si-banner-body">
            <LoaderCircle size={15} className="si-spin" />
            <span>正在解析所选流水文件，请等待读取完成。</span>
          </div>
        </div>
      )}

      {activeAlert && (
        <div className="si-banner si-banner-error" role="alert">
          <div className="si-banner-body">
            <CircleAlert size={15} />
            <span>{activeAlert}</span>
          </div>
          {errorMessage && (
            <button
              type="button"
              className="si-btn-ghost"
              aria-label="关闭错误提示"
              onClick={() => setErrorMessage("")}
            >
              <X size={14} />
            </button>
          )}
        </div>
      )}

      {successMessage && (
        <div className="si-banner si-banner-success" role="status" aria-live="polite">
          <div className="si-banner-body">
            <CircleCheck size={15} />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            className="si-btn-ghost"
            aria-label="关闭状态提示"
            onClick={() => setSuccessMessage("")}
          >
            <X size={14} />
          </button>
        </div>
      )}

      <section className="si-section" aria-label="工作表与列映射">
        <div className="si-section-head">
          <div className="si-section-head-text">
            <h3>
              <FileSpreadsheet size={15} />
              <span>工作表与列映射</span>
            </h3>
            <span className="si-meta">已加载 {state.sheets.length} 个工作表</span>
          </div>
          <div className="si-actions">
            {state.rows.length > 0 && state.sheets.length > 0 && (
              <span className="si-meta">重新生成将替换尚未确认的核对清单</span>
            )}
            <button
              type="button"
              className="primary-button si-btn"
              disabled={state.sheets.length === 0 || readingFiles || committing}
              onClick={handleGenerateClick}
            >
              <ListChecks size={15} />
              <span>生成核对清单</span>
            </button>
          </div>
        </div>

        {state.sheets.length === 0 ? (
          <div className="si-empty">
            <p>尚未选择流水文件</p>
            <button
              type="button"
              className="secondary-button si-btn"
              disabled={readingFiles || committing}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              <span>选择流水文件</span>
            </button>
          </div>
        ) : (
          <div className="si-sheet-list">
            {state.sheets.map((sheet) => {
              const columns = getSheetColumns(sheet);
              const maxRow = Math.max(1, sheet.rows.length);
              const headerRowValue = Math.max(1, Math.min(sheet.headerRow + 1, maxRow));
              return (
                <div className="si-sheet-item" key={sheet.id}>
                  <div className="si-sheet-head">
                    <div className="si-sheet-name">
                      <strong>{sheet.fileName}</strong>
                      <span className="si-meta">工作表：{sheet.sheetName}</span>
                      <span className="si-meta">共 {sheet.rows.length} 行</span>
                    </div>
                    <button
                      type="button"
                      className="si-btn si-btn-danger-ghost"
                      disabled={readingFiles || committing}
                      onClick={() => removeSheet(sheet.id)}
                    >
                      <Trash2 size={14} />
                      <span>移除</span>
                    </button>
                  </div>

                  <div className="si-sheet-base">
                    <label className="si-field">
                      <span>对应账户</span>
                      <select
                        aria-label={`${sheet.fileName} ${sheet.sheetName} 账户`}
                        disabled={busy}
                        value={sheet.accountId}
                        onChange={(event) =>
                          updateSheet(sheet.id, (current) => ({...current, accountId: event.target.value}))
                        }
                      >
                        <option value="">未指定账户</option>
                        {accounts.map((account) => (
                          <option key={account.id} value={account.id}>
                            {account.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="si-field">
                      <span>表头行（从 1 起）</span>
                      <input
                        type="number"
                        min={1}
                        max={maxRow}
                        step={1}
                        aria-label={`${sheet.fileName} ${sheet.sheetName} 表头行`}
                        disabled={busy}
                        value={headerRowValue}
                        onChange={(event) => {
                          const parsed = Number(event.target.value);
                          if (!Number.isFinite(parsed)) return;
                          const clamped = Math.max(1, Math.min(maxRow, Math.floor(parsed)));
                          updateSheet(sheet.id, (current) => ({...current, headerRow: clamped - 1}));
                        }}
                      />
                    </label>
                  </div>

                  <div className="si-mapping-grid">
                    {MAPPING_FIELDS.map((field) => (
                      <label className="si-field" key={field.key}>
                        <span>{field.label}</span>
                        <select
                          aria-label={`${sheet.sheetName} ${field.label}列映射`}
                          disabled={busy}
                          value={sheet.mapping[field.key]}
                          onChange={(event) => {
                            const nextCol = Number(event.target.value);
                            updateSheet(sheet.id, (current) => ({
                              ...current,
                              mapping: {...current.mapping, [field.key]: nextCol},
                            }));
                          }}
                        >
                          <option value={-1}>不映射</option>
                          {columns.map((column) => (
                            <option key={column.index} value={column.index}>
                              {column.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="si-section" aria-label="核对清单与入账">
        <div className="si-section-head">
          <div className="si-section-head-text">
            <h3>
              <CheckCheck size={15} />
              <span>核对清单</span>
            </h3>
            <span className="si-meta">共 {state.rows.length} 条</span>
          </div>
          <div className="si-actions">
            <button
              type="button"
              className="primary-button si-btn"
              disabled={!canCommit}
              onClick={() => setConfirmCommitOpen(true)}
            >
              <CircleCheck size={15} />
              <span>确认入账并更新复盘</span>
            </button>
            <button
              type="button"
              className="secondary-button si-btn"
              disabled={committing}
              onClick={handleBackupClick}
            >
              <Download size={15} />
              <span>下载完整备份</span>
            </button>
          </div>
        </div>

        {state.rows.length === 0 ? (
          <div className="si-empty">
            <p>暂无待核对流水</p>
          </div>
        ) : (
          <>
            <div className="si-summary-strip">
              <span>
                纳入 <strong>{rowMetrics.includeCount}</strong>
              </span>
              <span>
                已核对 <strong className="si-num-ok">{rowMetrics.reviewedCount}</strong>
              </span>
              <span>
                待核对 <strong>{rowMetrics.pendingCount}</strong>
              </span>
              <span>
                错误 <strong className={rowMetrics.errorRowCount > 0 ? "si-num-danger" : ""}>{rowMetrics.errorRowCount}</strong>
              </span>
              <span>
                疑似重复 <strong className={rowMetrics.duplicateCount > 0 ? "si-num-warn" : ""}>{rowMetrics.duplicateCount}</strong>
              </span>
              <span>
                跳过 <strong>{rowMetrics.skipCount}</strong>
              </span>
            </div>

            {!canCommit && (
              <p className={`si-gate-note ${rowMetrics.errorRowCount > 0 ? "is-error" : ""}`}>
                {rowMetrics.includeCount === 0
                  ? "当前没有设为“纳入”的记录，无法入账。"
                  : rowMetrics.errorRowCount > 0
                    ? `有 ${rowMetrics.errorRowCount} 条纳入记录存在错误，修正或设为“跳过”后方可入账。`
                    : `尚有 ${rowMetrics.pendingCount} 条纳入记录未核对，全部勾选核对后方可确认入账。`}
              </p>
            )}

            <div className="si-toolbar">
              <div className="si-filter-tabs" role="tablist" aria-label="核对清单筛选">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === "all"}
                  className={filter === "all" ? "active" : ""}
                  onClick={() => {
                    setFilter("all");
                    setPage(1);
                  }}
                >
                  全部 ({state.rows.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === "pending"}
                  className={filter === "pending" ? "active" : ""}
                  onClick={() => {
                    setFilter("pending");
                    setPage(1);
                  }}
                >
                  待核对 ({rowMetrics.pendingCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === "duplicate"}
                  className={filter === "duplicate" ? "active" : ""}
                  onClick={() => {
                    setFilter("duplicate");
                    setPage(1);
                  }}
                >
                  疑似重复 ({rowMetrics.duplicateCount})
                </button>
              </div>

              <div className="si-actions">
                <button
                  type="button"
                  className="secondary-button si-btn"
                  disabled={busy || reviewableOnPageIds.size === 0}
                  onClick={handleReviewPage}
                >
                  <CheckCheck size={15} />
                  <span>核对本页{reviewableOnPageIds.size > 0 ? ` (${reviewableOnPageIds.size})` : ""}</span>
                </button>
              </div>
            </div>

            {filteredRows.length === 0 ? (
              <div className="si-empty">
                <p>当前筛选条件下无匹配记录。</p>
                <button
                  type="button"
                  className="secondary-button si-btn"
                  onClick={() => {
                    setFilter("all");
                    setPage(1);
                  }}
                >
                  显示全部记录
                </button>
              </div>
            ) : (
              <>
                <div className="si-table-wrap">
                  <table className="si-table">
                    <thead>
                      <tr>
                        <th className="si-col-check">核对</th>
                        <th className="si-col-decision">处理</th>
                        <th className="si-col-source">来源</th>
                        <th className="si-col-date">日期</th>
                        <th className="si-col-amount">金额（正数）</th>
                        <th className="si-col-kind">类型</th>
                        <th className="si-col-group">分组</th>
                        <th className="si-col-account">账户</th>
                        <th className="si-col-desc">说明</th>
                        <th className="si-col-mode">入账方式</th>
                        <th className="si-col-status">校验与重复提示</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageRows.map((row) => {
                        const info = inspectionResult.map.get(row.id);
                        const errors = info?.errors ?? [];
                        const warnings = dedupeStrings([...row.warnings, ...(info?.warnings ?? [])]);
                        const duplicate = info?.duplicate ?? "";
                        const hasErrors = errors.length > 0;
                        const isSkip = row.decision === "skip";
                        const isIncome = row.kind === "income";
                        const isLedgerKind = row.kind === "income" || row.kind === "expense" || row.kind === "refund";
                        const groupOptions = isIncome ? INCOME_GROUPS : isLedgerKind ? EXPENSE_GROUPS : importGroups;
                        const allocation = row.mode === "allocate" && isLedgerKind ? getAllocationOptions(row, months, entries) : null;
                        const rowClassName = isSkip
                          ? "si-row-skip"
                          : hasErrors
                            ? "si-row-error"
                            : duplicate
                              ? "si-row-duplicate"
                              : undefined;

                        return (
                          <tr key={row.id} className={rowClassName}>
                            <td className="si-col-check">
                              <label title={isSkip ? "已跳过" : hasErrors ? "存在错误，无法核对" : "勾选确认已核对"}>
                                <input
                                  type="checkbox"
                                  aria-label={`核对 ${row.fileName} 第 ${row.sourceRow} 行`}
                                  checked={row.reviewed}
                                  disabled={busy || isSkip || (hasErrors && !row.reviewed)}
                                  onChange={(event) =>
                                    updateRow(row.id, (current) => ({...current, reviewed: event.target.checked}))
                                  }
                                />
                              </label>
                            </td>

                            <td className="si-col-decision">
                              <select
                                aria-label={`第 ${row.sourceRow} 行处理方式`}
                                disabled={busy}
                                value={row.decision}
                                onChange={(event) => {
                                  const decision = event.target.value as "include" | "skip";
                                  updateRow(row.id, (current) => ({...current, decision}));
                                }}
                              >
                                <option value="include">纳入</option>
                                <option value="skip">跳过</option>
                              </select>
                            </td>

                            <td className="si-col-source">
                              <span className="si-source-main">{row.fileName}</span>
                              <span className="si-source-sub">
                                {row.sheetName} · 第 {row.sourceRow} 行
                              </span>
                            </td>

                            <td className="si-col-date">
                              <input
                                type="date"
                                aria-label={`第 ${row.sourceRow} 行日期`}
                                disabled={busy}
                                value={row.date}
                                onChange={(event) =>
                                  updateRow(row.id, (current) => ({...current, date: event.target.value}))
                                }
                              />
                            </td>

                            <td className="si-col-amount">
                              <PositiveAmountInput
                                value={row.amount}
                                disabled={busy}
                                ariaLabel={`第 ${row.sourceRow} 行金额`}
                                onCommitValue={(nextAmount) =>
                                  updateRow(row.id, (current) => ({...current, amount: nextAmount}))
                                }
                              />
                            </td>

                            <td className="si-col-kind">
                              <select
                                aria-label={`第 ${row.sourceRow} 行类型`}
                                disabled={busy}
                                value={row.kind}
                                onChange={(event) => handleKindChange(row, event.target.value as ImportKind)}
                              >
                                {KIND_OPTIONS.map(([kindId, label]) => (
                                  <option key={kindId} value={kindId}>
                                    {label}
                                  </option>
                                ))}
                              </select>
                            </td>

                            <td className="si-col-group">
                              <select
                                aria-label={`第 ${row.sourceRow} 行分组`}
                                value={row.group}
                                disabled={busy || !isLedgerKind}
                                onChange={(event) =>
                                  handleGroupChange(row, event.target.value as ImportRow["group"])
                                }
                              >
                                {groupOptions.map((group) => (
                                  <option key={group.id} value={group.id}>
                                    {group.name}
                                  </option>
                                ))}
                              </select>
                            </td>

                            <td className="si-col-account">
                              <select
                                aria-label={`第 ${row.sourceRow} 行账户`}
                                disabled={busy}
                                value={row.accountId}
                                onChange={(event) =>
                                  updateRow(row.id, (current) => ({...current, accountId: event.target.value}))
                                }
                              >
                                <option value="">未选择</option>
                                {accounts.map((account) => (
                                  <option key={account.id} value={account.id}>
                                    {account.name}
                                  </option>
                                ))}
                              </select>
                            </td>

                            <td className="si-col-desc">
                              <div className="si-cell-stack">
                                <input
                                  type="text"
                                  aria-label={`第 ${row.sourceRow} 行说明`}
                                  disabled={busy}
                                  value={row.description}
                                  onChange={(event) =>
                                    updateRow(row.id, (current) => ({...current, description: event.target.value}))
                                  }
                                />
                                {(row.reference || (row.currency && !CNY_RE.test(row.currency))) && (
                                  <span className="si-sub-note">
                                    {[row.currency && !CNY_RE.test(row.currency) ? `币种：${row.currency}` : "", row.reference]
                                      .filter(Boolean)
                                      .join(" · ")}
                                  </span>
                                )}
                                {row.currency && !CNY_RE.test(row.currency) && (
                                  <button
                                    type="button"
                                    className="si-inline-link"
                                    disabled={busy}
                                    onClick={() =>
                                      updateRow(row.id, (current) => ({...current, currency: "CNY"}))
                                    }
                                  >
                                    已核对为 CNY
                                  </button>
                                )}
                              </div>
                            </td>

                            <td className="si-col-mode">
                              {isLedgerKind ? (
                                <div className="si-cell-stack">
                                  <select
                                    aria-label={`第 ${row.sourceRow} 行入账方式`}
                                    disabled={busy}
                                    value={row.mode}
                                    onChange={(event) =>
                                      handleModeChange(row, event.target.value as "new" | "allocate")
                                    }
                                  >
                                    <option value="new">新发生</option>
                                    <option value="allocate">补录已有金额</option>
                                  </select>
                                  {row.mode === "allocate" && allocation && (
                                    <select
                                      aria-label={`第 ${row.sourceRow} 行原月分类`}
                                      disabled={busy}
                                      value={row.allocationId}
                                      onChange={(event) =>
                                        updateRow(row.id, (current) => ({
                                          ...current,
                                          allocationId: event.target.value,
                                        }))
                                      }
                                    >
                                      <option value="">
                                        {allocation.length > 0 ? "选择原月分类" : "暂无匹配分组分类"}
                                      </option>
                                      {row.allocationId &&
                                        !allocation.some((opt) => opt.id === row.allocationId) && (
                                          <option value={row.allocationId}>
                                            当前值：{formatAllocationLabel(row.allocationId, months)}
                                          </option>
                                        )}
                                      {allocation.map((option) => (
                                        <option key={option.id} value={option.id}>
                                          {option.label}
                                        </option>
                                      ))}
                                    </select>
                                  )}
                                </div>
                              ) : (
                                <span className="si-sub-note">不计入收支</span>
                              )}
                            </td>

                            <td className="si-col-status">
                              <div className="si-tag-list">
                                {errors.map((message, index) => (
                                  <span className="si-tag si-tag-error" key={`err-${index}`}>
                                    <CircleAlert size={12} />
                                    <span>{message}</span>
                                  </span>
                                ))}
                                {duplicate && (
                                  <>
                                    <span className="si-tag si-tag-duplicate">
                                      <Copy size={12} />
                                      <span>疑似重复：{duplicate}</span>
                                    </span>
                                    {!isSkip && (
                                      <button
                                        type="button"
                                        className="si-inline-link"
                                        disabled={busy}
                                        onClick={() =>
                                          updateRow(row.id, (current) => ({...current, decision: "skip"}))
                                        }
                                      >
                                        设为跳过
                                      </button>
                                    )}
                                  </>
                                )}
                                {warnings.map((message, index) => (
                                  <span className="si-tag si-tag-warn" key={`warn-${index}`}>
                                    <TriangleAlert size={12} />
                                    <span>{message}</span>
                                  </span>
                                ))}
                                {!hasErrors && !duplicate && warnings.length === 0 && (
                                  <span className={`si-tag ${isSkip ? "si-tag-muted" : row.reviewed ? "si-tag-ok" : "si-tag-muted"}`}>
                                    {isSkip ? "已跳过" : row.reviewed ? "已核对" : "待核对"}
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="si-pagination">
                  <span>
                    显示第 {pageStart + 1} - {Math.min(pageStart + PAGE_SIZE, filteredRows.length)} 条，共{" "}
                    {filteredRows.length} 条 · 第 {safePage} / {totalPages} 页
                  </span>
                  <div className="si-actions">
                    <button
                      type="button"
                      className="secondary-button si-btn"
                      disabled={safePage <= 1}
                      onClick={() => setPage((current) => Math.max(1, current - 1))}
                    >
                      <ChevronLeft size={14} />
                      <span>上一页</span>
                    </button>
                    <button
                      type="button"
                      className="secondary-button si-btn"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                    >
                      <span>下一页</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </section>

      <section className="si-section" aria-label="导入历史">
        <div className="si-section-head">
          <div className="si-section-head-text">
            <h3>
              <History size={15} />
              <span>导入历史</span>
            </h3>
            <span className="si-meta">共 {orderedBatches.length} 批</span>
          </div>
        </div>

        {orderedBatches.length === 0 ? (
          <div className="si-empty">
            <p>暂无导入历史记录。</p>
          </div>
        ) : (
          <div className="si-history-list">
            {orderedBatches.map((batch: ImportBatch) => {
              const includedCount = batch.rows.filter((row) => row.decision === "include").length;
              const skippedCount = batch.rows.length - includedCount;
              const periodLabels =
                batch.periods.length > 0
                  ? batch.periods.map(formatPeriodToken)
                  : collectPeriods(batch.rows.filter((row) => row.decision === "include")).map((p) => p.label);

              return (
                <details className="si-history-item" key={batch.id}>
                  <summary>
                    <div className="si-history-summary-main">
                      <strong>{formatSavedAt(batch.savedAt)}</strong>
                      <span className="si-meta">
                        共 {batch.rows.length} 条（纳入 {includedCount} / 入账 {batch.entryIds.length} / 跳过{" "}
                        {skippedCount}）
                      </span>
                    </div>
                    <div className="si-history-periods">
                      <CalendarDays size={13} />
                      <span>{periodLabels.length > 0 ? periodLabels.join("、") : "无账期"}</span>
                      {batch.weeks.length > 0 && <span>· 周次：{batch.weeks.join("、")}</span>}
                    </div>
                  </summary>

                  <div className="si-history-body">
                    {batch.rows.length === 0 ? (
                      <p className="si-meta">该批次无明细记录。</p>
                    ) : (
                      <div className="si-table-wrap">
                        <table className="si-table si-history-table">
                          <thead>
                            <tr>
                              <th>日期</th>
                              <th>账户</th>
                              <th>类型</th>
                              <th>分组</th>
                              <th>金额</th>
                              <th>方式</th>
                              <th>处理</th>
                              <th>说明</th>
                              <th>来源</th>
                              <th>原始字段</th>
                            </tr>
                          </thead>
                          <tbody>
                            {batch.rows.map((row) => {
                              const groupLabel =
                                importGroups.find((item) => item.id === row.group)?.name ?? row.group;
                              const isLedger =
                                row.kind === "income" || row.kind === "expense" || row.kind === "refund";
                              return (
                                <tr key={row.id} className={row.decision === "skip" ? "si-row-skip" : undefined}>
                                  <td>{row.date || "—"}</td>
                                  <td>{accountNames.get(row.accountId) ?? (row.accountId || "未指定")}</td>
                                  <td>{importKinds[row.kind]}</td>
                                  <td>{isLedger ? groupLabel : "—"}</td>
                                  <td>{reviewMoney(row.amount)}</td>
                                  <td>
                                    {!isLedger
                                      ? "—"
                                      : row.mode === "allocate"
                                        ? `补录（${formatAllocationLabel(row.allocationId, months)}）`
                                        : "新发生"}
                                  </td>
                                  <td>{row.decision === "include" ? "纳入" : "跳过"}</td>
                                  <td>{row.description || "—"}</td>
                                  <td>
                                    <span className="si-source-main">{row.fileName}</span>
                                    <span className="si-source-sub">
                                      {row.sheetName} · 第 {row.sourceRow} 行
                                    </span>
                                  </td>
                                  <td>
                                    <details className="si-raw-details">
                                      <summary>原始字段（{row.raw.length} 列）</summary>
                                      {row.raw.length > 0 ? (
                                        <ol className="si-raw-list">
                                          {row.raw.map((cell, index) => (
                                            <li key={index}>{cell || "（空）"}</li>
                                          ))}
                                        </ol>
                                      ) : (
                                        <span className="si-sub-note">无原始字段</span>
                                      )}
                                    </details>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        )}
      </section>

      <dialog
        ref={commitDialogRef}
        className="si-dialog"
        aria-labelledby="si-commit-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          if (!committing) setConfirmCommitOpen(false);
        }}
      >
        <h3 id="si-commit-dialog-title">确认入账并更新复盘</h3>
        <p>请确认本次导入汇总与涉及账期，确认后将保留入账前记录、写入账本、更新复盘并自动下载完整备份。</p>

        <div className="si-dialog-summary">
          <div className="si-dialog-row">
            <span>新增收入（新发生）</span>
            <strong>
              {commitSummary.newIncome.count} 笔 · {reviewMoney(commitSummary.newIncome.total)}
            </strong>
          </div>
          <div className="si-dialog-row">
            <span>新增消费支出（新发生）</span>
            <strong>
              {commitSummary.newExpense.count} 笔 · {reviewMoney(commitSummary.newExpense.total)}
            </strong>
          </div>
          <div className="si-dialog-row">
            <span>新增消费退款（新发生）</span>
            <strong>
              {commitSummary.newRefund.count} 笔 · {reviewMoney(commitSummary.newRefund.total)}
            </strong>
          </div>
          <div className="si-dialog-row">
            <span>补录已有金额 · 消费支出（不增总额）</span>
            <strong>
              {commitSummary.allocateExpense.count} 笔 · {reviewMoney(commitSummary.allocateExpense.total)}
            </strong>
          </div>
          {commitSummary.allocateIncome.count > 0 && (
            <div className="si-dialog-row">
              <span>补录已有金额 · 收入（不增总额）</span>
              <strong>
                {commitSummary.allocateIncome.count} 笔 · {reviewMoney(commitSummary.allocateIncome.total)}
              </strong>
            </div>
          )}
          {commitSummary.allocateRefund.count > 0 && (
            <div className="si-dialog-row">
              <span>补录已有金额 · 消费退款（不增总额）</span>
              <strong>
                {commitSummary.allocateRefund.count} 笔 · {reviewMoney(commitSummary.allocateRefund.total)}
              </strong>
            </div>
          )}
          <div className="si-dialog-row">
            <span>账户互转 / 还款（保留记录，不计入收支）</span>
            <strong>
              {commitSummary.transfer.count} 笔 · {reviewMoney(commitSummary.transfer.total)}
            </strong>
          </div>
          {commitSummary.ignore.count > 0 && (
            <div className="si-dialog-row">
              <span>不计账</span>
              <strong>{commitSummary.ignore.count} 笔</strong>
            </div>
          )}
          <div className="si-dialog-row">
            <span>跳过</span>
            <strong>{commitSummary.skipCount} 笔</strong>
          </div>
        </div>

        <div className="si-dialog-periods">
          <div className="si-dialog-periods-title">
            <CalendarDays size={14} />
            <span>涉及账期（每月 10 日至次月 9 日）</span>
          </div>
          {commitSummary.periods.length > 0 ? (
            <ul>
              {commitSummary.periods.map((period) => (
                <li key={period.month}>{period.label}</li>
              ))}
            </ul>
          ) : (
            <span>无有效日期账期</span>
          )}
        </div>

        <div className="si-dialog-actions">
          <button
            type="button"
            className="secondary-button si-btn"
            disabled={committing}
            onClick={() => setConfirmCommitOpen(false)}
          >
            取消
          </button>
          <button
            type="button"
            className="primary-button si-btn"
            disabled={committing || !canCommit}
            onClick={handleCommitConfirm}
          >
            {committing ? <LoaderCircle size={15} className="si-spin" /> : <CircleCheck size={15} />}
            <span>{committing ? "正在入账..." : "确认入账并更新复盘"}</span>
          </button>
        </div>
      </dialog>

      <dialog
        ref={regenDialogRef}
        className="si-dialog"
        aria-labelledby="si-regen-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setConfirmRegenOpen(false);
        }}
      >
        <h3 id="si-regen-dialog-title">重新生成核对清单</h3>
        <p>
          当前存在 {state.rows.length} 条尚未确认的核对记录。重新生成将替换现有未确认清单与行内修改，已保存的导入历史不受影响。
        </p>
        <div className="si-dialog-actions">
          <button
            type="button"
            className="secondary-button si-btn"
            onClick={() => setConfirmRegenOpen(false)}
          >
            取消
          </button>
          <button
            type="button"
            className="primary-button si-btn"
            onClick={() => {
              setConfirmRegenOpen(false);
              executeGenerateRows();
            }}
          >
            确认重新生成
          </button>
        </div>
      </dialog>
    </div>
  );
}
