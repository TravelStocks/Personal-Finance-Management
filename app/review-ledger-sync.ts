import type {FinanceReview, ReviewDraft} from "./finance-review-model";
import type {DatedEntry, LedgerMonth} from "./dated-ledger-model";
import type {SpendingGroup} from "./spending-detail-model";
import {expenseMonth} from "./expense-period";

const groups = {rent:"房租",parents:"家用",learning:"学习支出",travel:"旅游基金",partner:"伴侣基金",small:"小额支付",daily:"日常使用"};
const cents = (n:number)=>Math.round(n*100);
export function reviewExpenseMonths(review:Pick<ReviewDraft,"start"|"end"|"amounts"|"expenseMonthSplit">,entries:Array<{group:string;date:string;amount:number}>) {
  return Object.entries(groups).map(([id,name])=>{
    const group=id as SpendingGroup;
    const dated=entries.filter(row=>row.group===group && row.date>=review.start && row.date<=review.end);
    const firstDated=dated.filter(row=>expenseMonth(row.date)===expenseMonth(review.start)).reduce((s,r)=>s+cents(r.amount),0)/100;
    const lastDated=dated.filter(row=>expenseMonth(row.date)!==expenseMonth(review.start)).reduce((s,r)=>s+cents(r.amount),0)/100;
    const amount=review.amounts[group];
    const first=review.expenseMonthSplit?.[group] ?? (amount!==null && cents(amount)===cents(firstDated)+cents(lastDated) ? firstDated : undefined);
    const last=amount!==null && first!==undefined ? (cents(amount)-cents(first))/100 : undefined;
    return {group,name,first,last,firstDated,lastDated};
  });
}
// Undated weekly amounts stay period summaries, never synthetic daily transactions.
export function syncWeeklyReview<T extends LedgerMonth>(months:T[],entries:DatedEntry[],review:FinanceReview):T[] {
  if(review.type!=="week") throw new Error("仅周复盘可回写账本，月度和季度报告不重复入账。");
  const selected = entries.filter(row=>row.date>=review.start&&row.date<=review.end);
  const income = selected.filter(row=>row.flow==="income").reduce((sum,row)=>sum+cents(row.amount),0);
  if(income!==cents(review.income)) throw new Error("收入合计与到账明细不一致，请先在复盘中补齐工资和其他收入的日期。");
  const expenses=selected.filter(row=>row.flow==="expense").map(entry=>{
    const budget=months.find(month=>month.id===entry.date.slice(0,7))?.budgets.find(row=>row.id===entry.categoryId);
    if(!budget?.group || !(budget.group in groups)) throw new Error("本周日期支出有待归类项目，请先确认所属大类。");
    return {...entry,group:budget.group as SpendingGroup};
  });
  const firstMonth=expenseMonth(review.start),lastMonth=expenseMonth(review.end),crossMonth=firstMonth!==lastMonth;
  const split=reviewExpenseMonths(review,expenses);
  if(crossMonth && split.some(row=>row.first===undefined)) throw new Error(`本周跨10日账期，请在“跨账期支出归属”填写 ${split.filter(row=>row.first===undefined).map(row=>row.name).join("、")} 在10日之前的金额；没有填 0。其余金额计入新账期，无需逐笔补日期。`);
  // Dated entries remain evidence at their real dates. Offset their original calendar-month
  // totals once, then post the confirmed weekly amount into the 10th-based expense period.
  const monthIds=[...new Set([firstMonth,lastMonth,...expenses.map(row=>row.date.slice(0,7))])];
  const allocations=monthIds.flatMap(month=>split.map(row=>{
    const target=crossMonth ? month===firstMonth?row.first!:month===lastMonth?row.last!:0 : month===lastMonth?review.amounts[row.group]:0;
    const booked=expenses.filter(entry=>entry.group===row.group && entry.date.startsWith(month+"-")).reduce((s,entry)=>s+cents(entry.amount),0);
    return {group:row.group,name:row.name,month,amount:(cents(target)-booked)/100};
  }));
  for(const row of allocations.filter(row=>row.amount!==0)) if(!months.some(month=>month.id===row.month)) throw new Error(`请先在账本中添加 ${row.month} 月份；本次输入未清空。`);
  if(!months.some(month=>month.id===lastMonth)) throw new Error(`请先在账本中添加支出账期 ${lastMonth}。`);
  const overlapping=months.flatMap(month=>month.budgets).some(row=>row.reviewPeriod&&row.reviewPeriod.id!==review.id&&row.reviewPeriod.start<=review.end&&row.reviewPeriod.end>=review.start);
  if(overlapping) throw new Error("已有重叠期间的复盘汇总，请先核对，避免重复计账。");
  return months.map(month=>({...month,budgets:[...month.budgets.filter(row=>row.reviewPeriod?.id!==review.id),
    ...allocations.filter(row=>row.month===month.id && row.amount!==0).map(row=>({
      id:`review-${review.id}-${row.group}`,name:`${row.name} · 周复盘汇总`,group:row.group,plan:0,actual:row.amount,required:false,fixed:false,
      note:review.notes[row.group] || "与本周已标日期支出核对后的差额",reviewPeriod:{id:review.id,start:review.start,end:review.end}
    }))]}));
}
