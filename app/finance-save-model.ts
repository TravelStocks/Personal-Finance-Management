type FinanceStorage = Pick<Storage, "getItem" | "setItem">;
type SaveMetadata = {updatedAt: string; cloudPending: boolean};
type SavedData = Record<string, unknown> & {_localSave?: SaveMetadata};
export const financeSaveConflict = "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份";

export function financeDataOnly(data: object): Record<string, unknown> {
  const result = {...data} as SavedData;
  delete result._localSave;
  return result;
}

export function hasPendingFinanceSave(data: object) {
  return (data as SavedData)._localSave?.cloudPending === true;
}

// Keep metadata in the same atomic storage write as the data it describes.
export function writeLocalFinanceData(storage: FinanceStorage, key: string, data: object, cloudClean = false, now = new Date().toISOString(), expectedData?: string) {
  const raw = storage.getItem(key);
  let previous: SavedData | null = null;
  try {previous = raw ? JSON.parse(raw) as SavedData : null;} catch { /* Explicit backup recovery may replace an unreadable record. */ }
  if (expectedData !== undefined && JSON.stringify(previous ? financeDataOnly(previous) : null) !== expectedData) {
    throw new Error(financeSaveConflict);
  }
  const clean = financeDataOnly(data);
  const changed = !previous || JSON.stringify(financeDataOnly(previous)) !== JSON.stringify(clean);
  const metadata: SaveMetadata = {
    updatedAt: changed ? now : previous?._localSave?.updatedAt ?? now,
    cloudPending: !cloudClean && (changed || Boolean(previous && hasPendingFinanceSave(previous))),
  };
  storage.setItem(key, JSON.stringify({...clean, _localSave: metadata}));
  return metadata;
}

export function markFinanceCloudSaved(storage: FinanceStorage, key: string, uploadedData: object) {
  const raw = storage.getItem(key);
  if (!raw) return false;
  const current = JSON.parse(raw) as SavedData;
  // A slow upload must not mark edits made during that request as synchronized.
  if (JSON.stringify(financeDataOnly(current)) !== JSON.stringify(financeDataOnly(uploadedData))) return false;
  writeLocalFinanceData(storage, key, current, true);
  return true;
}

export function financeBackupSignature(backup: {data: object; snapshots: unknown[]; monthlyArchives: unknown[]}) {
  return JSON.stringify({data: financeDataOnly(backup.data), snapshots: backup.snapshots, monthlyArchives: backup.monthlyArchives});
}

export function localFinanceBackupFile(backup: {version: 1; exportedAt: string; data: object; snapshots: unknown[]; monthlyArchives: unknown[]}, uniqueId: string) {
  const stamp = new Date(backup.exportedAt).toISOString().replace(/[:.]/g, "-");
  const {version, exportedAt, data, snapshots, monthlyArchives} = backup;
  const rows = data as Record<string, unknown>;
  const count = (key: string) => Array.isArray(rows[key]) ? rows[key].length : 0;
  const intake=rows.statementImports as {batches?:unknown[];rows?:unknown[];sheets?:unknown[]}|undefined;
  const backupSummary = {
    ledgerMonths: count("monthlyRecords"), datedEntries: count("datedEntries"),
    reviews: count("financeReviews"), updates: count("reviewUpdates"),
    weeklyNotes: rows.weeklyNotes && typeof rows.weeklyNotes === "object" ? Object.keys(rows.weeklyNotes).length : 0,
    snapshots: snapshots.length, monthlyArchives: monthlyArchives.length,
    ...(intake?{statementImportBatches:intake.batches?.length??0,statementPendingRows:intake.rows?.length??0,statementPendingSheets:intake.sheets?.length??0}:{}),
  };
  return {
    name: `personal-finance-full-${stamp}-${uniqueId}.json`,
    content: JSON.stringify({version, exportedAt, data, snapshots, monthlyArchives, backupSummary}, null, 2),
    summary: backupSummary,
  };
}

// Keep every archive version in storage, but one latest observation per month in charts.
export function latestMonthlyArchiveVersions<T extends {monthId: string; savedAt: string}>(archives: T[]): T[] {
  const latest = new Map<string, T>();
  for (const archive of archives) {
    const previous = latest.get(archive.monthId);
    if (!previous || archive.savedAt > previous.savedAt) latest.set(archive.monthId, archive);
  }
  return [...latest.values()];
}
