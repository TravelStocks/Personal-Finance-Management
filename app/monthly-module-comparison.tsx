import {Fragment} from "react";
import {compareMonthlyModules} from "./monthly-module-model";
import {reviewMoney,type MonthlyModuleSnapshots} from "./finance-review-model";

type Range={start:string;end:string};
const descriptions={accounts:"计入个人现金的账户合计；余额变化不等于收支结余。",investments:"按各期保存的汇率折人民币；市值变化包含投入、市场与汇率变化，不等于投资收益。",projects:"登记实际是项目清单金额；账期实付补计仅含付款日期落在账期内、且未计入支出账本的项目。",bills:"登记金额不是实际支出；缴费按实缴日期归入10号账期，未填实缴日期不推定已缴月份。"};
const valueLabels={accounts:"账户余额",investments:"持仓市值",projects:"登记实际",bills:"登记金额"};
const format=(value:number|null,unit="money")=>value===null?"未记录":unit==="count"?`${value} 项`:reviewMoney(value);
const delta=(value:number|null,unit="money")=>value===null?"无基准":`${value>0?"+":""}${format(value,unit)}`;

export default function MonthlyModuleComparison({current,previous,currentRange,previousRange}:{current:MonthlyModuleSnapshots;previous:MonthlyModuleSnapshots;currentRange:Range;previousRange:Range}) {
  const sections=compareMonthlyModules(current,previous,currentRange,previousRange);
  return <div className="monthly-review monthly-modules" aria-label="月度模块变化对比">
    {sections.map(section=><section key={section.scope} className={`monthly-module-block monthly-module-${section.scope}`} aria-label={`月度${section.title}对比`}>
      <header><h3>{section.title}变化</h3><span>{!section.current?"本期未记录":!section.previous?"无上期记录":`更新 ${section.changed} · 新增 ${section.added} · 移出 ${section.removed}`}</span></header>
      <div className="monthly-module-dates"><span>本期截至：{section.current?.asOf??"未记录"}</span><span>上期截至：{section.previous?.asOf??"未记录"}</span></div>
      <p className="review-caption">{descriptions[section.scope]}</p>
      {(!section.current||!section.previous)&&<p className="review-caption">缺少该账期的已保存快照，不将空缺视为零，也不以当前模块数据替代历史。</p>}
      <div className="table-wrap"><table className="review-table"><thead><tr><th>汇总</th><th>本期</th><th>上期</th><th>变化</th></tr></thead><tbody>{section.metrics.map(row=><tr key={row.label} className="monthly-review-total"><th scope="row">{row.label}</th><td>{format(row.value,row.unit)}</td><td>{format(row.previous,row.unit)}</td><td>{delta(row.delta,row.unit)}</td></tr>)}</tbody></table></div>
      {section.rows.length>0?<details className="review-method" open><summary>{valueLabels[section.scope]}明细 · {section.rows.length} 项</summary>
        <div className="table-wrap"><table className="review-table"><thead><tr><th>项目</th><th>本期</th><th>上期</th><th>金额变化</th></tr></thead><tbody>{section.rows.map(row=><Fragment key={row.id}>
          <tr><th scope="row">{row.name}<small className={`monthly-module-state ${row.status==="无变化"?"unchanged":""}`}>{row.status}</small></th><td>{row.current===null?(section.current?"未在清单":"未记录"):reviewMoney(row.current)}</td><td>{row.previous===null?(section.previous?"未在清单":"未记录"):reviewMoney(row.previous)}</td><td>{delta(row.delta)}</td></tr>
          {(row.changes.length>0||row.note)&&<tr className="monthly-module-detail"><td colSpan={4}>{row.changes.length>0&&<ul>{row.changes.map((line,index)=><li key={index}>{line}</li>)}</ul>}{row.note&&<p>本期说明：{row.note}</p>}</td></tr>}
        </Fragment>)}</tbody></table></div>
      </details>:section.current&&<p className="review-caption">该次保存的清单为空。</p>}
      {(section.added>0||section.removed>0)&&<p className="review-caption">新增、移出仅表示清单变化，不推定开户、销户、买卖或付款。</p>}
      {section.current?.note&&<details className="review-method" open><summary>本账期变化说明</summary><p className="monthly-module-notes">{section.current.note}</p></details>}
      {section.previous?.note&&<details className="review-method"><summary>上账期变化说明</summary><p className="monthly-module-notes">{section.previous.note}</p></details>}
    </section>)}
  </div>;
}
