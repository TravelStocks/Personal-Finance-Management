"use client";

import {useEffect, useRef, useState, type MouseEvent} from "react";
import type {AnnualBudgetPlan, BudgetMonthMode} from "./annual-budget-model";
import ReviewFocusChecklist from "./finance-review-focus";
import {ReviewInvestmentsEditor, ReviewInvestmentComparison} from "./review-investments";
import {reviewInvestmentTotal, latestWeeklyReview, type ReviewInvestments, type ReviewGoal} from "./finance-review-model";
import {newReviewFocus, syncReviewFocus, reviewFocusMatchesSource, type ReviewFocusSource} from "./finance-review-model";
import {useFinanceToday} from "./use-finance-today";
import {datedReviewSource, linkDatedReview, linkReviewIncome, type DatedEntry, type LedgerMonth, type EntryMode} from "./dated-ledger-model";
import DatedLedgerEditor from "./dated-ledger-editor";
import {reviewPeriod, reviewIncomeRows, weeklyLedgerTotals} from "./finance-review-model";
import {aggregateFinanceReviews, analyzeFinanceReview, balanceLabels, financeReviewReport, newReviewDraft, parseFinanceReview, parseFinanceReviews, reviewAccountCash, reviewCategories, reviewMoney, reviewToday, reviewTypeNames, upsertFinanceReview, withReviewAccounts, type FinanceReview, type ReviewAccount, type ReviewAccountDraft, type ReviewDraft, type ReviewType} from "./finance-review-model";
import "./finance-review-panel.css";
import "./dated-ledger.css";
import {mergeReviewModule, normalizeReviewModule, restoreReviewModules, revisionModules, revisionSpending, reviewModuleLabels, reviewModuleSignature, sameWeeklySpending, weeklySpendingSource, type ReviewModule, type ReviewModulePatch} from "./review-module-sync";
import {advanceDashboardSource, changedDashboardScopes, dashboardScopes, dashboardSourceSignature, type DashboardScope, type DashboardState, type ReviewUpdate} from "./review-dashboard-sync";
import type {WeeklyNotes} from "./review-note-model";
import {reviewExpenseMonths} from "./review-ledger-sync";
import {expenseMonth} from "./expense-period";
import MonthlyReviewPanel from "./monthly-review-panel";
import MonthlyModuleComparison from "./monthly-module-comparison";
import {monthlyModuleReport} from "./monthly-module-model";
import {goalBalanceSource} from "./goal-sync-model";

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], {type}));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const numeric = (value: string) => value.trim() === "" ? null : Number(value);
const change = (value: number | null) => value === null ? "无基准" : `${value > 0 ? "+" : ""}${reviewMoney(value)}`;

type AccountSource = Pick<ReviewAccount, "id" | "name" | "type" | "purpose" | "balance"> & {includedInPersonal?:boolean};
export default function FinanceReviewPanel({records, weeklyNotes = {}, onSaveNote, plan, accounts, investments, goals, dashboardAsOf, sourceSignature, moduleSignatures, moduleUpdates, onSaveModule, focusSource, ledgerMonths, datedEntries, onSaveIncome, onDeleteIncome, onOpenModule, onExportBackup, backupReady, backupStatus, onChange}: {records: FinanceReview[]; weeklyNotes:WeeklyNotes; onSaveNote:(week:string,text:string)=>void; plan: AnnualBudgetPlan; accounts: AccountSource[]; investments:ReviewInvestments; goals:ReviewGoal[]; dashboardAsOf?:string; sourceSignature:string;
  onExportBackup:()=>void; backupReady:boolean; backupStatus:string;
  moduleSignatures:Record<ReviewModule,string>;moduleUpdates:ReviewUpdate[];
  onSaveModule:(draft:ReviewDraft,module:ReviewModule,signature:string)=>{patch:ReviewModulePatch;moduleSignature:string;sourceSignature:string;goalsSignature?:string};
  focusSource: ReviewFocusSource; ledgerMonths:LedgerMonth[]; datedEntries:DatedEntry[]; onSaveIncome:(entry:DatedEntry,previousId:string|undefined,mode:EntryMode)=>void; onDeleteIncome:(id:string)=>void; onOpenModule:(module:"fundBuckets" | "reminders" | "balance" | "income" | "spending" | "investment" | "weeklyChanges")=>void; onChange: (records: FinanceReview[], update?:{record:FinanceReview;publish:boolean;sourceSignature:string;revision?:import("./review-dashboard-sync").WeekRevision}) => {sourceSignature:string;record?:FinanceReview;moduleSignatures?:Record<ReviewModule,string>}}) {
  const today = useFinanceToday();
  function makeDraft(type?: ReviewType, end = reviewToday(), monthStartDay:1|10 = 10) {
    const previous = records.filter(record => record.accounts && record.end <= end).sort((a,b) => b.end.localeCompare(a.end))[0];
    const blank = {...newReviewDraft(type, end, monthStartDay), focus:newReviewFocus(focusSource),investments:structuredClone(investments),goals:goals.map(row=>({...row}))};
    if(blank.type === "week") blank.overallChange = records.find(row=>row.id===`week:${blank.start}`)?.overallChange ?? weeklyNotes[blank.start] ?? "";
    blank.balances={...blank.balances,investments:reviewInvestmentTotal(investments),otherAssets:focusSource.assets.reduce((s,r)=>s+r.amount,0),debt:focusSource.debts.reduce((s,r)=>s+r.amount,0)};
    return restoreReviewModules(withReviewAccounts(blank, accounts, previous?.accounts),moduleUpdates,moduleSignatures);
  }
  const [draft, setDraft] = useState<ReviewDraft>(() => makeDraft());
  const [revision,setRevision]=useState<FinanceReview|null>(null);
  const [spendingVersions,setSpendingVersions]=useState<ReturnType<typeof revisionSpending>["versions"]>([]);
  const [liveFocus, setLiveFocus] = useState(true);
  const [ledgerLinked,setLedgerLinked] = useState(false);
  const [ledgerConfirmed,setLedgerConfirmed] = useState(false);
  const [ledgerSeen,setLedgerSeen] = useState("");
  const [incomeLinked,setIncomeLinked] = useState(false);
  const [incomeConfirmed,setIncomeConfirmed] = useState(false);
  const [incomeSeen,setIncomeSeen] = useState("");
  const [incomePending,setIncomePending] = useState(false);
  const [incomeMonthId,setIncomeMonthId] = useState("");
  const [incomeEditorRevision,setIncomeEditorRevision] = useState(0);
  const [accountsConfirmed, setAccountsConfirmed] = useState(false);
  const [syncDashboard,setSyncDashboard] = useState(true);
  const [investmentsConfirmed,setInvestmentsConfirmed] = useState(false);
  const [draftSource,setDraftSource] = useState(sourceSignature);
  const [draftModules,setDraftModules] = useState(moduleSignatures);
  const conflicts=changedDashboardScopes(draftSource,sourceSignature);
  const conflictMessage=`需重新核对：${conflicts.map(key=>reviewModuleLabels[key]).join("、")}。未保存的输入仍保留。`;
  const [view, setView] = useState<"entry" | "report" | "monthly">(records.length ? "report" : "entry");
  const [selectedId, setSelectedId] = useState(records[0]?.id ?? "");
  const [status, setStatus] = useState("");
  const [budgetMode, setBudgetMode] = useState<BudgetMonthMode>(plan.mode);
  const fileInput = useRef<HTMLInputElement>(null);
  const confirmDialog = useRef<HTMLDialogElement>(null);
  const resultDialog = useRef<HTMLDialogElement>(null);
  const invalidField = useRef<HTMLInputElement | null>(null);
  const [saveResult,setSaveResult] = useState<{title:string;message:string;hasField?:boolean} | null>(null);
  const [confirmation, setConfirmation] = useState<{message: string; action: () => void} | null>(null);
  const selected = records.find(record => record.id === selectedId) ?? records[0];
  const analysis = selected ? analyzeFinanceReview(selected, records,focusSource.projects) : null;
  const monthlyModuleBaseline=selected?.monthlyModuleBaseline ?? (analysis?.previous?{start:analysis.previous.start,end:analysis.previous.end,modules:analysis.previous.monthlyModules??{}}:undefined);
  const lastReportUpdate=moduleUpdates.findLastIndex(row=>row.reviewId===selected?.id && !row.module);
  const reportHasPendingModules=moduleUpdates.some((row,index)=>index>lastReportUpdate && row.reviewId===selected?.id && Boolean(row.module));
  const latestCutoff=[dashboardAsOf ?? "",latestWeeklyReview(records)?.end ?? "",...moduleUpdates.filter(row=>row.published).map(row=>row.asOf)].sort().at(-1)!;
  const canPublish = draft.type==="week" && draft.end<=today && draft.end>=latestCutoff;
  const pastRevision=revision?.type==="week" && (draft.end<latestCutoff || revision.start<reviewPeriod("week",today).start) && draft.end===revision.end && draft.start===revision.start;
  const publish=canPublish && syncDashboard && !pastRevision;
  const spendingConflict=(canPublish || pastRevision) && !sameWeeklySpending(draftModules.spending,moduleSignatures.spending,draft.start,draft.end);
  const currentSpending=spendingConflict ? weeklySpendingSource(moduleSignatures.spending,draft.start,draft.end) ?? [] : [];
  const displayGoals=canPublish && !revision ? goals.map(goal=>goalBalanceSource(goal,goals,accounts).mode==="manual" ? draft.goals?.find(row=>row.id===goal.id) ?? goal : goal) : draft.goals;
  const followsSource = liveFocus && draft.end===today;
  const ledgerSource = datedReviewSource(ledgerMonths,datedEntries,draft.start,draft.end);
  const ledgerSignature = JSON.stringify(ledgerSource);
  const boundLedger = Boolean(draft.ledger) || ledgerLinked;
  const incomeRows = ledgerSource.rows.filter(row=>row.flow==="income");
  const incomeSignature = JSON.stringify(incomeRows);
  const boundIncome = boundLedger || incomeLinked || Boolean(draft.incomeLedger);
  const incomeMonths = ledgerMonths.filter(month=>month.id>=draft.start.slice(0,7)&&month.id<=draft.end.slice(0,7));
  const incomeMonth = incomeMonths.find(month=>month.id===incomeMonthId) ?? incomeMonths.at(-1);
  const cycle = reviewPeriod("month",draft.end,10);
  const cycleSource = datedReviewSource(ledgerMonths,datedEntries,cycle.start,cycle.end);
  const cycleWeeks = weeklyLedgerTotals(cycleSource.rows,cycle.start,cycle.end,focusSource.projects);
  const cycleSpending=cycleWeeks.reduce((c,row)=>c+Math.round(row.spending*100),0)/100;
  if (incomeLinked && !ledgerLinked && incomeSeen!==incomeSignature) {
    setIncomeSeen(incomeSignature);
    setIncomeConfirmed(false);
    setDraft(current=>linkReviewIncome(current,incomeRows));
  }
  if (ledgerLinked && ledgerSignature!==ledgerSeen) {
    setLedgerSeen(ledgerSignature);
    setLedgerConfirmed(false);
    if (!ledgerSource.unassigned.length) setDraft(current=>linkDatedReview(current,ledgerSource.rows));
  }
  // Only an unsaved current-date intake follows live modules; saved revisions and rollups stay snapshots.
  if (followsSource && (!draft.focus || !reviewFocusMatchesSource(draft.focus, focusSource))) {
    setDraft(current=>({...current, focus: syncReviewFocus(current.focus, focusSource)}));
    acknowledge(["projects","bills","balance"]);
  }

  function acknowledge(keys:readonly DashboardScope[]) {
    setDraftSource(base=>advanceDashboardSource(base,sourceSignature,keys));
    setDraftModules(base=>({...base,...Object.fromEntries(keys.map(key=>[key,moduleSignatures[key]]))}));
  }
  const hasDraft = incomePending || draft.income !== null || Object.values(draft.amounts).some(value => value !== null) || Object.values(draft.balances).some(value => value !== null) || Boolean(draft.summary || draft.overallChange) || Object.values(draft.notes).some(Boolean) || Object.values(draft.focus?.checks ?? {}).some(Boolean) || Object.values(draft.focus?.notes ?? {}).some(Boolean);

  useEffect(() => {
    if (confirmation) confirmDialog.current?.showModal();
    else confirmDialog.current?.close();
  }, [confirmation]);
  useEffect(() => {
    if(saveResult) resultDialog.current?.showModal();
    else resultDialog.current?.close();
  },[saveResult]);
  function failSave(error:unknown, field?:HTMLInputElement) {
    const message=error instanceof Error ? error.message : "操作失败，请重试。";
    setStatus(message);
    invalidField.current=field ?? null;
    setSaveResult({title:"未保存，请检查",message,hasField:Boolean(field)});
  }
  function closeSaveResult() {
    const field=invalidField.current;
    invalidField.current=null;
    resultDialog.current?.close();
    setSaveResult(null);
    if(field?.isConnected) {
      for(let parent=field.parentElement;parent;parent=parent.parentElement) {
        if(parent instanceof HTMLDetailsElement) parent.open=true;
      }
      field.scrollIntoView({block:"center"});
      field.focus({preventScroll:true});
    }
  }
  function runAction(action: () => void) {
    try {action();} catch (error) {failSave(error);}
  }
  function confirmOrRun(required: boolean, message: string, action: () => void) {
    if (required) setConfirmation({message, action});
    else runAction(action);
  }

  function resetIncome() {setIncomeLinked(false);setIncomeConfirmed(false);setIncomePending(false);setIncomeMonthId("");setIncomeEditorRevision(value=>value+1);}
  function resetDraft(type = draft.type, end = draft.end, monthStartDay:1|10 = type===draft.type&&type==="month" ? draft.monthStartDay ?? 1 : 10) {
    confirmOrRun(hasDraft, "切换会清空当前未保存的输入，是否继续？", () => {
      const savedWeek=type==="week" && end!==today ? records.find(row=>row.type==="week" && row.end===end) : undefined;
      if(savedWeek){reviseSelected(savedWeek);return;}
      setDraft(makeDraft(type, end, monthStartDay));
      setRevision(null);
      setDraftSource(sourceSignature);setInvestmentsConfirmed(false);
      setDraftModules(moduleSignatures);
      resetIncome();
      setLedgerLinked(false);
      setLedgerConfirmed(false);
      setLiveFocus(end === today);
      setAccountsConfirmed(false);
      setView("entry");
      setStatus("");
    });
  }
  function save() {
    try {
      if (incomePending) throw new Error("收入录入尚未保存，请先点击保存收入或取消修改。");
      if (incomeLinked && !ledgerLinked && !incomeConfirmed) throw new Error("请先核对本期工资和其他收入。");
      if (ledgerLinked && (ledgerSource.unassigned.length || !ledgerConfirmed)) throw new Error("请先确认日期收支分类完整，并核对本期全部收支。");
      if(publish && conflicts.length) throw new Error(conflictMessage);
      if(publish && spendingConflict) throw new Error("请先在支出表下核对本周账本差异，再更新看板。");
      const pending=[...(draft.accounts&&!accountsConfirmed?["账户余额"]:[]),...(publish ? [!investmentsConfirmed&&"投资账户",!draft.focus?.checks.projects&&"大花费项目",!draft.focus?.checks.bills&&"账单与订阅",!draft.focus?.checks.balance&&"资产负债"].filter(Boolean) : [])];
      if(pending.length) throw new Error(`以下模块尚未确认：${pending.join("、")}。可分别点击该模块的“保存并更新”，或勾选核对后全部保存。`);
      const budget = draft.type === "month" ? draft.budget ?? {mode: budgetMode, amounts: Object.fromEntries(plan.rows.map(row => [row.id, row[budgetMode]]))} : undefined;
      const record = parseFinanceReview({...draft, goals:displayGoals, budget, savedAt: new Date().toISOString()});
      confirmOrRun(records.some(item => item.id === record.id), "该周期已有记录，是否用本次数据更新？", () => {
        const receipt=onChange(upsertFinanceReview(records, record), {record,publish:publish||pastRevision,sourceSignature:draftSource,...(pastRevision && revision?{revision:{original:revision,spending:draftModules.spending}}:{})});
        setSelectedId(record.id);
        setView("report");
        // Keep the committed snapshot; parent props still contain pre-save balances in this callback.
        setDraft(structuredClone(receipt.record ?? record));
        if(revision) setRevision(receipt.record ?? record);
        if(publish) setDraftSource(receipt.sourceSignature);
        if((publish || pastRevision) && receipt.moduleSignatures) setDraftModules(receipt.moduleSignatures);
        resetIncome();
        setLedgerLinked(false);
        setLedgerConfirmed(false);
        setLiveFocus(false);
        const message=pastRevision ? `${record.start} 至 ${record.end} 的修订已保存，关联账本与趋势已更新。后来各期的期末余额不变。` : publish ? "本期收支、账户、投资及其他模块已更新，更新前后的历史已保存到本机。跨电脑使用前请确认云端保存成功。" : "历史报告已保存到本机，当前看板未覆盖。跨电脑使用前请确认云端保存成功。";
        setStatus(message);
        setSaveResult({title:publish || pastRevision ? "保存并更新完毕" : "历史报告保存完毕",message});
      });
    } catch (error) {failSave(error);}
  }
  function saveModule(module:ReviewModule) {
    try {
      if(pastRevision && revision) {
        if(module==="income" && incomePending) throw new Error("请先保存本周的收入明细。");
        const patch=normalizeReviewModule(draft,module);
        const revised=mergeReviewModule(revision,patch);
        if(module==="spending" || module==="income") revised.ledger=draft.ledger;
        if(module==="income") revised.incomeLedger=draft.incomeLedger;
        const record=parseFinanceReview({...revised,savedAt:new Date().toISOString()});
        const receipt=onChange(upsertFinanceReview(records,record),{record,publish:true,sourceSignature:draftSource,revision:{original:revision,spending:draftModules.spending,module}});
        setRevision(receipt.record ?? record);
        if(module==="spending" && receipt.moduleSignatures) setDraftModules(base=>({...base,spending:receipt.moduleSignatures!.spending}));
        const message=`${draft.start} 至 ${draft.end} 的${reviewModuleLabels[module]}已修订，其他输入未提交。`;
        setStatus(message);setSaveResult({title:"保存并更新完毕",message});return;
      }
      if(!canPublish) throw new Error("仅最新周复盘可以更新模块；历史或未来期间请保存历史报告。");
      if(module==="income" && incomePending) throw new Error("收入明细尚未保存，请先点击保存收入。");
      const receipt=onSaveModule({...draft,goals:displayGoals},module,module==="income" ? moduleSignatures.income : draftModules[module]);
      setDraft(current=>mergeReviewModule(current,receipt.patch));
      setLiveFocus(false);
      setDraftModules(current=>({...current,[module]:receipt.moduleSignature,...(receipt.goalsSignature && current.goals===moduleSignatures.goals ? {goals:receipt.goalsSignature} : {})}));
      const advanced:DashboardScope[]=dashboardScopes.filter(key=>key===module);
      if((module==="accounts" || module==="spending") && !conflicts.includes("goals")) advanced.push("goals");
      setDraftSource(base=>advanceDashboardSource(base,receipt.sourceSignature,advanced));
      if(module==="accounts") setAccountsConfirmed(true);
      if(module==="investments") setInvestmentsConfirmed(true);
      if(module==="income") setIncomeConfirmed(true);
      const message=`${reviewModuleLabels[module]}已写回对应模块并保存到本机，更新前后历史已保留。其他未保存输入保持不变；跨电脑使用请确认云同步成功。`;
      setStatus(message);setSaveResult({title:"保存并更新完毕",message});
    } catch(error) {failSave(error);}
  }
  function saveNote() {
    runAction(()=>{
      onSaveNote(draft.start, draft.overallChange ?? "");
      if(revision) setRevision({...revision,overallChange:draft.overallChange?.trim()?draft.overallChange:undefined});
      const message = `${draft.start} 这一周的说明已保存到本机。其他输入未提交；跨电脑使用前请确认云同步成功。`;
      setStatus(message);setSaveResult({title:"保存并更新完毕",message});
    });
  }
  function handleModuleSave(event:MouseEvent<HTMLButtonElement>) {
    const scope=event.currentTarget.dataset.reviewSave as ReviewModule;
    const section=event.currentTarget.closest("[data-review-module]");
    const invalid=section?.querySelector<HTMLInputElement>('input:invalid:not([type="checkbox"]),select:invalid,textarea:invalid');
    if(invalid) {failSave(new Error(`${invalid.getAttribute("aria-label") || invalid.labels?.[0]?.textContent || reviewModuleLabels[scope]}：${invalid.validationMessage}`),invalid);return;}
    saveModule(scope);
  }
  function moduleButton(module:ReviewModule) {
    return draft.type==="week" ? <button type="button" className="primary-button" disabled={!canPublish && !pastRevision} data-review-save={module} onClick={handleModuleSave}>保存并更新{reviewModuleLabels[module]}</button> : null;
  }
  async function importFile(file: File) {
    try {
      const imported = parseFinanceReviews(JSON.parse(await file.text()));
      const conflicts = imported.filter(record => records.some(item => item.id === record.id));
      confirmOrRun(conflicts.length > 0, `有 ${conflicts.length} 个相同周期，是否更新这些记录？`, () => {
        onChange(imported.reduce(upsertFinanceReview, records));
        setSelectedId(imported[0]?.id ?? selectedId);
        setView("report");
        setStatus(`已导入 ${imported.length} 条复盘；跨电脑使用前请保存完整版本到云端。`);
      });
    } catch (error) {setStatus(error instanceof Error ? error.message : "导入失败");}
    finally {if (fileInput.current) fileInput.current.value = "";}
  }
  function aggregate() {
    try {
      if (draft.type === "week") return;
      const aggregated = aggregateFinanceReviews(records, draft.type, draft.end, draft.monthStartDay ?? 1);
      confirmOrRun(hasDraft, "汇总将替换当前输入，是否继续？", () => {
        setDraft(aggregated);
        resetIncome();
        setLedgerLinked(false);
        setLedgerConfirmed(false);
        setLiveFocus(false);
        setAccountsConfirmed(false);
        setStatus("已汇总连续覆盖的记录，请核对后保存。");
      });
    } catch (error) {setStatus(error instanceof Error ? error.message : "汇总失败");}
  }
  function updateReviewAccount(id: string, patch: Partial<ReviewAccountDraft>) {
    const next = (draft.accounts ?? []).map(row => row.id === id ? {...row, ...patch} : row);
    setDraft({...draft, accounts: next, balances: {...draft.balances, cash: reviewAccountCash(next)}});
    setAccountsConfirmed(false);
  }
  function loadAccounts() {
    if(pastRevision)return setStatus("历史修订使用原周账户余额，不带入本周账户。");
    confirmOrRun(Boolean(draft.accounts), "重新带入会替换复盘中的账户余额与说明，是否继续？", () => {
      setDraft(withReviewAccounts(draft, accounts, draft.accounts ?? makeDraft(draft.type, draft.end).accounts));
      acknowledge(["accounts"]);
      setAccountsConfirmed(false);
    });
  }
  function downloadTemplate() {
    const template = makeDraft(draft.type, draft.end, draft.monthStartDay ?? 1);
    template.accounts = template.accounts?.map(row => ({...row, balance: null}));
    template.balances.cash = null;
    download("finance-review-template.json", JSON.stringify(template, null, 2), "application/json");
  }
  function refreshFocusList(key:"projects"|"bills") {
    if(pastRevision)return setStatus("历史修订使用原周关键事项，不带入本周清单。");
    if (!draft.focus) return;
    const differs = JSON.stringify(draft.focus[key]) !== JSON.stringify(focusSource[key]);
    const prompt = key === "projects"
      ? "用当前大花费项目替换本期项目清单？未保存的金额、预算日期、实际日期和记账标记会被替换，变化说明保留。"
      : "用当前账单与提醒替换本期账单清单？未保存的账单金额和日期会被替换，变化说明保留。";
    confirmOrRun(!followsSource || differs || draft.focus.checks[key], prompt, () => {
        setDraft(current => !current.focus ? current : {...current, focus:{...current.focus,
          [key]:structuredClone(focusSource[key]), checks:{...current.focus.checks,[key]:false}}});
        acknowledge([key]);
        setStatus(`已刷新 ${focusSource[key].length} 项${reviewModuleLabels[key]}，变化说明已保留，待核对。`);
      });
  }
  function refreshFocus() {
    if(pastRevision)return setStatus("历史修订使用原周关键事项，不带入本周清单。");
    confirmOrRun(!followsSource || Object.values(draft.focus?.checks ?? {}).some(Boolean), "刷新会带入当前模块数据并重新核对，变化说明保留。历史复盘请确认这些数据属于该截至日。", () => {
      const focus = newReviewFocus(focusSource);
      focus.notes = {...draft.focus?.notes};
      if(draft.investments) focus.holdings=reviewInvestmentTotal(draft.investments);
      const total=(rows:Array<{amount:number}>)=>rows.reduce((s,r)=>s+Math.round(r.amount*100),0)/100;
      setLiveFocus(false);
      setDraft({...draft,focus,balances:{...draft.balances,otherAssets:total(focus.assets),debt:total(focus.debts)}});
      acknowledge(["projects","bills","balance"]);
    });
  }
  function refreshBalance() {
    if(pastRevision)return setStatus("历史修订使用原周资产负债，不带入本周余额。");
    if (!draft.focus) return;
    const {assets,debts}=focusSource;
    const differs=JSON.stringify([draft.focus.assets,draft.focus.debts])!==JSON.stringify([assets,debts]);
    confirmOrRun(!followsSource || differs || draft.focus.checks.balance,
      "用当前资产负债表替换本期补录资产和负债明细？未保存的金额会被替换，变化说明和其他模块保留。",()=>{
        const total=(rows:Array<{amount:number}>)=>rows.reduce((s,row)=>s+Math.round(row.amount*100),0)/100;
        setDraft(current=>!current.focus ? current : {...current,focus:{...current.focus,
          assets:assets.map(row=>({...row})),debts:debts.map(row=>({...row})),
          holdings:current.investments ? reviewInvestmentTotal(current.investments) : focusSource.holdings,
          checks:{...current.focus.checks,balance:false}},
          balances:{...current.balances,otherAssets:total(assets),debt:total(debts)}});
        acknowledge(["balance"]);
        setStatus(`已刷新 ${assets.length} 项补录资产、${debts.length} 项负债及合计，待核对。`);
      });
  }
  function refreshDashboard() {
    confirmOrRun(true,"将重新带入当前账户、投资、项目、账单、资产负债及目标余额，并重置核对。已填收支不变，是否继续？",()=>{
      const fresh=makeDraft(draft.type,draft.end,draft.monthStartDay ?? 1);
      setDraft({...draft,accounts:fresh.accounts,investments:fresh.investments,goals:fresh.goals,focus:fresh.focus,balances:fresh.balances});
      setDraftSource(sourceSignature);setLiveFocus(false);setAccountsConfirmed(false);setInvestmentsConfirmed(false);
      setDraftModules(moduleSignatures);
    });
  }
  function reviseSelected(record:FinanceReview) {
    setSelectedId(record.id);setSyncDashboard(true);
    const receipt=moduleUpdates.findLast(row=>row.published && !row.module && row.reviewId===record.id &&
      (row.after.financeReviews as FinanceReview[] | undefined)?.some(saved=>saved.id===record.id && saved.savedAt===record.savedAt));
    const snapshot=receipt?.after as DashboardState | undefined;
    setRevision(record.type==="week"?record:null);
    let original:ReviewDraft=structuredClone(record);
    const signatures=Object.fromEntries(Object.keys(reviewModuleLabels).map(key=>[key,snapshot?reviewModuleSignature(snapshot,key as ReviewModule):""])) as Record<ReviewModule,string>;
    if(record.type==="week"){
      const restored=revisionModules(record,moduleUpdates);
      original=restored.draft;Object.assign(signatures,restored.signatures);
      const spendingSave=moduleUpdates.findLast(u=>u.reviewId===record.id && u.asOf===record.end && u.published && (u.module==="spending" || !u.module));
      if(spendingSave) signatures.spending=reviewModuleSignature(spendingSave.after as DashboardState,"spending");
      const {initial,versions}=revisionSpending(record,moduleUpdates,moduleSignatures.spending);
      if(original.ledger && reviewCategories.some(({id,flow})=>flow==="expense" && initial.amounts[id]!==original.amounts[id])) original.ledger=undefined;
      original={...original,...initial};setSpendingVersions(versions);
    }
    setDraft(original);resetIncome();setLiveFocus(false);setLedgerLinked(false);setLedgerConfirmed(false);
    setAccountsConfirmed(Boolean(original.accounts));setInvestmentsConfirmed(Boolean(original.investments));
    setDraftSource(snapshot ? dashboardSourceSignature(snapshot) : "");
    setDraftModules(signatures);
    setView("entry");setStatus("");
  }
  function resolveConflicts() {
    confirmOrRun(true,`${conflictMessage} 仅用当前看板替换上述模块的复盘明细，是否继续？`,()=>{
      const has=(key:DashboardScope)=>conflicts.includes(key);
      let next={...draft,balances:{...draft.balances}};
      if(has("accounts")) {next=withReviewAccounts(next,accounts,draft.accounts);setAccountsConfirmed(false);}
      if(has("investments")) {next.investments=structuredClone(investments);next.balances.investments=reviewInvestmentTotal(investments);setInvestmentsConfirmed(false);}
      if(has("goals")) next.goals=goals.map(goal=>({...goal}));
      const fresh=newReviewFocus(focusSource), focus=next.focus ?? fresh;
      next.focus={...focus,checks:{...focus.checks},holdings:next.investments?reviewInvestmentTotal(next.investments):focus.holdings};
      if(has("projects")){next.focus.projects=fresh.projects;next.focus.checks.projects=false;}
      if(has("bills")){next.focus.bills=fresh.bills;next.focus.checks.bills=false;}
      if(has("balance")){next.focus.assets=fresh.assets;next.focus.debts=fresh.debts;next.focus.checks.balance=false;
        next.balances.otherAssets=fresh.assets.reduce((s,r)=>s+Math.round(r.amount*100),0)/100;
        next.balances.debt=fresh.debts.reduce((s,r)=>s+Math.round(r.amount*100),0)/100;}
      setDraft(next);setLiveFocus(false);acknowledge(conflicts);setStatus("已带入变化的模块，请核对后保存。其他模块的输入已保留。");
    });
  }
  function updateInvestments(value:ReviewInvestments) {
    const total=reviewInvestmentTotal(value);
    setInvestmentsConfirmed(false);setLiveFocus(false);
    setDraft({...draft,investments:value,balances:{...draft.balances,investments:total},focus:draft.focus?{...draft.focus,holdings:total,checks:{...draft.focus.checks,balance:false}}:undefined});
  }
  function useFocusBalances() {
    if (!draft.focus) return;
    const focus = draft.focus;
    confirmOrRun(draft.balances.otherAssets !== null || draft.balances.debt !== null, "将以快照中的补录资产、负债合计替换这两项本期余额，现金和证券账户总资产不变。", () => {
      const total = (rows:Array<{amount:number}>) => rows.reduce((sum,row)=>sum+Math.round(row.amount*100),0)/100;
      setDraft({...draft,balances:{...draft.balances,otherAssets:total(focus.assets),debt:total(focus.debts)}});
    });
  }

  function bindLedger() {
    if(ledgerMonths.some(month=>month.budgets.some(row=>row.reviewPeriod&&row.actual!==0&&row.reviewPeriod.start<=draft.end&&row.reviewPeriod.end>=draft.start))) {
      setStatus("本期已有未标具体日期的周复盘汇总。请修订原复盘或补齐日期后核对，不能用仅有日期的明细覆盖这些金额。");return;
    }
    confirmOrRun(draft.income!==null || reviewCategories.some(row=>row.flow==="expense"&&draft.amounts[row.id]!==null), "将替换本期收入和消费金额，投资与应急划拨、事项说明保持不变。是否继续？", ()=>{
      setDraft(linkDatedReview(draft,ledgerSource.rows));
      setIncomeLinked(false);
      setLedgerLinked(true);
      setLedgerSeen(ledgerSignature);
      setLedgerConfirmed(false);
      setStatus("已按日期带入收支，请核对本期完整性后保存。");
    });
  }
  function bindIncome() {
    confirmOrRun(draft.income!==null, "以本期带日期的工资和其他到账替换收入合计，支出、划拨及说明不变。是否继续？", ()=>{
      setDraft(linkReviewIncome(draft,incomeRows));setIncomeLinked(true);setIncomeSeen(incomeSignature);setIncomeConfirmed(false);
    });
  }
  function saveIncome(entry:DatedEntry, previousId:string|undefined, mode:EntryMode) {
    onSaveIncome(entry,previousId,mode);
    if(pastRevision){followRevisedIncome();return;}
    if (!boundLedger && (incomeLinked || (!draft.incomeLedger && (draft.income===null || draft.income===0)))) {
      setIncomeLinked(true);setIncomeSeen("");setIncomeConfirmed(false);
    }
    setStatus("收入已保存到账本。未联动的手填金额或历史快照保留；需更新时请带入本期收入。");
  }
  function followRevisedIncome(){
    setDraft(current=>({...current,ledger:undefined}));setLedgerLinked(false);
    setIncomeLinked(true);setIncomeSeen("");setIncomeConfirmed(false);
    setStatus("原周收入明细已更新，请核对收入合计后提交。其他分类不变。");
  }

  return <div className="finance-review">
    <dialog ref={resultDialog} className="review-confirm" aria-labelledby="review-result-title" aria-describedby="review-result-message" onCancel={event=>{event.preventDefault();closeSaveResult();}}>
      <h3 id="review-result-title">{saveResult?.title}</h3><p id="review-result-message">{saveResult?.message}</p>
      <div className="data-actions"><button type="button" className="primary-button" autoFocus onClick={closeSaveResult}>{saveResult?.hasField ? "前往检查" : "知道了"}</button></div>
      {publish && conflicts.length>0 && saveResult?.message===conflictMessage && <button type="button" className="secondary-button" onClick={()=>{closeSaveResult();resolveConflicts();}}>只带入变化的模块</button>}
    </dialog>
    <dialog ref={confirmDialog} className="review-confirm" aria-labelledby="review-confirm-title" onCancel={event => {event.preventDefault();setConfirmation(null);}}>
      <h3 id="review-confirm-title">确认更新</h3><p>{confirmation?.message}</p>
      <div className="data-actions"><button type="button" className="secondary-button" autoFocus onClick={() => setConfirmation(null)}>取消</button><button type="button" className="primary-button" onClick={() => {const action=confirmation?.action;setConfirmation(null);if (action) runAction(action);}}>确认</button></div>
    </dialog>
    <div className="review-toolbar">
      <div className="period-tabs" aria-label="复盘视图">
        <button type="button" className={view === "entry" ? "active" : ""} aria-pressed={view === "entry"} onClick={() => setView("entry")}>更新数据</button>
        <button type="button" className={view === "report" ? "active" : ""} aria-pressed={view === "report"} onClick={() => setView("report")}>前后对比</button>
        <button type="button" className={view === "monthly" ? "active" : ""} aria-pressed={view === "monthly"} onClick={() => setView("monthly")}>月度复盘</button>
      </div>
      <div className="data-actions">
        <button className="secondary-button" type="button" onClick={downloadTemplate}>下载模板</button>
        <button className="secondary-button" type="button" onClick={() => fileInput.current?.click()}>导入复盘</button>
        <button className="secondary-button" type="button" disabled={!records.length} onClick={() => download("finance-reviews.json", JSON.stringify({app:"personal-finance-review", version:1, records}, null, 2), "application/json")}>导出记录</button>
        <input className="visually-hidden" ref={fileInput} type="file" accept=".json,application/json" aria-label="导入周期复盘文件" onChange={event => {const file = event.target.files?.[0]; if (file) void importFile(file);}}/>
      </div>
    </div>
    {status && <p className="review-status" role="status">{status}</p>}
    {view==="monthly"&&<MonthlyReviewPanel records={records} updates={moduleUpdates} today={today} projects={focusSource.projects} onSave={record=>{
      confirmOrRun(records.some(row=>row.id===record.id),"该账期已有月度报告，是否按最新周复盘更新？旧版本将保留在历史中。",()=>{
        onChange(upsertFinanceReview(records,record),{record,publish:false,sourceSignature});
        setSelectedId(record.id);setStatus("月度复盘已保存，未重复写入账本，周复盘与历史版本保留。");
        setSaveResult({title:"保存并更新完毕",message:"月度复盘已按10号账期汇总保存，没有重复记账。"});
      });
    }}/>}
    {view === "entry" && <form noValidate onSubmit={event => {
      event.preventDefault();
      const invalid=event.currentTarget.querySelector<HTMLInputElement>("input:invalid,select:invalid,textarea:invalid");
      if(invalid) {
        const label=invalid.getAttribute("aria-label") || invalid.labels?.[0]?.textContent?.trim() || "复盘字段";
        failSave(new Error(`${label}：${invalid.type==="checkbox" ? "请勾选确认。" : invalid.validationMessage}`),invalid);
        return;
      }
      save();
    }}>
      <div className="review-toolbar">{revision ? <><strong>正在修订：{revision.start} 至 {revision.end}</strong><button type="button" className="secondary-button" onClick={()=>resetDraft("week",today)}>退出修订，返回本周</button></> : <><span>当前看板截至：{dashboardAsOf || "尚未整期更新"}</span><button type="button" className="secondary-button" onClick={refreshDashboard}>重新带入当前模块</button></>}</div>
      {publish && conflicts.length>0 && <div role="alert">{conflictMessage} <button type="button" className="secondary-button" onClick={resolveConflicts}>只带入变化的模块</button></div>}
      <div className="review-fields">
        <label className="field"><span>复盘周期</span><select disabled={Boolean(revision)} value={draft.type} onChange={event => event.target.value==="month"?setView("monthly"):resetDraft(event.target.value as ReviewType)}>{Object.entries(reviewTypeNames).map(([type,name]) => <option key={type} value={type}>{name}</option>)}</select></label>
        <label className="field"><span>数据截至</span><input type="date" required readOnly={Boolean(revision)} value={draft.end} onInput={event => {if (!revision && event.currentTarget.validity.valid && event.currentTarget.value && event.currentTarget.value !== draft.end) resetDraft(draft.type, event.currentTarget.value);}}/></label>
        <label className="field"><span>本期外部收入</span><input aria-label="本期外部收入" type="number" step="0.01" required readOnly={boundIncome} value={draft.income ?? ""} onChange={event => setDraft({...draft, income:numeric(event.target.value)})}/></label>
      </div>
      <p className="review-caption">{draft.start} 至 {draft.end} · 人民币 · 填该日期范围内的发生额，不填跨期累计数。没有发生填 0，空白保留为待补。</p>
      {draft.type === "week" && <section aria-label="本周变化说明"><label className="field"><span>整体变化说明情况（可选）</span>
        <textarea rows={3} aria-label="整体变化说明情况" value={draft.overallChange ?? ""}
          placeholder="这周我的钱主要花在哪里？和上周相比，什么变了？下周想做哪一个调整？"
          onChange={event => setDraft({...draft, overallChange:event.target.value})}/>
      </label><div className="data-actions"><button type="button" className="primary-button" onClick={saveNote}>保存并更新说明</button>
        <button type="button" className="secondary-button" onClick={()=>onOpenModule("weeklyChanges")}>查看各周说明</button></div></section>}
      {draft.type==="month"&&<label className="field"><span>月度起算日</span><select aria-label="月度起算日" value={draft.monthStartDay ?? 1} onChange={event=>resetDraft(draft.type,draft.end,Number(event.target.value) as 1|10)}><option value="10">每月10日至下月9日</option><option value="1">自然月（保留旧口径）</option></select></label>}
      <section className="review-income" aria-label="复盘收入录入" data-review-module="income">
        <div className="review-toolbar"><h3>本期收入 · 工资与其他到账</h3><span className="review-caption">{draft.start} 至 {draft.end}</span></div>
        {incomeMonths.length>1&&<label className="field"><span>到账月份</span><select aria-label="复盘收入月份" value={incomeMonth?.id ?? ""} onChange={event=>{const next=event.target.value;confirmOrRun(incomePending,"切换月份会放弃尚未保存的收入输入，是否继续？",()=>{setIncomeMonthId(next);setIncomePending(false);});}}>{incomeMonths.map(month=><option key={month.id} value={month.id}>{month.id}</option>)}</select></label>}
        {incomeMonth ? <DatedLedgerEditor key={`${draft.start}:${draft.end}:${incomeMonth.id}:${incomeEditorRevision}`} embedded range={{start:draft.start,end:draft.end}} flow="income" month={incomeMonth} entries={datedEntries} onSave={saveIncome} onDelete={id=>{onDeleteIncome(id);if(pastRevision)followRevisedIncome();}} onDirtyChange={setIncomePending}/> : <p>该日期尚无月份账本。<button type="button" className="secondary-button" onClick={()=>onOpenModule("income")}>前往收入添加月份</button></p>}
        <div className="review-toolbar"><span className="review-caption">账本已登记：工资 {reviewMoney(incomeRows.filter(row=>row.categoryId==="salary").reduce((sum,row)=>sum+Math.round(row.amount*100),0)/100)} · 其他收入 {reviewMoney(incomeRows.filter(row=>row.categoryId==="otherIncome").reduce((sum,row)=>sum+Math.round(row.amount*100),0)/100)}</span><div className="data-actions"><button type="button" className="secondary-button" disabled={boundLedger||incomeLinked} onClick={bindIncome}>带入本期收入</button>{!boundLedger&&(incomeLinked||draft.incomeLedger)&&<button type="button" className="secondary-button" onClick={()=>{setIncomeLinked(false);setIncomeConfirmed(false);setDraft({...draft,incomeLedger:undefined});}}>收入改为手填</button>}</div></div>
        {incomeLinked&&!ledgerLinked&&<label className="review-ledger-confirm"><input type="checkbox" required checked={incomeConfirmed} onChange={event=>setIncomeConfirmed(event.target.checked)}/>已核对本期工资和其他收入，未到账不算收入</label>}
        <div className="data-actions">{moduleButton("income")}</div>
      </section>
      {draft.type!=="quarter"&&<section className="review-cycle" aria-label="十号账期累计"><h3>10号账期 · 每周收支</h3><p>{cycle.start} 至 {cycle.limit} · 截至 {cycle.end}</p>
        <p>已登记收入 {reviewMoney(cycleSource.income)} · 支出 {reviewMoney(cycleSpending)} · 结余 {reviewMoney(cycleSource.income-cycleSpending)}</p>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>周内日期</th><th>工资</th><th>其他收入</th><th>支出</th><th>结余</th><th>结余较前段</th></tr></thead><tbody>{cycleWeeks.map(row=><tr key={row.start}><th>{row.start.slice(5)} 至 {row.end.slice(5)}<small>{row.days} 天 · {row.count} 笔</small></th><td>{row.count ? reviewMoney(row.salary) : "未登记"}</td><td>{row.count ? reviewMoney(row.other) : "未登记"}</td><td>{row.count ? reviewMoney(row.spending) : "未登记"}</td><td>{row.count ? reviewMoney(row.surplus) : "未登记"}</td><td>{row.surplusDelta===null ? "无同天数基准" : change(row.surplusDelta)}</td></tr>)}</tbody></table></div>
        <p className="review-caption">口径：日期账本 + 未入账项目实付，不含手填周汇总。未登记不代表没有发生；相关月份还有 {cycleSource.undated.length} 项未标日期金额。{draft.start<cycle.start ? "本次复盘跨账期，本表仅列所示账期内的数据。" : ""}</p>
      </section>}
      <section className="review-ledger" aria-label="本期日期收支">
        <div className="review-toolbar"><h3>本期日期收支</h3><div className="data-actions"><button type="button" className="secondary-button" onClick={()=>onOpenModule("income")}>前往收入</button><button type="button" className="secondary-button" onClick={()=>onOpenModule("spending")}>前往支出</button></div></div>
        <p>账本已标日期 {ledgerSource.rows.length} 笔 · 收入 {reviewMoney(ledgerSource.income)} · 净支出 {reviewMoney(ledgerSource.spending)}</p>
        {ledgerSource.unassigned.length>0&&<p role="alert" className="review-status">{ledgerSource.unassigned.length} 笔支出分类归属待确认，暂不能带入。</p>}
        {ledgerSource.undated.length>0&&<details><summary>相关月份还有 {ledgerSource.undated.length} 项未标日期金额（不计入本期）</summary><ul>{ledgerSource.undated.map((row,index)=><li key={index}>{row.month} · {row.name}：{reviewMoney(row.amount)}</li>)}</ul><p className="review-caption">负数表示已标日期净额高于月度净额，需核对退款或月度金额；未确认到账的工资规划也不计入本期。</p></details>}
        <LedgerRows rows={ledgerSource.rows}/>
        <div className="review-toolbar"><span className="review-caption">{ledgerLinked ? "已联动当前账本" : draft.ledger ? `已保存快照 · ${draft.ledger.length} 笔，尚未替换为当前账本` : "本期金额尚未与日期明细联动"}</span><div className="data-actions"><button type="button" className="secondary-button" disabled={ledgerLinked||ledgerSource.unassigned.length>0} onClick={bindLedger}>带入并联动本期收支</button>{boundLedger&&<button type="button" className="secondary-button" onClick={()=>{setLedgerLinked(false);setLedgerConfirmed(false);setDraft({...draft,ledger:undefined});}}>改为手填</button>}</div></div>
        {ledgerLinked&&<label className="review-ledger-confirm"><input type="checkbox" required checked={ledgerConfirmed} onChange={event=>setLedgerConfirmed(event.target.checked)}/>已核对本期全部收支，含未发生的分类；剩余未标日期金额不属于本期</label>}
      </section>
      {draft.type === "month" && <label className="field"><span>月预算口径</span><select value={draft.budget?.mode ?? budgetMode} onChange={event => {setBudgetMode(event.target.value as BudgetMonthMode);setDraft({...draft,budget:undefined});}}><option value="normal">普通月</option><option value="trip">出差月</option></select></label>}
      <section data-review-module="spending" aria-label="复盘支出录入">
      {revision&&<div className="review-toolbar"><h3>原周支出 · {draft.start} 至 {draft.end}</h3>
        {spendingVersions.length>0&&<label className="field"><span>带入本周已保存版本</span><select aria-label="带入本周支出版本" value="" onChange={event=>{
          if(!event.target.value)return;
          const v=spendingVersions[Number(event.target.value)];
          confirmOrRun(true,"仅替换这张表的金额和备注，提交前不会改账。",()=>{
            setDraft(current=>({...current,amounts:{...v.amounts},notes:{...v.notes},expenseMonthSplit:v.expenseMonthSplit,ledger:undefined}));
            setLedgerLinked(false);setLedgerConfirmed(false);
          });
        }}><option value="">选择历史版本</option>{spendingVersions.map((v,i)=><option key={i} value={String(i)}>{v.label} · {new Date(v.savedAt).toLocaleString("zh-CN")} · 消费 {reviewMoney(reviewCategories.reduce((s,c)=>s+(c.flow==="expense"?Math.round(v.amounts[c.id]*100):0),0)/100)}</option>)}</select></label>}</div>}
      <div className="table-wrap"><table className="review-table">
        <thead><tr><th>项目</th><th>本期金额</th><th>发生事项／变化原因（可选）</th></tr></thead>
        <tbody>{reviewCategories.map(row => <tr key={row.id}><th scope="row">{row.name}<small>{row.id === "investment" ? "净划入，取回填负数" : row.id === "emergency" ? "净转入，取用填负数" : "实际净支出，扣除退款"}</small></th>
          <td><input type="number" step="0.01" required readOnly={boundLedger&&row.flow==="expense"&&(!revision||ledgerLinked)} aria-label={`${row.name}本期金额`} value={draft.amounts[row.id] ?? ""} onChange={event => setDraft({...draft,...(revision && draft.ledger && row.flow==="expense" ? {ledger:undefined,incomeLedger:draft.ledger.filter(item=>item.flow==="income")} : {}), amounts:{...draft.amounts,[row.id]:numeric(event.target.value)}})}/></td>
          <td><input type="text" aria-label={`${row.name}本期事项`} placeholder={row.id === "learning" ? "课程、书籍、工具名称及用途" : undefined} value={draft.notes[row.id] ?? ""} onChange={event => setDraft({...draft, notes:{...draft.notes,[row.id]:event.target.value}})}/></td></tr>)}</tbody>
      </table></div>
      <p className="review-caption">应急&学习金在预算中合并，在复盘中分开：应急填净转入，学习填实际支出与用途。微信充值、自有账户互转、基金预留不记消费；实际付款只记一次。</p>
      {draft.type==="week"&&<p className="review-caption">有实际付款日期的大花费项目会自动计入对应周，不用再填一遍。已包含在支出账本里的，请在项目上勾选「已计入支出账本」。</p>}
      {spendingConflict&&<div className="review-status"><strong>{draftModules.spending ? "本周账本支出有变化" : "这份旧报告没有可比对的账本快照"}</strong>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>消费分类</th><th>本周账本（含周汇总）</th><th>本次修订</th></tr></thead><tbody>{reviewCategories.filter(row=>row.flow==="expense").map(row=><tr key={row.id}><th>{row.name}</th><td>{reviewMoney(currentSpending.filter(item=>item.group===row.id).reduce((n,item)=>n+Math.round(item.amount*100),0)/100)}</td><td>{draft.amounts[row.id]===null?"待填":reviewMoney(draft.amounts[row.id]!)}</td></tr>)}</tbody></table></div>
        <p>核对后保留上方填写的金额和备注，不会立即写入账本。</p>
        <button className="secondary-button" type="button" onClick={()=>{setDraftModules(base=>({...base,spending:moduleSignatures.spending}));setStatus("已核对本周账本，请保存支出。");}}>已核对，保留本次修订</button></div>}
      {draft.type==="week" && <p className="review-caption">支出账期：{expenseMonth(draft.start)===expenseMonth(draft.end) ? expenseMonth(draft.end) : `${expenseMonth(draft.start)} / ${expenseMonth(draft.end)}`} · 每月10日至次月9日，10日前归上月</p>}
      {draft.type==="week" && expenseMonth(draft.start)!==expenseMonth(draft.end) && <section aria-label="跨账期支出归属" className="review-cross-month">
        <h3>跨账期支出归属</h3>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>项目</th><th>{expenseMonth(draft.start)} 账期（10日前）</th><th>{expenseMonth(draft.end)} 账期（10日起）</th></tr></thead>
          <tbody>{reviewExpenseMonths(draft,ledgerSource.rows).map(row=><tr key={row.group}><th>{row.name}</th>
            <td><input type="number" step="0.01" aria-label={`${row.name}${expenseMonth(draft.start)}实际支出`} value={row.first ?? ""} readOnly={boundLedger&&(!revision||ledgerLinked)} placeholder="待填写" onChange={event=>{
              const split={...draft.expenseMonthSplit};
              if(event.target.value==="") delete split[row.group];else split[row.group]=Number(event.target.value);
              setDraft({...draft,expenseMonthSplit:split,...(revision && draft.ledger ? {ledger:undefined,incomeLedger:draft.ledger.filter(item=>item.flow==="income")} : {})});
            }}/></td><td><output aria-label={`${row.name}${expenseMonth(draft.end)}实际支出`}>{row.last===undefined ? "待确认" : reviewMoney(row.last)}</output></td></tr>)}</tbody>
        </table></div>
      </section>}
      <div className="data-actions">{moduleButton("spending")}</div></section>
      <ReviewInvestmentsEditor value={draft.investments} onChange={updateInvestments} confirmed={investmentsConfirmed} onConfirm={setInvestmentsConfirmed} onOpen={()=>onOpenModule("investment")} saveAction={moduleButton("investments")}/>
      <ReviewFocusChecklist focus={draft.focus} asOf={draft.end} live={followsSource} onChange={focus=>{
        setLiveFocus(false);
        const total=(rows:Array<{amount:number}>)=>rows.reduce((s,r)=>s+Math.round(r.amount*100),0)/100;
        setDraft({...draft,focus,balances:{...draft.balances,otherAssets:total(focus.assets),debt:total(focus.debts)}});
      }} onRefresh={refreshFocus} onRefreshProjects={()=>refreshFocusList("projects")} onRefreshBills={()=>refreshFocusList("bills")} onRefreshBalance={refreshBalance} onOpen={onOpenModule} onUseBalances={useFocusBalances} saveAction={key=>moduleButton(key)}/>
      <section aria-labelledby="review-accounts-title" className="review-accounts" data-review-module="accounts">
        <div className="review-toolbar"><h3 id="review-accounts-title">本期账户余额</h3><button className="secondary-button" type="button" disabled={!accounts.length} onClick={loadAccounts}>带入账户管理余额</button></div>
        {draft.accounts ? <>
          <p className="review-caption">截至 {draft.end} · 带入值仅供核对，并非本期已确认余额。证券账户、他人资金或已另计的余额请取消计入现金。</p>
          <div className="table-wrap"><table className="review-table review-account-table"><thead><tr><th>账户 / 用途</th><th>本期期末余额</th><th>计入个人现金</th><th>本期变动说明</th></tr></thead>
            <tbody>{draft.accounts.map(row => <tr key={row.id}><th scope="row">{row.name}<small>{row.type} · {row.purpose}</small></th>
              <td><input type="number" min="0" step="0.01" required aria-label={`${row.name}复盘期末余额`} value={row.balance ?? ""} onChange={event => updateReviewAccount(row.id, {balance:numeric(event.target.value)})}/></td>
              <td><input type="checkbox" aria-label={`${row.name}计入个人现金`} checked={row.included} onChange={event => updateReviewAccount(row.id,{included:event.target.checked})}/></td>
              <td><input type="text" aria-label={`${row.name}本期变动说明`} value={row.note} onChange={event => updateReviewAccount(row.id,{note:event.target.value})}/></td></tr>)}</tbody>
            <tfoot><tr><th>个人现金合计</th><td colSpan={3}>{draft.balances.cash === null ? "待补余额" : reviewMoney(draft.balances.cash)}</td></tr></tfoot>
          </table></div>
          <div className="review-account-options">
            <label><input type="checkbox" checked={accountsConfirmed} onChange={event => setAccountsConfirmed(event.target.checked)}/>已核对本期期末账户余额</label>
            {moduleButton("accounts")}
          </div>
        </> : <p className="review-caption">本期尚无账户明细，可带入核对；不带入时保留手填现金合计。</p>}
      </section>
      {displayGoals&&<details className="review-method" data-review-module="goals"><summary>目标余额 · 自动汇总</summary><div className="table-wrap"><table className="review-table"><thead><tr><th>目标</th><th>金额</th><th>来源</th></tr></thead><tbody>{displayGoals.map(row=>{
        const source=goalBalanceSource(row,goals,accounts);
        return <tr key={row.id}><th>{row.name}</th><td>{source.mode==="manual" ? <input aria-label={`${row.name}复盘目标余额`} type="number" min="0" step="0.01" required value={Number.isFinite(row.current)?row.current:""} onChange={event=>setDraft({...draft,goals:displayGoals.map(item=>item.id===row.id?{...item,current:event.target.value===""?NaN:Number(event.target.value)}:item)})}/> : <span aria-label={`${row.name}自动金额`}>{reviewMoney(row.current)}</span>}</td><td>{source.label}{source.mode==="accounts"&&<small>已保存账户余额</small>}</td></tr>;
      })}</tbody></table></div><div className="data-actions">{moduleButton("goals")}</div></details>}
      <h3>期末个人资产与负债</h3>
      <div className="review-fields balances">{Object.entries(balanceLabels).map(([key,label]) => <label className="field" key={key}><span>{label} · 明细合计</span><input type="number" min="0" step="0.01" required readOnly={key === "cash" ? Boolean(draft.accounts) : key==="investments" ? Boolean(draft.investments) : Boolean(draft.focus)} aria-label={label} value={Number.isFinite(draft.balances[key as keyof typeof draft.balances]) ? draft.balances[key as keyof typeof draft.balances]! : ""} onChange={event => setDraft({...draft,balances:{...draft.balances,[key]:numeric(event.target.value)}})}/></label>)}</div>
      <p className="review-caption">现金及存款含微信、应急与本人持有的专项现金；证券账户总资产含其中现金和持仓，两边不重复。已交给家人的钱不计个人资产。</p>
      <label className="field"><span>本期补充事项（可选）</span><textarea rows={2} value={draft.summary} onChange={event => setDraft({...draft,summary:event.target.value})}/></label>
      <div className="review-toolbar">
        {draft.type==="week"&&!pastRevision&&<label className="field"><span>保存范围</span><select aria-label="复盘保存范围" value={publish?"dashboard":"history"} onChange={event=>setSyncDashboard(event.target.value==="dashboard")}><option value="dashboard" disabled={!canPublish}>更新本期看板并保留历史</option><option value="history">仅保存历史报告</option></select></label>}
        {pastRevision?<p>修订归入原周，重算关联账本与趋势。后来核对的账户余额不变。</p>:!canPublish&&draft.type==="week"&&<p>本期早于已有最新一期或属于未来日期，仅保存历史报告，不覆盖当前看板。</p>}
        {draft.type==="week"&&<p className="review-caption">账本已记录的金额须先补日期，避免再次记账。投资与应急划拨不计消费，期末余额直接替换，不再加减收支。预算和计划不变。</p>}
        <div className="data-actions review-save-actions">
          <button className="primary-button" type="submit">{pastRevision?"提交原周修订并更新看板":publish?"全部保存并更新看板":"保存历史报告并分析"}</button>
          <button className="secondary-button" type="button" disabled={!backupReady} onClick={onExportBackup}>下载本地完整备份</button>
          {draft.type !== "week" && <button className="secondary-button" type="button" onClick={aggregate}>从已有记录汇总</button>}
        </div>
      </div>
    </form>}
    {backupStatus && <p className="review-status review-backup-status" role="status">{backupStatus}</p>}
    {view === "report" && (!selected || !analysis ? <p>尚无复盘记录。</p> : <section aria-label="周期对比报告">
      {reportHasPendingModules&&<p className="review-status" role="status">本期有模块已单独更新；此报告仍是上次全部保存的版本。</p>}
      <div className="review-toolbar">
        <label className="field"><span>报告期间</span><select aria-label="报告期间" value={selected.id} onChange={event => setSelectedId(event.target.value)}>{records.map(record => <option key={record.id} value={record.id}>{reviewTypeNames[record.type]} · {record.start} 至 {record.end}</option>)}</select></label>
        <div className="data-actions"><button className="secondary-button" type="button" onClick={() => confirmOrRun(hasDraft, "修订会替换当前未保存的输入，是否继续？", () => reviseSelected(selected))}>修订本期</button>
          <button className="secondary-button" type="button" onClick={() => download(`finance-${selected.type}-${selected.start}.md`,[financeReviewReport(selected,records,focusSource.projects),selected.monthlyModules?monthlyModuleReport(selected.monthlyModules,monthlyModuleBaseline?.modules??{},selected,monthlyModuleBaseline??selected):""].filter(Boolean).join("\n\n"),"text/markdown;charset=utf-8")}>下载报告</button>
          <button className="secondary-button" type="button" disabled={!backupReady} onClick={onExportBackup}>下载本地完整备份</button></div>
      </div>
      <p className="review-caption">{analysis.previous ? `对比上期：${analysis.previous.start} 至 ${analysis.previous.end}` : monthlyModuleBaseline?"收支暂无已存上期月报；模块按保存时的上账期快照比较。":"首次基准，暂无上期对比"}</p>
      {selected.type === "week" && selected.overallChange && <section aria-label="整体变化说明情况"><h3>整体变化说明情况</h3>
        <p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{selected.overallChange}</p></section>}
      {selected.type==="month"&&<p className="review-caption">{selected.monthStartDay===10 ? "10号账期：每月10日至下月9日" : "自然月报告：沿用原口径"}</p>}
      {selected.incomeLedger&&<><p className="review-caption">收入来源：保存时的到账明细快照</p><LedgerRows rows={selected.incomeLedger}/></>}
      {selected.ledger&&<><p className="review-caption">收支来源：保存时的日期明细快照 · {selected.ledger.length} 笔</p><LedgerRows rows={selected.ledger}/></>}
      <div className="review-metrics">
        <div><span>本期收入</span><strong>{reviewMoney(analysis.totals.income)}</strong>{reviewIncomeRows(selected)&&<small>工资 {reviewMoney(reviewIncomeRows(selected)!.filter(row=>row.categoryId==="salary").reduce((sum,row)=>sum+Math.round(row.amount*100),0)/100)} · 其他 {reviewMoney(reviewIncomeRows(selected)!.filter(row=>row.categoryId==="otherIncome").reduce((sum,row)=>sum+Math.round(row.amount*100),0)/100)}</small>}</div>
        <div><span>本期实际消费</span><strong>{reviewMoney(analysis.totals.spending)}</strong>{selected.type==="week"&&<small>含按付款日补计的项目实付 {reviewMoney(analysis.totals.projectPaid)}</small>}</div>
        <div><span>本期收支结余</span><strong>{reviewMoney(analysis.totals.surplus)}</strong></div>
        <div><span>期末净资产</span><strong>{reviewMoney(analysis.totals.netWorth)}</strong><small>较上期余额 {change(analysis.netWorthDelta)}</small></div>
      </div>
      {selected.monthlyModules?<MonthlyModuleComparison current={selected.monthlyModules} previous={monthlyModuleBaseline?.modules??{}} currentRange={selected} previousRange={monthlyModuleBaseline??selected}/>:<ReviewInvestmentComparison current={selected} previous={analysis.previous}/>}
      {!selected.monthlyModules&&<section className="review-highlights" aria-label="本期关键变化"><h3>本期关键变化</h3>
        {analysis.highlights.map(row=><details key={row.id} className="review-highlight"><summary><span className="review-highlight-title">{row.title}<small>{row.state}</small></span><span>{row.summary}</span></summary>
          {row.details.length ? <ul>{row.details.map((detail,index)=><li key={index}>{detail}</li>)}</ul> : <p className="review-caption">暂无额外明细。</p>}
        </details>)}
      </section>}
      <h3>下期动作</h3><ul>{analysis.actions.map(action => <li key={action}>{action}</li>)}</ul>
      <details className="review-method"><summary>收支分类明细</summary>
      <div className="table-wrap"><table className="review-table"><thead><tr><th>项目</th><th>本期</th><th>上期</th><th>变化</th><th>本期事项</th></tr></thead>
        <tbody>{analysis.rows.map(row => <tr key={row.id}><th scope="row">{row.name}{row.flow === "transfer" && <small>划拨，不计消费</small>}</th><td>{reviewMoney(row.amount)}</td><td>{row.previous === null ? "无基准" : reviewMoney(row.previous)}</td><td>{change(row.delta)}</td><td>{row.note || "未填写"}</td></tr>)}</tbody>
      </table></div></details>
      {!selected.monthlyModules&&analysis.accountRows.length > 0 && <details className="review-method" aria-label="账户余额对比"><summary>账户余额对比</summary>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>账户</th><th>本期期末</th><th>上期期末</th><th>变化</th><th>计入现金</th><th>本期说明</th></tr></thead>
          <tbody>{analysis.accountRows.map(row => <tr key={row.id}><th scope="row">{row.name}<small>{row.purpose}</small></th><td>{row.current === null ? "未记录" : reviewMoney(row.current)}</td><td>{row.previous === null ? "无基准" : reviewMoney(row.previous)}</td><td>{change(row.delta)}</td><td>{row.included === null ? "未记录" : row.included ? "是" : "否"}</td><td>{row.note || "未填写"}<small>{row.status}</small></td></tr>)}</tbody>
        </table></div></details>}
      {selected.budget && <details className="review-method" open><summary>月预算核对 · {selected.budget.mode === "normal" ? "普通月" : "出差月"}</summary>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>项目</th><th>整月预算</th><th>本期金额</th><th>预算减本期</th></tr></thead><tbody>{analysis.budgetRows.map(row => <tr key={row.id}><th>{row.name}</th><td>{reviewMoney(row.budget)}</td><td>{reviewMoney(row.amount)}</td><td>{reviewMoney(row.remaining)}</td></tr>)}</tbody></table></div>
      </details>}
      {selected.summary && <p className="review-caption">本期补充：{selected.summary}</p>}
      <details className="review-method"><summary>余额变化与数据口径</summary>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>期末余额</th><th>本期</th><th>上期</th></tr></thead><tbody>{Object.entries(balanceLabels).map(([key,label]) => <tr key={key}><th>{label}</th><td>{reviewMoney(selected.balances[key as keyof typeof selected.balances])}</td><td>{analysis.previous ? reviewMoney(analysis.previous.balances[key as keyof typeof selected.balances]) : "无基准"}</td></tr>)}</tbody></table></div>
        <p>日均消费：本期 {reviewMoney(analysis.totals.spending / analysis.totals.days)}{analysis.prior ? `；上期 ${reviewMoney(analysis.prior.spending / analysis.prior.days)}` : ""}</p>
        <ul>{analysis.notices.map(note => <li key={note}>{note}</li>)}</ul>
      </details>
    </section>)}
  </div>;
}

function LedgerRows({rows}:{rows:NonNullable<FinanceReview["ledger"]>}) {
  return <details className="review-method"><summary>日期收支明细 · {rows.length} 笔</summary><div className="table-wrap"><table className="review-table"><thead><tr><th>日期</th><th>收支 / 分类</th><th>金额</th><th>事项 / 用途</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td>{row.date}</td><td>{row.flow==="income" ? "收入" : "支出"} · {row.name}</td><td>{reviewMoney(row.amount)}</td><td>{row.note||"未填写"}</td></tr>)}</tbody></table></div></details>;
}
