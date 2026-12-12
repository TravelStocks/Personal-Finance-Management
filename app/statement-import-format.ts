import type {ImportMapping} from "./statement-import-types";
const normalize=(s:string)=>s.replace(/[\s（）()：:【】\[\]]/g,"").toLowerCase();
const aliases:Record<keyof ImportMapping,string[]>={
  date:["交易时间","交易日期","记账日期","入账日期","发生日期","日期","date","datetime","交易日期时间"],
  amount:["金额","金额元","交易金额","收支金额","发生额","amount"],
  debit:["支出","支出金额","借方发生额","借方金额","debit","付款金额"],
  credit:["收入","收入金额","贷方发生额","贷方金额","credit","收款金额"],
  direction:["收支","收支类型","收入/支出","借贷标志","借贷","资金流向","direction"],
  description:["商品","商品说明","摘要","交易说明","备注","交易对方","对方户名","商户名称","description"],
  reference:["交易单号","交易订单号","流水号","交易流水号","凭证号","订单号","transactionid"],
  currency:["币种","货币","currency"],status:["交易状态","当前状态","状态","status"],
};
export function detectImportHeader(rows:string[][]) {
  let best={headerRow:0,mapping:Object.fromEntries(Object.keys(aliases).map(k=>[k,-1])) as ImportMapping},score=-1;
  rows.slice(0,40).forEach((row,headerRow)=>{
    const cells=row.map(normalize);
    const mapping=Object.fromEntries(Object.entries(aliases).map(([key,names])=>[key,cells.findIndex(value=>names.some(name=>normalize(name)===value))])) as ImportMapping;
    const points=Object.values(mapping).filter(n=>n>=0).length+(mapping.date>=0?3:0)+(mapping.amount>=0||mapping.credit>=0||mapping.debit>=0?3:0);
    if(points>score){score=points;best={headerRow,mapping};}
  });
  return best;
}
