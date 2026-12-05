import type {AnnualBudgetPlan} from "./annual-budget-model";
import type {FinanceReview} from "./finance-review-model";
import type {ReviewUpdate} from "./review-dashboard-sync";
import {accountingWeeks,weeklyPeriodAmount} from "./accounting-review-model";
import {expensePeriod} from "./expense-period";
import {getSpendingGroup, type SpendingBudget} from "./spending-detail-model";

export function budgetCompletion(plan: AnnualBudgetPlan, budgets: SpendingBudget[], month: string,
  records: FinanceReview[] = [], updates: ReviewUpdate[] = []) {
  const range=expensePeriod(month);
  const periods = accountingWeeks(records, updates).filter(row => row.start<=range.end&&row.end>=range.start);
  return Object.fromEntries(plan.rows.map(row => {
    const kind=row.kind;
    const amounts = row.kind === "consumption"
      ? budgets.filter(item => getSpendingGroup(item) === row.id).map(item => item.actual)
      : periods.map(period => weeklyPeriodAmount(period,kind==="investment"?"investment":"emergency",range.start,range.end));
    const actual = amounts.reduce<number>((total, value) => total + Math.round((value??0) * 100), 0) / 100;
    return [row.id, {actual, completed: actual > 0,uncertain:amounts.some(value=>value===null)}];
  }));
}
