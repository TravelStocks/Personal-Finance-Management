import {changeDatedEntry, datedReviewSource, undatedAmount, type DatedEntry, type LedgerMonth} from "./dated-ledger-model";
import {newReviewDraft, reviewCategories, reviewPeriod, reviewToday, type FinanceReview, type ReviewDraft} from "./finance-review-model";
import {accountingWeeks} from "./accounting-review-model";
import {expenseMonth} from "./expense-period";
import {projectPayments, type PaymentSource} from "./project-payments";
import type {DashboardState, ReviewUpdate} from "./review-dashboard-sync";
import {emptyImportState, importGroups, importKinds, type ImportBatch, type ImportMapping, type ImportRow, type ImportSheet, type ImportState} from "./statement-import-types";

const round=(n:number)=>Math.round(n*100)/100;
const sum=(rows:number[])=>rows.reduce((s,n)=>s+Math.round(n*100),0)/100;
const normalize=(s:string)=>s.replace(/[\s（）()：:【】\[\]]/g,"").toLowerCase();
export {detectImportHeader} from "./statement-import-format";
export async function readStatementFile(file:File){return (await import("./statement-file-reader")).readFileInWorker(file);}
export function parseStatementDate(raw:string) {
  const value=raw.trim().replace(/^'/,"");
  if(/^\d{5}(?:\.\d+)?$/.test(value)&&Number(value)>20000&&Number(value)<80000)return new Date(Date.UTC(1899,11,30)+Math.floor(Number(value))*86400000).toISOString().slice(0,10);
  let match=value.match(/^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})(?:日|\s|T|$)/);
  if(!match && /^\d{8}$/.test(value))match=[value,value.slice(0,4),value.slice(4,6),value.slice(6,8)];
  if(!match)return "";
  const date=`${match[1]}-${match[2].padStart(2,"0")}-${match[3].padStart(2,"0")}`;
  return Number.isFinite(Date.parse(date))&&new Date(date+"T00:00:00Z").toISOString().slice(0,10)===date?date:"";
}
function amount(raw:string) {
  const value=raw.trim().replace(/[,，¥￥\s]/g,"").replace(/元$/,"").replace(/^\((.*)\)$/,"-$1");
  return /^[-+]?\d+(?:\.\d{1,2})?$/.test(value)?round(Number(value)):NaN;
}
export function mapImportSheets(sheets:ImportSheet[]):ImportRow[] {
  if(sheets.reduce((n,s)=>n+s.rows.length,0)>5000)throw new Error("每批最多 5000 行，请分批核对。");
  return sheets.flatMap(sheet=>{
    const m=sheet.mapping;
    if(m.date<0 || (m.amount<0&&m.debit<0&&m.credit<0))throw new Error(`${sheet.fileName} / ${sheet.sheetName}：请指定日期和金额列。`);
    return sheet.rows.slice(sheet.headerRow+1).flatMap((raw,index)=>{
      if(!raw.some(v=>v.trim()))return [];
      const cell=(key:keyof ImportMapping)=>raw[m[key]]??"";
      if(normalize(cell("date"))===normalize(sheet.rows[sheet.headerRow]?.[m.date]??""))return [];
      const debit=amount(cell("debit")),credit=amount(cell("credit")),signed=amount(cell("amount"));
      const directionText=cell("direction"),description=cell("description").trim();
      const warnings:string[]=[];
      let value=Number.isFinite(signed)?signed:0,direction:ImportRow["direction"]="unknown";
      if((Number.isFinite(debit)&&debit!==0)||(Number.isFinite(credit)&&credit!==0)){
        if(debit&&credit){value=0;warnings.push("收入和支出列同时有金额，请拆分或核对。");}
        else if(debit){value=debit;direction="out";}else {value=credit;direction="in";}
      }else if(/支出|付款|借|out|debit/i.test(directionText)||signed<0)direction="out";
      else if(/收入|收款|贷|in|credit/i.test(directionText))direction="in";
      if(direction==="unknown")warnings.push("未识别收支方向，请核对收入或支出。");
      const isTransfer=/转账|互转|提现|充值|还款|银证|证券转|基金申购|基金赎回/.test(description+directionText);
      let kind:ImportRow["kind"]=isTransfer?"transfer":direction==="in"?(/退款|退货|退回/.test(description+cell("status"))?"refund":"income"):"expense";
      if(/失败|关闭|取消|未支付/.test(cell("status")))kind="ignore";
      if(/退款/.test(cell("status"))&&direction==="out")warnings.push("原交易标有退款状态，请核对退款是否另列。");
      if(isTransfer)warnings.push("疑似转账/还款，请确认是本人账户互转；给他人的付款应改为支出。");
      let group:ImportRow["group"]=kind==="income"?(/工资|薪资|薪酬|salary/i.test(description)?"salary":"otherIncome"):
        /房租|租金/.test(description)?"rent":/课程|学费|书籍|培训/.test(description)?"learning":/旅游|机票|酒店/.test(description)?"travel":/早餐|地铁|公交|零食/.test(description)?"small":"daily";
      if(kind==="ignore")group="daily";
      return [{id:`${sheet.id}:${sheet.headerRow+index+2}`,fileName:sheet.fileName,fileHash:sheet.fileHash,sheetName:sheet.sheetName,
        sourceRow:sheet.headerRow+index+2,raw:[...raw],accountId:sheet.accountId,date:parseStatementDate(cell("date")),
        amount:round(Math.abs(value)),direction,description,reference:cell("reference").trim().replace(/^'/,""),currency:cell("currency").trim()||"CNY",
        kind,group,mode:"new" as const,allocationId:"",decision:kind==="ignore"?"skip" as const:"include" as const,reviewed:false,warnings}];
    });
  });
}
const counted=(row:ImportRow)=>row.kind==="income"||row.kind==="expense"||row.kind==="refund";
const signedAmount=(row:ImportRow)=>row.kind==="refund"?-row.amount:row.amount;
function sameReference(a:ImportRow,b:ImportRow){return Boolean(a.reference&&a.reference===b.reference&&a.accountId===b.accountId&&a.date===b.date&&a.kind===b.kind&&a.amount===b.amount);}
function sameSource(a:ImportRow,b:ImportRow){return a.fileHash===b.fileHash&&a.sheetName===b.sheetName&&a.sourceRow===b.sourceRow;}
export function inspectImportRows(rows:ImportRow[],history:ImportBatch[],entries:DatedEntry[],months:LedgerMonth[]) {
  const imported=history.flatMap(batch=>batch.rows.filter(r=>r.decision==="include"));
  return rows.map((row,index)=>{
    const errors:string[]=[],warnings=[...row.warnings];let duplicate="";
    if(!row.accountId)errors.push("请选择所属账户");
    if(!parseStatementDate(row.date))errors.push("日期无效");
    else if(row.date>reviewToday())errors.push("日期晚于今天");
    if(!Number.isFinite(row.amount)||row.amount<=0||row.amount>1e10||round(row.amount)!==row.amount)errors.push("金额必须为正数且最多两位小数");
    if(!/^(CNY|RMB|人民币|人民币元|元|156)$/i.test(row.currency))errors.push("暂不自动换算外币，请先核对人民币入账金额和币种");
    if(!Object.hasOwn(importKinds,row.kind)||!importGroups.some(g=>g.id===row.group))errors.push("分类无效");
    if(row.kind==="income"&&!['salary','otherIncome'].includes(row.group)||['expense','refund'].includes(row.kind)&&['salary','otherIncome'].includes(row.group))errors.push("收支类型与分类不一致");
    const strong=imported.find(old=>sameSource(row,old)||sameReference(row,old));
    const within=rows.slice(0,index).find(old=>old.decision==="include"&&(sameSource(row,old)||sameReference(row,old)));
    if(strong||within){duplicate=strong?"此来源行或交易单号已导入":"本批次存在相同来源行或交易单号";errors.push(duplicate+"，请跳过");}
    else if(imported.some(old=>old.date===row.date&&old.amount===row.amount&&(old.reference&&old.reference===row.reference||old.accountId===row.accountId&&old.description===row.description)) || rows.some((old,i)=>i!==index&&old.decision==="include"&&old.date===row.date&&old.amount===row.amount&&(old.reference&&old.reference===row.reference||old.description===row.description)))duplicate="同日同金额/交易单号相似，可能是跨账户重复";
    else if(counted(row)&&entries.some(e=>e.date===row.date&&e.flow===(row.kind==="income"?"income":"expense")&&e.amount===signedAmount(row)))duplicate="已有同日同金额账本明细，请核对是否重复";
    if(counted(row)&&row.mode==="new"&&months.some(m=>m.budgets.some(b=>b.actual!==0&&(b.group===row.group)&&(!b.reviewPeriod||b.reviewPeriod.start<=row.date&&b.reviewPeriod.end>=row.date))))warnings.push("已有同类汇总；若该笔已记过账，请选补录已有金额。");
    const calendarMonth=months.find(m=>m.id===row.date.slice(0,7));
    if(row.kind==="income"&&row.mode==="new"&&calendarMonth&&undatedAmount(calendarMonth,entries,"income",row.group)!==0)warnings.push("该月已有未标日期的同类收入；若为同一笔，请选补录已有金额。");
    if(counted(row)&&row.mode==="allocate"&&!row.allocationId)errors.push("请选择需要补日期的原账本分类");
    return {id:row.id,duplicate,errors,warnings};
  });
}
export function parseImportState(value:unknown):ImportState {
  if(value===undefined)return emptyImportState();
  const state=structuredClone(value) as ImportState;
  if(!state||state.version!==1||!Array.isArray(state.sheets)||!Array.isArray(state.rows)||!Array.isArray(state.batches))throw new Error("流水导入档案格式无效，未恢复。");
  if(state.sheets.reduce((s,sheet)=>s+(sheet.rows?.length??0),0)>5000||state.rows.length>5000)throw new Error("每批最多 5000 行，请分批核对。");
  const sheetIds=new Set<string>(),rowIds=new Set<string>();
  for(const sheet of state.sheets){
    if(!sheet||typeof sheet.id!=="string"||sheetIds.has(sheet.id)||!Array.isArray(sheet.rows)||sheet.rows.some(row=>!Array.isArray(row)||row.some(cell=>typeof cell!=="string"))||!Number.isInteger(sheet.headerRow)||sheet.headerRow<0||sheet.headerRow>=sheet.rows.length||!sheet.mapping||Object.values(sheet.mapping).some(v=>!Number.isInteger(v)||v< -1||v>79))throw new Error("工作表格式无效或已重复加载，请移除重复文件。");
    sheetIds.add(sheet.id);
  }
  for(const row of state.rows){if(!row||rowIds.has(row.id))throw new Error("待核对流水编号重复，请重新生成清单。");rowIds.add(row.id);}
  const ids=new Set<string>();
  for(const batch of state.batches){
    if(!batch||typeof batch.id!=="string"||ids.has(batch.id)||!Array.isArray(batch.rows)||!Array.isArray(batch.entryIds)||!batch.before||!Array.isArray(batch.before.monthlyRecords)||!Array.isArray(batch.before.datedEntries)||!Array.isArray(batch.before.financeReviews))throw new Error("流水导入历史不完整，未恢复。");
    ids.add(batch.id);
  }
  for(const row of [...state.rows,...state.batches.flatMap(b=>b.rows)])if(!row||typeof row.id!=="string"||typeof row.date!=="string"||typeof row.accountId!=="string"||typeof row.currency!=="string"||typeof row.reference!=="string"||typeof row.description!=="string"||!Array.isArray(row.raw)||row.raw.some(s=>typeof s!=="string")||!Array.isArray(row.warnings)||!Object.hasOwn(importKinds,row.kind)||!["include","skip"].includes(row.decision)||!["new","allocate"].includes(row.mode))throw new Error("流水原始行格式无效，未恢复。");
  return state;
}

type ImportDashboard=DashboardState & {statementImports?:ImportState};
export function importedWeekFlows(records:FinanceReview[],updates:ReviewUpdate[],projects:PaymentSource[]=[]) {
  const imported=new Set(updates.filter(u=>u.importBatchId).map(u=>u.reviewId));
  return accountingWeeks(records,updates).filter(week=>imported.has(`week:${week.start}`)&&week.income!==null&&reviewCategories.filter(c=>c.flow==="expense").every(c=>week.amounts[c.id]!==null)).map(week=>{
    const ordinary=sum(reviewCategories.filter(c=>c.flow==="expense").map(c=>week.amounts[c.id]??0));
    const spending=sum([ordinary,projectPayments(projects,week.start,week.end).total]);
    return {start:week.start,end:week.end,income:week.income??0,spending,surplus:sum([week.income??0,-spending]),complete:Boolean(records.find(r=>r.type==="week"&&r.start===week.start&&r.end===week.end))};
  });
}
// Only finance fields are snapshotted here. Import journals and review history must never recurse.
function reviewSnapshot(state:ImportDashboard) {
  const snapshot={...state};delete snapshot.reviewUpdates;delete snapshot.statementImports;
  return structuredClone(snapshot);
}
export function commitStatementImport<T extends ImportDashboard>(state:T,now=new Date().toISOString()):T {
  const intake=parseImportState(state.statementImports),rows=intake.rows.filter(r=>r.decision==="include");
  if(!rows.length)throw new Error("没有待入账的流水。");
  const checks=inspectImportRows(intake.rows,intake.batches,state.datedEntries??[],state.monthlyRecords);
  for(const row of rows){
    const issue=checks.find(check=>check.id===row.id)!;
    if(issue.errors.length)throw new Error(`第 ${row.sourceRow} 行：${issue.errors.join("；")}`);
    if(!row.reviewed)throw new Error("请逐笔核对或核对本页后再确认。");
    if(!state.accounts.some(a=>a.id===row.accountId))throw new Error("流水对应账户已不存在，请重新选择。");
    if(counted(row)&&state.fundBuckets.some(p=>!p.includedInLedger&&p.actualDate===row.date&&p.current===row.amount))throw new Error(`“${row.description}”与已计入的大花费项目同日同金额，请跳过重复流水，或先核对该项目的已计入账本状态。`);
  }
  let months=structuredClone(state.monthlyRecords),entries=structuredClone(state.datedEntries??[]);
  const beforeWeeks=accountingWeeks(state.financeReviews??[],state.reviewUpdates??[]);
  const changes=new Map<string,{end:string;income:number;groups:Partial<Record<ImportRow["group"],number>>}>();
  const entryIds:string[]=[];
  const batchId=`statement-${now}-${intake.batches.length}`;
  for(const [index,row] of rows.entries()){
    if(!counted(row))continue;
    const week=reviewPeriod("week",row.date),oldWeek=beforeWeeks.find(w=>w.start===week.start);
    const change=changes.get(week.start)??{end:oldWeek?.end??row.date,income:0,groups:{}};
    change.end=change.end>row.date?change.end:row.date;changes.set(week.start,change);
    const calendar=row.date.slice(0,7);
    if(!months.some(m=>m.id===calendar)){
      const template=months.at(-1);if(!template)throw new Error("请先创建一个账本月份。");
      months.push({...template,id:calendar,label:calendar,salary:0,otherIncome:0,stockIncome:0,budgets:template.budgets.filter(b=>!b.reviewPeriod).map(b=>({...b,actual:0,note:""}))} as typeof template);
    }
    const flow=row.kind==="income"?"income":"expense",value=signedAmount(row);
    let categoryId=row.kind==="income"?row.group:`statement-${row.group}`;
    const month=months.find(m=>m.id===calendar)!;
    if(flow==="expense"&&!month.budgets.some(b=>b.id===categoryId))month.budgets.push({id:categoryId,name:importGroups.find(g=>g.id===row.group)!.name,group:row.group as import("./spending-detail-model").SpendingGroup,plan:0,actual:0,required:false,fixed:false});
    let managed=false;
    if(row.mode==="allocate"){
      const [monthId,sourceId]=row.allocationId.split("|");
      const source=months.find(m=>m.id===monthId),budget=source?.budgets.find(b=>b.id===sourceId);
      if(!source || flow==="income"&&(sourceId!==row.group||monthId!==calendar)||flow==="expense"&&budget?.group!==row.group)throw new Error("补录分类与流水日期或类别不符。");
      if(budget?.reviewPeriod){
        if(budget.reviewPeriod.start>row.date||budget.reviewPeriod.end<row.date)throw new Error("补录流水不在所选周复盘的时间段内。");
        managed=true;
      }else if(monthId!==calendar)throw new Error("普通月汇总只能补录该自然月的真实日期；跨月请先核对原账本。");
      const remaining=managed?budget!.actual:undatedAmount(source,entries,flow,sourceId);
      if(Math.sign(remaining)!==Math.sign(value)||Math.abs(round(value))>Math.abs(round(remaining)))throw new Error("补录金额超过原分类剩余未标日期金额，本次未入账。");
      if(managed){budget!.actual=round(budget!.actual-value);}
      else categoryId=sourceId;
    }
    const entry:DatedEntry={id:`${batchId}:${index}`,date:row.date,flow,categoryId,amount:value,note:row.description};
    const next=changeDatedEntry(months,entries,entry,undefined,row.mode==="allocate"&&!managed?"allocate":"new");
    months=next.records;entries=next.entries;entryIds.push(entry.id);
    // A backfilled amount already belongs to a saved weekly total; it is not new spending.
    if(row.mode==="new"||!oldWeek&&!managed){
      if(flow==="income")change.income=sum([change.income,value]);
      else change.groups[row.group]=sum([change.groups[row.group]??0,value]);
    }
  }
  let reviews=structuredClone(state.financeReviews??[]);
  const updates:ReviewUpdate[]=[];
  for(const [start,change] of changes){
    const old=beforeWeeks.find(w=>w.start===start);
    const originalRows=datedReviewSource(state.monthlyRecords,state.datedEntries??[],start,change.end).rows;
    const currentRows=datedReviewSource(months,entries,start,change.end).rows;
    const draft:ReviewDraft=old?structuredClone(old):newReviewDraft("week",change.end);
    draft.end=change.end;
    draft.income=sum([old?.income??sum(originalRows.filter(r=>r.flow==="income").map(r=>r.amount)),change.income]);
    for(const {id,flow} of reviewCategories)if(flow==="expense")draft.amounts[id]=sum([old?.amounts[id]??sum([...originalRows.filter(r=>r.group===id).map(r=>r.amount),...state.monthlyRecords.flatMap(m=>m.budgets).filter(b=>b.reviewPeriod?.start===start&&b.group===id).map(b=>b.actual)]),change.groups[id]??0]);
    const incomeRows=currentRows.filter(r=>r.flow==="income");
    if(old){
      for(const group of new Set(rows.filter(row=>counted(row)&&row.mode==="allocate"&&row.date>=start&&row.date<=change.end).map(row=>row.kind==="income"?"income":row.group))){
        const dated=sum(currentRows.filter(r=>r.group===group).map(r=>r.amount));
        const reported=group==="income"?draft.income:draft.amounts[group as keyof ReviewDraft["amounts"]];
        if(reported!==null&&(Math.abs(dated)>Math.abs(reported)||dated!==0&&Math.sign(dated)!==Math.sign(reported)))throw new Error("补录日期后的明细与已保存周汇总不一致，请先核对该周原有金额；本批未入账。");
      }
    }
    draft.incomeLedger=sum(incomeRows.map(r=>r.amount))===draft.income?incomeRows:undefined;
    const completeLedger=Boolean(draft.incomeLedger)&&reviewCategories.filter(c=>c.flow==="expense").every(c=>sum(currentRows.filter(r=>r.group===c.id).map(r=>r.amount))===draft.amounts[c.id]);
    draft.ledger=completeLedger?currentRows:undefined;
    // Preserve the previous split and add new actual payments to their actual accounting period.
    if(expenseMonth(start)!==expenseMonth(change.end)){
      draft.expenseMonthSplit={...draft.expenseMonthSplit};
      for(const {id,flow} of reviewCategories)if(flow==="expense"){
        const beforeSplit=old?.expenseMonthSplit?.[id];
        const added=sum(rows.filter(r=>counted(r)&&r.group===id&&r.date>=start&&r.date<=change.end&&expenseMonth(r.date)===expenseMonth(start)&&(r.mode==="new"||!old)).map(signedAmount));
        if(beforeSplit!==undefined)draft.expenseMonthSplit[id]=sum([beforeSplit,added]);
        else if(!old || sum(currentRows.filter(r=>r.group===id).map(r=>r.amount))===draft.amounts[id])draft.expenseMonthSplit[id]=sum(currentRows.filter(r=>r.group===id&&expenseMonth(r.date)===expenseMonth(start)).map(r=>r.amount));
      }
    }
    reviews=reviews.map(record=>record.type==="week"&&record.start===start&&record.end===change.end?{...record,income:draft.income!,amounts:{...record.amounts,...Object.fromEntries(reviewCategories.filter(c=>c.flow==="expense").map(c=>[c.id,draft.amounts[c.id]]))},ledger:draft.ledger,incomeLedger:draft.incomeLedger,expenseMonthSplit:draft.expenseMonthSplit,savedAt:now}:record);
    const snapshot=reviewSnapshot({...state,monthlyRecords:months,datedEntries:entries,financeReviews:reviews});
    for(const module of ["income","spending"] as const){
      const moduleDraft=module==="income"?{income:draft.income,incomeLedger:draft.incomeLedger}:{amounts:draft.amounts,notes:Object.fromEntries(reviewCategories.map(c=>[c.id,draft.notes[c.id]??""])),expenseMonthSplit:draft.expenseMonthSplit};
      updates.push({id:`${batchId}:${start}:${module}`,reviewId:`week:${start}`,asOf:change.end,savedAt:now,published:true,importBatchId:batchId,module,moduleDraft,before:reviewSnapshot(state),after:snapshot});
    }
  }
  const batch:ImportBatch={id:batchId,savedAt:now,rows:structuredClone(intake.rows),entryIds,weeks:[...changes.keys()],periods:[...new Set(rows.filter(counted).map(r=>expenseMonth(r.date)))].sort(),
    sources:intake.sheets.map(({rows,...sheet})=>({...sheet,header:rows[sheet.headerRow]??[]})),
    before:structuredClone({monthlyRecords:state.monthlyRecords,datedEntries:state.datedEntries??[],financeReviews:state.financeReviews??[]})};
  return {...state,monthlyRecords:months.sort((a,b)=>a.id.localeCompare(b.id)),datedEntries:entries,financeReviews:reviews,
    reviewUpdates:[...(state.reviewUpdates??[]),...updates],statementImports:{version:1,sheets:[],rows:[],batches:[...intake.batches,batch]}};
}
