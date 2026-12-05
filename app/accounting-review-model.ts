import {newReviewDraft, parseFinanceReview, reviewCategories, type FinanceReview, type ReviewDraft, type ReviewCategory} from "./finance-review-model";
import {mergeReviewModule, revisionModules, revisionSpending} from "./review-module-sync";
import type {ReviewUpdate} from "./review-dashboard-sync";
import {expenseMonth, expensePeriod, shiftExpenseMonth} from "./expense-period";
import {projectPayments, type PaymentSource} from "./project-payments";
import {datedReviewSource, type DatedEntry, type LedgerMonth} from "./dated-ledger-model";
import {monthlyModuleSnapshots} from "./monthly-module-model";

const sum=(values:number[])=>values.reduce((s,n)=>s+Math.round(n*100),0)/100;
export type SavedWeek=ReviewDraft & {savedAt:string};

export function accountingWeeks(records:FinanceReview[],updates:ReviewUpdate[]=[]):SavedWeek[] {
  updates=[...updates].sort((a,b)=>a.savedAt.localeCompare(b.savedAt));
  const weeks=new Map<string,SavedWeek>();
  for(const record of [...records].filter(r=>r.type==="week").sort((a,b)=>a.savedAt.localeCompare(b.savedAt))) {
    const restored=revisionModules(record,updates).draft;
    const spending=revisionSpending(record,updates,"").initial;
    weeks.set(record.start,{...restored,...spending,savedAt:record.savedAt});
  }
  for(const update of updates.filter(u=>u.published&&u.module&&u.moduleDraft&&u.reviewId.startsWith("week:"))) {
    const start=update.reviewId.slice(5),old=weeks.get(start);
    // Complete records were reconciled above, including report-only revisions.
    if(records.some(r=>r.type==="week"&&r.start===start&&r.end===update.asOf))continue;
    if(old && update.asOf<old.end)continue;
    const draft=old?.end===update.asOf ? old : {...newReviewDraft("week",update.asOf),savedAt:update.savedAt};
    weeks.set(start,{...mergeReviewModule({...draft,end:update.asOf},update.moduleDraft!),savedAt:update.savedAt});
  }
  return [...weeks.values()].map(week=>{
    const evidence=(flow:"income"|"expense")=>{
      const scope=flow==="income"?"income":"spending";
      const latest=updates.filter(u=>u.published&&u.reviewId===`week:${week.start}`&&u.asOf===week.end&&(!u.module||u.module===scope)&&(!u.revisedModule||u.revisedModule===scope)).at(-1);
      const source=latest?.after;
      const existing=flow==="income"?week.incomeLedger??week.ledger:week.ledger;
      if(!source?.monthlyRecords||!source.datedEntries)return (existing??[]).filter(r=>r.flow===flow);
      return datedReviewSource(source.monthlyRecords as LedgerMonth[],source.datedEntries as DatedEntry[],week.start,week.end).rows.filter(r=>r.flow===flow);
    };
    const incomeLedger=evidence("income");
    return {...week,ledger:[...incomeLedger,...evidence("expense")],incomeLedger};
  }).sort((a,b)=>a.start.localeCompare(b.start));
}

export function weeklyPeriodAmount(week:ReviewDraft, category:ReviewCategory|"income", start:string,end:string):number|null {
  const total=category==="income"?week.income:week.amounts[category];
  if(total==null)return null;
  if(week.start>=start&&week.end<=end)return total;
  const isTransfer=category==="investment"||category==="emergency";
  // Undated net transfers are declared at the weekly cutoff, never spread across days.
  if(isTransfer)return week.end>=start&&week.end<=end?total:0;
  const rows=(category==="income"?(week.incomeLedger??week.ledger??[]):week.ledger??[]).filter(r=>category==="income"?r.flow==="income":r.flow==="expense"&&r.group===category);
  if(sum(rows.map(r=>r.amount))===total) return sum(rows.filter(r=>r.date>=start&&r.date<=end).map(r=>r.amount));
  if(category!=="income" && ((week.start<start&&start.endsWith("-10")&&week.end<=end)||(week.end>end&&end.endsWith("-09")&&week.start>=start))) {
    const first=week.expenseMonthSplit?.[category];
    if(first!==undefined) return expenseMonth(week.start)===start.slice(0,7)?first:sum([total,-first]);
  }
  return total===0?0:null;
}

export function monthlyReviewSummary(records:FinanceReview[],updates:ReviewUpdate[],month:string,today:string,projects:PaymentSource[]=[]) {
  const period=expensePeriod(month),end=today<period.end?today:period.end;
  const weeks=accountingWeeks(records,updates).filter(r=>r.start<=end&&r.end>=period.start);
  const missing:string[]=[];
  const total=(category:ReviewCategory|"income")=>{
    const values=weeks.map(week=>weeklyPeriodAmount(week,category,period.start,end));
    if(!weeks.length||values.some(n=>n===null)){missing.push(category==="income"?"收入":reviewCategories.find(r=>r.id===category)!.name);return null;}
    return sum(values as number[]);
  };
  const income=total("income"),amounts=Object.fromEntries(reviewCategories.map(c=>[c.id,total(c.id)])) as Record<ReviewCategory,number|null>;
  const expenseValues=reviewCategories.filter(c=>c.flow==="expense").map(c=>amounts[c.id]);
  const ordinary=expenseValues.some(n=>n===null)?null:sum(expenseValues as number[]);
  const paid=projectPayments(projects,period.start,end).total;
  const spending=ordinary===null?null:sum([ordinary,paid]);
  const surplus=income===null||spending===null?null:sum([income,-spending]);
  let coveredDays=0,days=0;const gaps:string[]=[];
  for(let date=period.start;date<=end;date=new Date(Date.parse(date)+86400000).toISOString().slice(0,10)) {
    days++;if(weeks.some(w=>w.start<=date&&w.end>=date))coveredDays++;else gaps.push(date);
  }
  const closing=[...weeks].filter(w=>w.end<=end).at(-1);
  const modules=monthlyModuleSnapshots(records,updates,period.start,end);
  const complete=days>0&&coveredDays===days&&!missing.length;
  let report:FinanceReview|undefined;
  if(complete&&closing&&Object.values(closing.balances).every(n=>n!==null)) {
    const prior=expensePeriod(shiftExpenseMonth(month,-1));
    report=parseFinanceReview({...newReviewDraft("month",end,10),income,amounts,balances:closing.balances,
      accounts:closing.accounts,investments:closing.investments,goals:closing.goals,
      summary:`由 ${weeks.length} 周记录自动汇总；${period.start} 至 ${end}，已覆盖 ${coveredDays}/${days} 天；余额截至 ${closing.end}。`,
      notes:Object.fromEntries(reviewCategories.map(c=>[c.id,weeks.filter(w=>w.notes[c.id]).map(w=>`${w.start}：${w.notes[c.id]}`).join("；")])),
      monthlyProjectPaid:paid,monthlyModules:modules,
      monthlyModuleBaseline:{...prior,modules:monthlyModuleSnapshots(records,updates,prior.start,prior.end)}});
  }
  return {month,start:period.start,end,limit:period.end,weeks,income,amounts,ordinary,projectPaid:paid,spending,surplus,coveredDays,days,gaps,missing,complete,report,closing,modules};
}
