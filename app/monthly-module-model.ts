import {reviewHoldingCny, reviewMoney, type FinanceReview, type MonthlyModuleData, type MonthlyModuleSnapshots, type ReviewDraft} from "./finance-review-model";
import {revisionModules} from "./review-module-sync";
import type {ReviewUpdate} from "./review-dashboard-sync";
import {projectPayments} from "./project-payments";

export const monthlyModuleLabels={accounts:"账户余额",investments:"投资持仓",projects:"大花费项目",bills:"账单订阅"} as const;
type Scope=keyof MonthlyModuleData;
const scopes=Object.keys(monthlyModuleLabels) as Scope[];
const sum=(values:number[])=>values.reduce((s,n)=>s+Math.round(n*100),0)/100;
type Observation={asOf:string;savedAt:string;data:MonthlyModuleData[Scope];note:string};

export function monthlyModuleHistory(records:FinanceReview[],updates:ReviewUpdate[]) {
  const history:Record<Scope,Observation[]>={accounts:[],investments:[],projects:[],bills:[]};
  const ordered=[...updates].sort((a,b)=>a.savedAt.localeCompare(b.savedAt));
  const versions=new Map<string,FinanceReview>();
  const remember=(record:FinanceReview)=>{
    if(record.type!=="week")return;
    const key=`${record.id}:${record.end}`,old=versions.get(key);
    if(!old||record.savedAt>=old.savedAt)versions.set(key,record);
  };
  // Retain earlier cutoffs of the same week, including snapshots before a 10th boundary.
  for(const update of ordered) {
    if(update.module||!update.reviewId.startsWith("week:"))continue;
    const record=(update.after.financeReviews as FinanceReview[]|undefined)?.find(r=>r.id===update.reviewId&&r.end===update.asOf);
    if(record)remember({...record,savedAt:update.savedAt});
  }
  records.forEach(remember);
  const data=(draft:ReviewDraft,scope:Scope)=>scope==="accounts"?draft.accounts:scope==="investments"?draft.investments:draft.focus?.checks[scope]?draft.focus[scope]:undefined;
  for(const record of versions.values()) {
    const restored=revisionModules(record,ordered).draft;
    for(const scope of scopes) {
      const value=data(restored,scope);
      if(value===undefined)continue;
      history[scope].push({asOf:record.end,savedAt:record.savedAt,data:structuredClone(value) as MonthlyModuleData[Scope],note:scope==="projects"||scope==="bills"?restored.focus?.notes[scope]??"":""});
    }
  }
  for(const update of ordered) {
    if(!update.published||!update.module||!scopes.includes(update.module as Scope)||!update.moduleDraft||!update.reviewId.startsWith("week:"))continue;
    const scope=update.module as Scope,patch=update.moduleDraft;
    const value=scope==="accounts"?patch.accounts:scope==="investments"?patch.investments:patch.focus?.[scope];
    if(value===undefined)continue;
    history[scope].push({asOf:update.asOf,savedAt:update.savedAt,data:structuredClone(value) as MonthlyModuleData[Scope],note:scope==="projects"||scope==="bills"?patch.focus?.notes?.[scope]??"":""});
  }
  for(const scope of scopes) {
    const latest=new Map<string,Observation>();
    for(const item of history[scope].sort((a,b)=>a.asOf.localeCompare(b.asOf)||a.savedAt.localeCompare(b.savedAt)))latest.set(item.asOf,item);
    history[scope]=[...latest.values()];
  }
  return history;
}

export function monthlyModuleSnapshots(records:FinanceReview[],updates:ReviewUpdate[],start:string,end:string):MonthlyModuleSnapshots {
  const history=monthlyModuleHistory(records,updates);
  return Object.fromEntries(scopes.flatMap(scope=>{
    const items=history[scope].filter(item=>item.asOf>=start&&item.asOf<=end),last=items.at(-1);
    if(!last)return [];
    const note=items.filter(item=>item.note.trim()).map(item=>`${item.asOf}：${item.note}`).join("\n");
    return [[scope,{...last,note}]];
  }));
}

type Range={start:string;end:string};
type Row={id:string;name:string;value:number;fields:Record<string,string>;note:string};
function paymentStatus(bill:MonthlyModuleData["bills"][number],range:Range,asOf:string) {
  const end=asOf<range.end?asOf:range.end;
  const dates=Object.values(bill.payments??{}).filter(date=>date&&date>=range.start&&date<=end).sort();
  const unknown=Object.entries(bill.payments??{}).some(([month,date])=>!date&&month>=range.start.slice(0,7)&&month<=end.slice(0,7));
  const due=bill.date>=range.start&&bill.date<=end;
  return {paid:dates.length>0,unknown:!dates.length&&unknown,pending:due&&!dates.length&&!unknown,
    text:dates.length?`已缴 · ${dates.join("、")}`:unknown?"已标缴费，实缴日期待补":due?"到期未标缴费":"账期内无缴费记录"};
}
function moduleRows(scope:Scope,snapshots:MonthlyModuleSnapshots,range:Range):Row[] {
  if(scope==="accounts")return (snapshots.accounts?.data??[]).map(row=>({id:row.id,name:row.name,value:row.balance,
    fields:{类型:row.type,用途:row.purpose,计入个人现金:row.included?"是":"否"},note:row.note}));
  if(scope==="investments") {
    const fx=snapshots.investments?.data;
    return (fx?.holdings??[]).map(row=>({id:row.id,name:row.name,value:reviewHoldingCny(row,fx!),
      fields:{市场:row.market,币种:row.currency,原币成本:String(row.cost),原币期末:String(row.value),折算汇率:String(row.currency==="USD"?fx!.fxUsd:row.currency==="HKD"?fx!.fxHkd:1)},note:row.note??""}));
  }
  if(scope==="projects")return (snapshots.projects?.data??[]).map(row=>({id:row.id,name:row.name,value:row.current,
    fields:{目标:reviewMoney(row.target),预算日期:row.dueDate||"未填",实际日期:row.actualDate||"未填",已计入支出账本:row.includedInLedger?"是":"否"},note:""}));
  return (snapshots.bills?.data??[]).map(row=>({id:row.id,name:row.name,value:row.amount,
    fields:{类型:row.kind,提醒日期:row.date||"未填",本账期缴费:paymentStatus(row,range,snapshots.bills!.asOf).text},note:""}));
}
function metrics(scope:Scope,snapshots:MonthlyModuleSnapshots,range:Range) {
  if(scope==="accounts")return [{label:"个人现金合计",value:snapshots.accounts?sum(snapshots.accounts.data.filter(r=>r.included).map(r=>r.balance)):null,unit:"money"}];
  if(scope==="investments")return [{label:"持仓折人民币合计",value:snapshots.investments?sum(moduleRows(scope,snapshots,range).map(r=>r.value)):null,unit:"money"}];
  if(scope==="projects")return [
    {label:"项目目标合计",value:snapshots.projects?sum(snapshots.projects.data.map(r=>r.target)):null,unit:"money"},
    {label:"登记实际合计",value:snapshots.projects?sum(snapshots.projects.data.map(r=>r.current)):null,unit:"money"},
    {label:"账期实付补计",value:snapshots.projects?projectPayments(snapshots.projects.data,range.start,snapshots.projects.asOf).total:null,unit:"money"}];
  const bills=snapshots.bills?.data.map(b=>paymentStatus(b,range,snapshots.bills!.asOf));
  return [{label:"登记金额合计",value:snapshots.bills?sum(snapshots.bills.data.map(r=>r.amount)):null,unit:"money"},
    {label:"账期已缴项目",value:bills?bills.filter(b=>b.paid).length:null,unit:"count"},
    {label:"到期未标缴费",value:bills?bills.filter(b=>b.pending).length:null,unit:"count"},
    {label:"缴费日期待补",value:bills?bills.filter(b=>b.unknown).length:null,unit:"count"}];
}

export function compareMonthlyModules(current:MonthlyModuleSnapshots,previous:MonthlyModuleSnapshots,currentRange:Range,previousRange:Range) {
  return scopes.map(scope=>{
    const now=current[scope],prior=previous[scope],currentRows=moduleRows(scope,current,currentRange),previousRows=moduleRows(scope,previous,previousRange);
    const rows=[...new Set([...currentRows.map(r=>r.id),...previousRows.map(r=>r.id)])].map(id=>{
      const a=currentRows.find(r=>r.id===id),b=previousRows.find(r=>r.id===id);
      const changes=a&&b?Object.entries(a.fields).filter(([key,value])=>b.fields[key]!==value).map(([key,value])=>`${key}：${b.fields[key]} → ${value}`):a?Object.entries(a.fields).map(([key,value])=>`${key}：${value}`):[];
      if(a&&b&&a.name!==b.name)changes.unshift(`名称：${b.name} → ${a.name}`);
      const changed=Boolean(a&&b&&(a.value!==b.value||changes.length||a.note!==b.note));
      const status=!now?"本期未记录":!prior?"无上期记录":!a?"移出清单":!b?"新增登记":changed?"有变化":"无变化";
      return {id,name:a?.name??b!.name,current:a?.value??null,previous:b?.value??null,delta:a&&b?sum([a.value,-b.value]):null,status,changes,note:a?.note??""};
    });
    const priorMetrics=metrics(scope,previous,previousRange);
    return {scope,title:monthlyModuleLabels[scope],current:now,previous:prior,rows,
      metrics:metrics(scope,current,currentRange).map((row,index)=>({...row,previous:priorMetrics[index].value,delta:row.value===null||priorMetrics[index].value===null?null:sum([row.value,-priorMetrics[index].value!])})),
      changed:rows.filter(r=>r.status==="有变化").length,added:rows.filter(r=>r.status==="新增登记").length,removed:rows.filter(r=>r.status==="移出清单").length};
  });
}

export function monthlyModuleReport(current:MonthlyModuleSnapshots,previous:MonthlyModuleSnapshots,currentRange:Range,previousRange:Range) {
  const format=(value:number|null,unit="money")=>value===null?"未记录":unit==="count"?`${value} 项`:reviewMoney(value);
  return compareMonthlyModules(current,previous,currentRange,previousRange).map(section=>[
    `## ${section.title}变化`,
    `本期截至 ${section.current?.asOf??"未记录"}；上期截至 ${section.previous?.asOf??"未记录"}。`,
    ...section.metrics.map(row=>`- ${row.label}：本期 ${format(row.value,row.unit)}；上期 ${format(row.previous,row.unit)}；变化 ${row.delta===null?"无基准":format(row.delta,row.unit)}`),
    ...section.rows.flatMap(row=>[`- ${row.name}（${row.status}）：本期 ${format(row.current)}；上期 ${format(row.previous)}；金额变化 ${row.delta===null?"无基准":format(row.delta)}`,...row.changes.map(text=>`  - ${text}`),...(row.note?[`  - 本期说明：${row.note}`]:[])]),
    ...(section.current?.note?["本账期变化说明：",section.current.note]:[]),
    ...(section.previous?.note?["上账期变化说明：",section.previous.note]:[])
  ].join("\n")).join("\n\n");
}
