import type {DatedEntry, LedgerMonth} from "./dated-ledger-model";
import {getSpendingGroup, type SpendingBudget} from "./spending-detail-model";
import type {FinanceReview} from "./finance-review-model";
import type {ReviewUpdate} from "./review-dashboard-sync";
import {accountingWeeks,weeklyPeriodAmount} from "./accounting-review-model";
import {expenseMonth,expensePeriod} from "./expense-period";

const cents=(value:number)=>Math.round(value*100);
// Build a read-only accounting view. Original monthly rows, dates and historical exports are untouched.
export function accountingLedger<T extends LedgerMonth>(months:T[],entries:DatedEntry[],records:FinanceReview[]=[],updates:ReviewUpdate[]=[]) {
  const output=new Map(months.map(m=>[m.id,{...m,salary:0,otherIncome:0,budgets:[] as SpendingBudget[]}]));
  const warnings:string[]=[];
  let undatedCount=0;
  const ensure=(id:string)=>{
    if(!output.has(id))output.set(id,{...months[0],id,label:`${id}账期`,salary:0,otherIncome:0,stockIncome:0,budgets:[]} as T);
    return output.get(id)!;
  };
  const add=(month:string,row:SpendingBudget,value:number)=>{
    if(cents(value)!==0)ensure(month).budgets.push({...row,id:`${month}:${ensure(month).budgets.length}:${row.id}`,actual:cents(value)/100});
  };
  const managed=new Map<string,{start:string;end:string;rows:SpendingBudget[]}>();
  for(const month of months) {
    const current=ensure(month.id);
    for(const key of ["salary","otherIncome"] as const){
      current[key]=(cents(month[key])-entries.filter(r=>r.flow==="income"&&r.categoryId===key&&r.date.startsWith(month.id+"-")).reduce((s,r)=>s+cents(r.amount),0))/100;
      if(current[key]!==0)undatedCount++;
    }
    for(const row of month.budgets) {
      if(row.reviewPeriod) {
        const p=row.reviewPeriod,week=managed.get(p.id)??{start:p.start,end:p.end,rows:[]};week.rows.push(row);managed.set(p.id,week);continue;
      }
      const dated=entries.filter(r=>r.flow==="expense"&&r.categoryId===row.id&&r.date.startsWith(month.id+"-")).reduce((s,r)=>s+cents(r.amount),0);
      if(cents(row.actual)!==dated)undatedCount++;
      add(month.id,row,(cents(row.actual)-dated)/100);
    }
  }
  const expenseRows=entries.filter(r=>r.flow==="expense").map(entry=>({entry,row:months.find(m=>m.id===entry.date.slice(0,7))?.budgets.find(b=>b.id===entry.categoryId)}));
  for(const entry of entries) {
    const month=expenseMonth(entry.date);
    if(entry.flow==="income") {
      const key=entry.categoryId==="salary"?"salary":"otherIncome";
      ensure(month)[key]=(cents(ensure(month)[key])+cents(entry.amount))/100;
    }
  }
  for(const {entry,row} of expenseRows) if(row)add(expenseMonth(entry.date),row,entry.amount);
  const weeks=accountingWeeks(records,updates);
  for(const [id,managedWeek] of managed) {
    const dated=expenseRows.filter(r=>r.entry.date>=managedWeek.start&&r.entry.date<=managedWeek.end);
    const saved=weeks.find(w=>w.start===managedWeek.start&&w.end===managedWeek.end);
    const first=expenseMonth(managedWeek.start),last=expenseMonth(managedWeek.end);
    for(const group of new Set(managedWeek.rows.map(getSpendingGroup))) {
      const rows=managedWeek.rows.filter(r=>getSpendingGroup(r)===group),template=rows[0];
      const matching=dated.filter(r=>r.row&&getSpendingGroup(r.row)===group);
      const total=(rows.reduce((s,r)=>s+cents(r.actual),0)+matching.reduce((s,r)=>s+cents(r.entry.amount),0))/100;
      for(const month of new Set([first,last])) {
        const range=expensePeriod(month);
        const assigned=matching.filter(r=>expenseMonth(r.entry.date)===month).reduce((s,r)=>s+cents(r.entry.amount),0);
        const fullyDated=cents(total)===matching.reduce((s,r)=>s+cents(r.entry.amount),0);
        const amount=first===last?total:fullyDated?assigned/100:saved&&group!=="unassigned"?weeklyPeriodAmount({...saved,amounts:{...saved.amounts,[group]:total}},group,range.start,range.end):total===0?0:null;
        if(amount===null){warnings.push(`${id} ${template.name} 缺少10日前后的归属`);continue;}
        add(month,template,(cents(amount)-assigned)/100);
      }
    }
  }
  return {months:[...output.values()].sort((a,b)=>a.id.localeCompare(b.id)),warnings:[...new Set(warnings)],undatedCount};
}
