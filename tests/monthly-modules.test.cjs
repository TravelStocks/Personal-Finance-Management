const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loadModel}=require('../scripts/finance-review.cjs');
const m=loadModel('finance-review-model');
const {monthlyModuleSnapshots,compareMonthlyModules,monthlyModuleReport}=loadModel('monthly-module-model');
const {monthlyReviewSummary}=loadModel('accounting-review-model');
const currentRange={start:'2026-11-10',end:'2026-12-09'},previousRange={start:'2026-10-10',end:'2026-11-09'};
const account=(balance=100,extra={})=>({id:'a',name:'Daily account',type:'bank',purpose:'daily',balance,included:true,note:'',...extra});
const investments=(value=100,fxUsd=7)=>({fxUsd,fxHkd:0.9,holdings:[{id:'i',name:'Position',market:'美股',currency:'USD',cost:80,value,note:''}]});
const project=(current=20,actualDate='2026-12-05',extra={})=>({id:'p',name:'Project',target:100,current,dueDate:'2026-12-01',actualDate,...extra});
const bill=(amount=50,payments={},extra={})=>({id:'b',name:'Subscription',amount,date:'2026-11-18',kind:'订阅',payments,...extra});
const focus=(projects=[],bills=[],checks={projects:true,bills:true,balance:true},notes={})=>({...m.newReviewFocus({projects,bills,assets:[],debts:[],holdings:0}),checks,notes});
const week=(end,extra={})=>m.parseFinanceReview({...m.newReviewDraft('week',end),income:0,amounts:Object.fromEntries(m.reviewCategories.map(c=>[c.id,0])),balances:{cash:0,investments:0,otherAssets:0,debt:0},savedAt:end+'T12:00:00Z',...extra});
const filled=(end,balance=100,value=100)=>week(end,{accounts:[account(balance)],investments:investments(value),balances:{cash:balance,investments:value*7,otherAssets:0,debt:0},focus:focus([project()],[bill()])});
const snapshot=(data,asOf='2026-12-05',note='')=>({data,asOf,savedAt:asOf+'T12:00:00Z',note});
const patch=(module,asOf,moduleDraft,savedAt=asOf+'T13:00:00Z')=>({reviewId:'week:'+m.reviewPeriod('week',asOf).start,asOf,savedAt,published:true,module,moduleDraft,before:{monthlyRecords:[]},after:{monthlyRecords:[]}});
const compare=(current,previous)=>compareMonthlyModules(current,previous,currentRange,previousRange);

test('each module uses its last saved cutoff in the accounting period, never sums weekly balances',()=>{
  const records=[filled('2026-11-08',80),filled('2026-11-15',100),filled('2026-11-22',200),filled('2026-11-29',300)];
  const updates=[patch('accounts','2026-12-05',{accounts:[account(500)]}),patch('investments','2026-12-04',{investments:investments(120)})];
  const result=monthlyModuleSnapshots(records,updates,currentRange.start,currentRange.end);
  assert.equal(result.accounts.asOf,'2026-12-05');assert.equal(result.accounts.data[0].balance,500);
  assert.equal(result.investments.asOf,'2026-12-04');assert.equal(result.investments.data.holdings[0].value,120);
  assert.equal(result.projects.asOf,'2026-11-29');assert.equal(result.bills.asOf,'2026-11-29');
  const previous=monthlyModuleSnapshots(records,updates,previousRange.start,previousRange.end);
  assert.equal(compare(result,previous)[0].metrics[0].delta,420);
});

test('earlier same-week cutoff survives a later full report across the tenth',()=>{
  const old=filled('2026-11-09',90),next=filled('2026-11-15',150);
  const history=[{reviewId:old.id,asOf:old.end,savedAt:old.savedAt,published:true,before:{monthlyRecords:[]},after:{financeReviews:[old],monthlyRecords:[]}}];
  assert.equal(monthlyModuleSnapshots([next],history,previousRange.start,previousRange.end).accounts.data[0].balance,90);
  assert.equal(monthlyModuleSnapshots([next],history,currentRange.start,currentRange.end).accounts.data[0].balance,150);
});

test('a historical revision uses the revised report, not current global account balances',()=>{
  const old=filled('2026-11-08',80),revised=filled('2026-11-08',95),current=filled('2026-12-05',500);
  const update={reviewId:old.id,asOf:old.end,savedAt:'2026-12-06T12:00:00Z',published:true,revisedWeek:true,revisedModule:'accounts',before:{financeReviews:[old]},after:{financeReviews:[revised],accounts:[account(9999)]}};
  assert.equal(monthlyModuleSnapshots([old,current],[update],previousRange.start,previousRange.end).accounts.data[0].balance,95);
  assert.equal(monthlyModuleSnapshots([old,current],[update],currentRange.start,currentRange.end).accounts.data[0].balance,500);
});

test('report-only resaves cannot overwrite a confirmed module with a stale value',()=>{
  const actual=patch('accounts','2026-12-05',{accounts:[account(125)]});
  const stale=filled('2026-12-05',0);stale.savedAt='2026-12-06T12:00:00Z';
  assert.equal(monthlyModuleSnapshots([stale],[actual],currentRange.start,currentRange.end).accounts.data[0].balance,125);
});

test('future, outside-period and unconfirmed focus data are not used as closing snapshots',()=>{
  const unconfirmed=filled('2026-12-05');unconfirmed.focus.checks.projects=false;
  const result=monthlyModuleSnapshots([filled('2026-11-09',90),unconfirmed,filled('2026-12-10',999)],[],currentRange.start,currentRange.end);
  assert.equal(result.accounts.data[0].balance,100);assert.equal(result.projects,undefined);
  const empty=monthlyModuleSnapshots([filled('2026-11-09')],[],currentRange.start,currentRange.end);
  assert.deepEqual(empty,{});assert.equal(compare(empty,{accounts:snapshot([account(20)],'2026-11-09')})[0].rows[0].status,'本期未记录');
});

test('new, removed, renamed and excluded accounts are distinct from missing historical evidence',()=>{
  const previous={accounts:snapshot([account(100),account(200,{id:'removed'})],'2026-11-08')};
  const current={accounts:snapshot([account(100,{name:'Renamed',included:false}),account(50,{id:'new'})])};
  const result=compare(current,previous)[0];
  assert.equal(result.metrics[0].value,50);assert.equal(result.metrics[0].previous,300);
  assert.deepEqual(result.rows.map(r=>r.status),['有变化','新增登记','移出清单']);
  assert.equal(result.rows[0].delta,0);assert.match(result.rows[0].changes.join(' '),/名称.*计入个人现金|计入个人现金.*名称/);
  assert.equal(result.rows[1].previous,null);assert.equal(result.rows[1].delta,null);
  assert.equal(compare(current,{})[0].added,0);assert.equal(compare(current,{})[0].rows[0].status,'无上期记录');
  const cleared=compare({accounts:snapshot([])},previous)[0];assert.equal(cleared.metrics[0].value,0);assert.equal(cleared.removed,2);
});

test('investment comparison uses each snapshot currency and exchange rate, including costs and notes',()=>{
  const previous={investments:snapshot(investments(100,7),'2026-11-08')};
  const fx=investments(100,7.2);fx.holdings[0].cost=90;fx.holdings[0].note='Increased cost';
  const result=compare({investments:snapshot(fx)},previous)[1];
  assert.equal(result.metrics[0].value,720);assert.equal(result.metrics[0].previous,700);assert.equal(result.rows[0].delta,20);
  assert.match(result.rows[0].changes.join(' '),/原币成本.*80.*90/);assert.match(result.rows[0].changes.join(' '),/折算汇率.*7.*7.2/);
});

test('project target, actual and dates are compared; only paid-in-period, unbooked projects add to payment subtotal',()=>{
  const previous={projects:snapshot([project(10,'2026-11-05')],'2026-11-08')};
  const current={projects:snapshot([project(20,'2026-12-05',{target:150,dueDate:'2026-12-06'}),project(30,'2026-12-04',{id:'booked',includedInLedger:true}),project(40,'2026-12-10',{id:'future'})],'2026-12-09')};
  const result=compare(current,previous)[2];assert.equal(result.metrics[1].value,90);assert.equal(result.metrics[2].value,20);assert.equal(result.metrics[2].previous,10);
  assert.equal(result.rows[0].delta,10);assert.match(result.rows[0].changes.join(' '),/目标.*预算日期.*实际日期/);
});

test('subscription changes include amount, due date, payment date and unresolved dates on the same accounting cycle',()=>{
  const previous={bills:snapshot([bill(50,{'2026-11':'2026-11-05'},{date:'2026-11-05'})],'2026-11-08')};
  const current={bills:snapshot([bill(60,{'2026-12':'2026-12-05'},{date:'2026-12-20'}),bill(5,{'2026-11':''},{id:'unknown'}),bill(3,{}, {id:'unpaid',date:'2026-12-01'}),bill(1,{'2026-12':'2026-12-10'}, {id:'future',date:'2026-12-10'})],'2026-12-09')};
  const result=compare(current,previous)[3];
  assert.deepEqual(result.metrics.map(r=>r.value),[69,1,1,1]);assert.equal(result.metrics[1].previous,1);
  assert.equal(result.rows[0].delta,10);assert.match(result.rows[0].changes.join(' '),/2026-11-05.*2026-12-05/);
  assert.match(result.rows[1].changes.join(' '),/日期待补/);
});

test('weekly module notes are retained with cutoff dates and repeat saves do not duplicate them',()=>{
  const first=patch('projects','2026-11-15',{focus:{projects:[project()],notes:{projects:'Deposit'},checks:{projects:true}}});
  const last=patch('projects','2026-12-05',{focus:{projects:[project(30)],notes:{projects:'Final payment'},checks:{projects:true}}});
  const before=structuredClone([first,last]);
  const result=monthlyModuleSnapshots([], [first,last,{...last,savedAt:'2026-12-05T14:00:00Z'}],currentRange.start,currentRange.end);
  assert.equal(result.projects.note,'2026-11-15：Deposit\n2026-12-05：Final payment');assert.deepEqual([first,last],before);
});

test('monthly reports preserve all module data and provenance through JSON export and import',()=>{
  const modules={accounts:snapshot([account(123)]),investments:snapshot(investments()),projects:snapshot([project()],'2026-12-05','Changes'),bills:snapshot([bill(50,{'2026-11':''})])};
  const report=m.parseFinanceReview({...m.newReviewDraft('month','2026-12-05',10),income:0,amounts:week('2026-12-05').amounts,balances:week('2026-12-05').balances,monthlyModules:modules});
  const restored=m.parseFinanceReview(JSON.parse(JSON.stringify(report)));assert.deepEqual(restored.monthlyModules,modules);
  assert.throws(()=>m.parseFinanceReview({...report,monthlyModules:{accounts:{...modules.accounts,asOf:'2026-11-09'}}}),/不属于/);
  assert.throws(()=>m.parseFinanceReview({...report,monthlyModules:{accounts:{...modules.accounts,data:[account(),account()]}}}),/唯一/);
  assert.throws(()=>m.parseFinanceReview({...week('2026-12-05'),monthlyModules:modules}),/仅用于月度/);
});

test('auto monthly report includes module snapshots without adding balances, projects or subscriptions to consumption',()=>{
  const records=['2026-11-15','2026-11-22','2026-11-29','2026-12-05'].map(end=>filled(end,100));
  const result=monthlyReviewSummary(records,[],'2026-11','2026-12-05');
  assert.equal(result.report.balances.cash,100);assert.equal(result.report.monthlyModules.accounts.data[0].balance,100);
  assert.equal(result.report.monthlyModules.projects.data[0].current,20);assert.equal(result.report.monthlyModules.bills.data[0].amount,50);
  assert.equal(m.reviewTotals(result.report).spending,0);
});

test('saving a month freezes its previous module baseline even without a prior monthly report',()=>{
  const records=[filled('2026-11-08',80),...['2026-11-15','2026-11-22','2026-11-29','2026-12-05'].map(end=>filled(end,100))];
  const {report}=monthlyReviewSummary(records,[],'2026-11','2026-12-05');
  assert.equal(report.monthlyModuleBaseline.start,'2026-10-10');assert.equal(report.monthlyModuleBaseline.end,'2026-11-09');
  records[0].accounts[0].balance=999;
  const restored=m.parseFinanceReview(JSON.parse(JSON.stringify(report)));
  assert.equal(restored.monthlyModuleBaseline.modules.accounts.data[0].balance,80);
  const output=monthlyModuleReport(restored.monthlyModules,restored.monthlyModuleBaseline.modules,restored,restored.monthlyModuleBaseline);
  for(const title of ['账户余额变化','投资持仓变化','大花费项目变化','账单订阅变化'])assert.ok(output.includes(title));
  assert.match(output,/本期 ¥100\.00；上期 ¥80\.00；变化 ¥20\.00/);
  assert.throws(()=>m.parseFinanceReview({...restored,monthlyModuleBaseline:{...restored.monthlyModuleBaseline,start:'2026-09-10'}}),/紧邻/);
});
