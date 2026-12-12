const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loadModel}=require('../scripts/finance-review.cjs');
const m=loadModel('statement-import-model'),r=loadModel('finance-review-model');
const a=loadModel('accounting-ledger-model'),w=loadModel('accounting-review-model');
const sync=loadModel('review-dashboard-sync'),save=loadModel('finance-save-model');
const state=()=>({monthlyRecords:['2026-10','2026-11','2026-12'].map(id=>({id,label:id,salary:0,otherIncome:0,stockIncome:0,payday:10,budgets:[{id:'daily',name:'日常',group:'daily',actual:0,plan:1000,fixed:false,required:false}]})),datedEntries:[],financeReviews:[],reviewUpdates:[],accounts:[{id:'bank',name:'Bank',balance:500,type:'bank',purpose:'daily'}],holdings:[],fxUsd:7,fxHkd:1,balanceAssets:[],liabilities:[],reminders:[],fundBuckets:[],goals:[],statementImports:{version:1,sheets:[],rows:[],batches:[]}});
const row=(patch={})=>({id:'file:1',fileName:'test.xlsx',fileHash:'hash',sheetName:'Sheet1',sourceRow:2,raw:['2026-11-09','20','Lunch'],accountId:'bank',date:'2026-11-09',amount:20,direction:'out',description:'Lunch',reference:'',currency:'CNY',kind:'expense',group:'daily',mode:'new',allocationId:'',decision:'include',reviewed:true,warnings:[],...patch});
const run=(s,rows)=>{s.statementImports.rows=rows;return m.commitStatementImport(s,'2026-12-06T04:00:00.000Z');};
test('header mapping finds prefaced bank tables; ambiguous or invalid dates stay blank',()=>{
 const rows=[['Export'],['交易时间','支出金额','收入金额','摘要','流水号'],['2026/11/09 12:30:00','20','','早餐','000012']];
 const detected=m.detectImportHeader(rows);assert.equal(detected.headerRow,1);assert.equal(detected.mapping.debit,1);
 const parsed=m.mapImportSheets([{id:'f',fileName:'bank.xlsx',fileHash:'h',sheetName:'s',rows,...detected,accountId:'bank'}]);
 assert.equal(parsed[0].date,'2026-11-09');assert.equal(parsed[0].amount,20);assert.equal(parsed[0].group,'small');assert.equal(parsed[0].reference,'000012');assert.equal(parsed[0].reviewed,false);
 assert.equal(m.parseStatementDate('2026-02-30'),'');assert.equal(m.parseStatementDate('03/04/2026'),'');assert.equal(m.parseStatementDate('20261109'),'2026-11-09');
});
test('direction, refunds, transfers, cancelled rows and bad amounts remain reviewable',()=>{
 const rows=[['日期','金额','收支','摘要','状态'],['2026-11-09','1,234.50','收入','工资','成功'],['2026-11-09','20','收入','商户退款','成功'],['2026-11-09','50','支出','本人转账','成功'],['2026-11-09','10','支出','取消订单','关闭'],['2026-11-09','bad','','消费','']];
 const parsed=m.mapImportSheets([{id:'f',fileName:'a',fileHash:'h',sheetName:'s',rows,...m.detectImportHeader(rows),accountId:'bank'}]);
 assert.deepEqual(parsed.map(r=>r.kind),['income','refund','transfer','ignore','expense']);assert.equal(parsed[0].amount,1234.5);assert.equal(parsed[3].decision,'skip');assert.equal(parsed[4].amount,0);
});
test('staging is not booking, explicit review required, source input remains unchanged',()=>{
 const s=state();s.statementImports.rows=[row({reviewed:false})];const before=structuredClone(s);
 assert.throws(()=>m.commitStatementImport(s),/核对/);assert.deepEqual(s,before);assert.equal(s.monthlyRecords[1].budgets[0].actual,0);
});
test('confirmed imports update real date accounting, weekly totals and monthly reports exactly once',()=>{
 const s=state(),before=structuredClone(s);
 const next=run(s,[row(),row({id:'f:2',sourceRow:3,date:'2026-11-10',amount:50,kind:'income',group:'salary',direction:'in'})]);
 const view=a.accountingLedger(next.monthlyRecords,next.datedEntries,next.financeReviews,next.reviewUpdates);
 assert.equal(view.months.find(m=>m.id==='2026-10').budgets.reduce((s,b)=>s+b.actual,0),20);
 assert.equal(view.months.find(m=>m.id==='2026-11').salary,50);
 const weeks=w.accountingWeeks(next.financeReviews,next.reviewUpdates);assert.equal(weeks[0].income,50);assert.equal(weeks[0].amounts.daily,20);assert.equal(weeks[0].amounts.investment,null);
 const monthly=w.monthlyReviewSummary(next.financeReviews,next.reviewUpdates,'2026-10','2026-12-06');assert.equal(monthly.ordinary,20);
 assert.deepEqual(next.accounts,before.accounts);assert.deepEqual(next.holdings,before.holdings);
 assert.deepEqual(sync.parseReviewUpdates(next.reviewUpdates),next.reviewUpdates);
 assert.equal(next.statementImports.batches.length,1);assert.equal(next.statementImports.rows.length,0);assert.equal(next.statementImports.batches[0].rows.length,2);
});
test('same source and bank reference are blocked; same-day equal amounts only flagged',()=>{
 const next=run(state(),[row({reference:'t1'})]);
 assert.throws(()=>run(next,[row({id:'new'})]),/已导入/);
 assert.throws(()=>run(next,[row({fileHash:'different',reference:'t1'})]),/已导入/);
 const check=m.inspectImportRows([row({fileHash:'different',id:'new'})],next.statementImports.batches,next.datedEntries,next.monthlyRecords)[0];
 assert.equal(check.errors.length,0);assert.ok(check.duplicate);
 assert.throws(()=>run(state(),[row(),row({id:'new'})]),/本批次/);
});
test('refund offsets consumption, own transfers and ignored rows do not alter income or assets',()=>{
 const next=run(state(),[row({amount:100}),row({id:'refund',sourceRow:3,kind:'refund',amount:25,direction:'in'}),row({id:'transfer',sourceRow:4,kind:'transfer',amount:300}),row({id:'skip',sourceRow:5,decision:'skip',amount:12})]);
 assert.equal(next.datedEntries.length,2);assert.equal(next.monthlyRecords[1].budgets.find(b=>b.id==='statement-daily').actual,75);
 assert.equal(next.accounts[0].balance,500);assert.equal(next.statementImports.batches[0].rows.length,4);
});
test('backfill old monthly totals without adding spending; overflow stops complete batch',()=>{
 const s=state();s.monthlyRecords[1].budgets[0].actual=80;
 const next=run(s,[row({mode:'allocate',allocationId:'2026-11|daily'})]);
 assert.equal(next.monthlyRecords[1].budgets.find(b=>b.id==='daily').actual,80);
 assert.equal(a.accountingLedger(next.monthlyRecords,next.datedEntries,next.financeReviews,next.reviewUpdates).months.reduce((s,m)=>s+m.budgets.reduce((n,b)=>n+b.actual,0),0),80);
 const original=structuredClone(s);s.statementImports.rows=[row({mode:'allocate',allocationId:'2026-11|daily',amount:81})];const before=structuredClone(s);assert.throws(()=>m.commitStatementImport(s),/超过/);assert.deepEqual(s,before);assert.equal(original.monthlyRecords[1].budgets[0].actual,80);
});
test('weekly residual allocation preserves prior report, notes and account balances with no double counting',()=>{
 const s=state();const draft=r.newReviewDraft('week','2026-11-08');
 const record=r.parseFinanceReview({...draft,income:0,amounts:Object.fromEntries(r.reviewCategories.map(c=>[c.id,c.id==='daily'?100:0])),balances:{cash:500,investments:0,otherAssets:0,debt:0},overallChange:'keep my note'});
 s.financeReviews=[record];s.monthlyRecords[0].budgets.push({id:'weekly',name:'Weekly',group:'daily',actual:100,plan:0,fixed:false,required:false,reviewPeriod:{id:record.id,start:record.start,end:record.end}});
 const next=run(s,[row({date:'2026-11-07',mode:'allocate',allocationId:'2026-10|weekly'})]);
 assert.equal(w.accountingWeeks(next.financeReviews,next.reviewUpdates)[0].amounts.daily,100);
 assert.equal(next.financeReviews[0].overallChange,'keep my note');assert.deepEqual(next.financeReviews[0].balances,record.balances);
 assert.equal(a.accountingLedger(next.monthlyRecords,next.datedEntries,next.financeReviews,next.reviewUpdates).months.find(m=>m.id==='2026-10').budgets.reduce((s,b)=>s+b.actual,0),100);
 assert.deepEqual(next.statementImports.batches[0].before.financeReviews,[record]);
 assert.doesNotThrow(()=>r.parseFinanceReviews(next.financeReviews));
 assert.doesNotThrow(()=>sync.parseReviewUpdates(next.reviewUpdates));
});
test('new spending revises only the matching saved week and retains later weeks',()=>{
 const s=state();s.financeReviews=['2026-11-08','2026-11-15'].map(end=>r.parseFinanceReview({...r.newReviewDraft('week',end),income:0,amounts:Object.fromEntries(r.reviewCategories.map(c=>[c.id,0])),balances:{cash:500,investments:0,otherAssets:0,debt:0},summary:end}));
 const later=structuredClone(s.financeReviews[1]);const next=run(s,[row({date:'2026-11-07'})]);
 assert.equal(next.financeReviews[0].amounts.daily,20);assert.deepEqual(next.financeReviews[1],later);
 assert.equal(w.accountingWeeks(next.financeReviews,next.reviewUpdates)[0].amounts.daily,20);
});
test('extending a partial week does not change the earlier saved cutoff',()=>{
 const s=state();s.financeReviews=[r.parseFinanceReview({...r.newReviewDraft('week','2026-11-04'),income:0,amounts:Object.fromEntries(r.reviewCategories.map(c=>[c.id,0])),balances:{cash:500,investments:0,otherAssets:0,debt:0}})];
 const old=structuredClone(s.financeReviews[0]);const next=run(s,[row({date:'2026-11-07'})]);assert.deepEqual(next.financeReviews[0],old);
 assert.equal(w.accountingWeeks(next.financeReviews,next.reviewUpdates)[0].end,'2026-11-07');
});
test('full backups retain staged rows, all import histories and every prior snapshot/archive',()=>{
 const next=run(state(),[row()]);next.statementImports.rows=[row({fileHash:'another'})];
 const backup={version:1,exportedAt:'2026-12-06T04:00:00Z',data:next,snapshots:[{id:'old',data:state()}],monthlyArchives:[{monthId:'2026-10',savedAt:'old'}]};
 const parsed=JSON.parse(save.localFinanceBackupFile(backup,'id').content);
 assert.deepEqual(m.parseImportState(parsed.data.statementImports),next.statementImports);assert.deepEqual(parsed.snapshots,backup.snapshots);assert.deepEqual(parsed.monthlyArchives,backup.monthlyArchives);
});
test('invalid dates, external currencies, removed accounts and project duplicates cannot book',()=>{
 for(const patch of [{date:'2026-02-30'},{currency:'USD'},{accountId:'gone'},{amount:0},{amount:1.234}])assert.throws(()=>run(state(),[row(patch)]));
 const s=state();s.fundBuckets=[{id:'p',name:'project',current:20,target:20,actualDate:'2026-11-09',dueDate:'2026-11-09'}];assert.throws(()=>run(s,[row()]),/大花费/);
});
test('storage quota and stale-tab failure leave old data untouched',()=>{
 const before=state(),next=run(structuredClone(before),[row()]);let raw=JSON.stringify(before);
 const store={getItem:()=>raw,setItem:()=>{throw new Error('quota');}};
 assert.throws(()=>save.writeLocalFinanceData(store,'key',next),/quota/);assert.deepEqual(JSON.parse(raw),before);
 assert.throws(()=>save.writeLocalFinanceData(store,'key',next,false,undefined,'stale'),/其他页面/);
});
