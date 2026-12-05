"use client";

import {useState} from "react";
import {monthlyReviewSummary} from "./accounting-review-model";
import {expenseMonth,shiftExpenseMonth} from "./expense-period";
import {reviewCategories,reviewMoney,type FinanceReview} from "./finance-review-model";
import type {ReviewUpdate} from "./review-dashboard-sync";
import type {PaymentSource} from "./project-payments";
import MonthlyModuleComparison from "./monthly-module-comparison";

export default function MonthlyReviewPanel({records,updates,today,projects,onSave}:{records:FinanceReview[];updates:ReviewUpdate[];today:string;projects:PaymentSource[];onSave:(record:FinanceReview)=>void}) {
  const [month,setMonth]=useState(()=>expenseMonth(today));
  const current=monthlyReviewSummary(records,updates,month,today,projects);
  const previous=monthlyReviewSummary(records,updates,shiftExpenseMonth(month,-1),today,projects);
  const money=(value:number|null)=>value===null?"待补齐":reviewMoney(value);
  const delta=(a:number|null,b:number|null)=>a===null||b===null||!current.complete||!previous.complete?"暂不比较":`${a-b>0?"+":""}${reviewMoney(Math.round((a-b)*100)/100)}`;
  const metrics=[{name:"实际收入",key:"income"},{name:"账本净消费",key:"ordinary"},{name:"大花费实付",key:"projectPaid"},{name:"实际支出合计",key:"spending"},{name:"实际收支结余",key:"surplus"}] as const;
  return <section aria-label="自动月度复盘" className="monthly-review">
    <div className="review-toolbar"><h3>月度复盘 · 本月与上月</h3><label className="field"><span>账期月份</span><input type="month" aria-label="月度复盘账期" value={month} max={expenseMonth(today)} onChange={e=>{if(/^\d{4}-\d{2}$/.test(e.target.value))setMonth(e.target.value);}}/></label></div>
    <p className="review-caption">{current.start} 至 {current.limit} · 截至 {current.end} · {current.weeks.length} 周记录 · 已覆盖 {current.coveredDays}/{current.days} 天</p>
    {!current.complete&&<p className="review-status" role="status">本期记录待补齐{current.gaps.length?` · 未覆盖 ${current.gaps.length} 天` : ""}{current.missing.length?` · 待确认：${current.missing.join("、")}`:""}</p>}
    {current.gaps.length>0&&<details className="review-method"><summary>未覆盖日期 · {current.gaps.length} 天</summary><p className="review-caption">{current.gaps.join("、")}</p></details>}
    {!previous.complete&&<p className="review-caption">上期 {previous.start} 至 {previous.limit}：已覆盖 {previous.coveredDays}/{previous.days} 天，暂不计算增减结论。</p>}
    {current.days!==previous.days&&<p className="review-caption">两期统计天数不同：本期 {current.days} 天，上期 {previous.days} 天。</p>}
    <div className="table-wrap"><table className="review-table"><thead><tr><th>项目</th><th>{month} 账期</th><th>{previous.month} 账期</th><th>金额变化</th></tr></thead>
      <tbody>{metrics.map(row=><tr key={row.key} className={row.key==="spending"||row.key==="surplus"?"monthly-review-total":undefined}><th>{row.name}</th><td>{money(current[row.key])}</td><td>{money(previous[row.key])}</td><td>{delta(current[row.key],previous[row.key])}</td></tr>)}</tbody>
    </table></div>
    <h3>分类复盘</h3>
    <p className="review-caption">投资和应急净划拨按周复盘截至日归属账期，不计入实际消费。</p>
    <div className="table-wrap"><table className="review-table"><thead><tr><th>分类</th><th>本期实际</th><th>上期实际</th><th>金额变化</th></tr></thead><tbody>{reviewCategories.map(row=><tr key={row.id}><th>{row.name}{row.flow==="transfer"&&<small>净划拨，不计消费</small>}</th><td>{money(current.amounts[row.id])}</td><td>{money(previous.amounts[row.id])}</td><td>{delta(current.amounts[row.id],previous.amounts[row.id])}</td></tr>)}</tbody></table></div>
    <MonthlyModuleComparison current={current.modules} previous={previous.modules} currentRange={current} previousRange={previous}/>
    <h3>本账期周复盘</h3>
    {current.weeks.length?current.weeks.map(week=><details className="review-method" key={week.start}><summary>{week.start} 至 {week.end}</summary><p>{week.overallChange||week.summary||"未填写整体变化说明"}</p>{reviewCategories.filter(c=>week.notes[c.id]).map(c=><p key={c.id}><strong>{c.name}：</strong>{week.notes[c.id]}</p>)}</details>):<p className="muted">本账期尚无已保存的周复盘。</p>}
    {current.closing&&<p className="review-caption">期末余额取最近已保存周记录：{current.closing.end}，不累加各周余额。</p>}
    {current.complete&&!current.report&&<p className="review-status">收支已汇总，期末账户或资产负债余额尚未核对完整。</p>}
    <div className="data-actions"><button type="button" className="primary-button" disabled={!current.report} onClick={()=>current.report&&onSave(current.report)}>保存月度复盘</button></div>
  </section>;
}
