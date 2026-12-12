import type {DatedEntry, LedgerMonth} from "./dated-ledger-model";
import type {FinanceReview} from "./finance-review-model";
import type {SpendingGroup} from "./spending-detail-model";

export type ImportKind = "income" | "expense" | "refund" | "transfer" | "ignore";
export type ImportMapping = {date:number; amount:number; debit:number; credit:number; direction:number; description:number; reference:number; currency:number; status:number};
export type ImportSheet = {id:string; fileName:string; fileHash:string; sheetName:string; rows:string[][]; headerRow:number; mapping:ImportMapping; accountId:string};
export type ImportRow = {
  id:string; fileName:string; fileHash:string; sheetName:string; sourceRow:number; raw:string[];
  accountId:string; date:string; amount:number; direction:"in"|"out"|"unknown";
  description:string; reference:string; currency:string; kind:ImportKind;
  group:SpendingGroup|"salary"|"otherIncome"; mode:"new"|"allocate"; allocationId:string;
  decision:"include"|"skip"; reviewed:boolean; warnings:string[];
};
export type ImportBatch = {id:string; savedAt:string; rows:ImportRow[]; entryIds:string[]; weeks:string[]; periods:string[];
  sources?:Array<Omit<ImportSheet,"rows"> & {header:string[]}>;
  before:{monthlyRecords:LedgerMonth[]; datedEntries:DatedEntry[]; financeReviews:FinanceReview[]}};
export type ImportState = {version:1; sheets:ImportSheet[]; rows:ImportRow[]; batches:ImportBatch[]};
export const emptyImportState = ():ImportState=>({version:1,sheets:[],rows:[],batches:[]});
export const importKinds:Record<ImportKind,string> = {income:"收入",expense:"消费支出",refund:"消费退款",transfer:"账户互转 / 还款",ignore:"不计账"};
export const importGroups = [{id:"salary",name:"工资"},{id:"otherIncome",name:"其他收入"},{id:"rent",name:"房租"},{id:"parents",name:"家用"},{id:"learning",name:"学习支出"},{id:"travel",name:"旅游"},{id:"partner",name:"伴侣基金"},{id:"small",name:"小额支付"},{id:"daily",name:"日常使用"}] as const;
