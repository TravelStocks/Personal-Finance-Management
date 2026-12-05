// Expense periods run from the 10th through the following month's 9th.
export function expenseMonth(date: string) {
  if(Number(date.slice(8,10))>=10) return date.slice(0,7);
  const year=Number(date.slice(0,4)),month=Number(date.slice(5,7));
  return `${month===1?year-1:year}-${String(month===1?12:month-1).padStart(2,"0")}`;
}
