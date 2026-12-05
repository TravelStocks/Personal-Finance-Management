const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loadModel}=require('../scripts/finance-review.cjs');
const m=loadModel('finance-review-model');
const {accountingLedger}=loadModel('accounting-ledger-model');
const {accountingWeeks,weeklyPeriodAmount,monthlyReviewSummary}=loadModel('accounting-review-model');
const {syncWeeklyReview}=loadModel('review-ledger-sync');
const {expenseMonth,expensePeriod}=loadModel('expense-period');
const {financeChartData}=loadModel('finance-chart-model');
const {budgetCompletion}=loadModel('budget-completion-model');
const {initialAnnualBudgetPlan:plan}=loadModel('annual-budget-model');
const week=(end,daily=0,income=0,extra={})=>m.parseFinanceReview({...m.newReviewDraft('week',end),income,
  amounts:Object.fromEntries(m.reviewCategories.map(c=>[c.id,c.id==='daily'?daily:0])),notes:{daily:'Saved note'},
  balances:{cash:100,investments:200,otherAssets:0,debt:0},...extra});
const months=()=>['2026-11','2026-12'].map(id=>({id,label:id,salary:0,otherIncome:0,stockIncome:0,budgets:[{id:'food',name:'Daily',group:'daily',plan:0,actual:0,fixed:false,required:false}]}));
const entry=(date,amount,flow='expense')=>({id:date,date,amount,flow,categoryId:flow==='income'?'salary':'food',note:''});
const spending=rows=>Object.fromEntries(rows.map(row=>[row.id,row.budgets.reduce((s,b)=>s+b.actual,0)]));

test('accounting boundaries are the tenth, including year rollover',()=>{
  assert.equal(expenseMonth('2026-12-09'),'2026-11');assert.equal(expenseMonth('2026-12-10'),'2026-12');
  assert.deepEqual(expensePeriod('2026-12'),{start:'2026-12-10',end:'2027-01-09'});
});

test('dated income and spending move only in the read-only view; raw data stays intact',()=>{
  const source=months(),entries=[entry('2026-12-09',20),entry('2026-12-10',30),entry('2026-12-05',100,'income'),entry('2026-12-11',200,'income')];
  source[1].budgets[0].actual=50;source[1].salary=300;source[0].otherIncome=7;
  const before=structuredClone(source),view=accountingLedger(source,entries);
  assert.deepEqual(spending(view.months),{'2026-11':20,'2026-12':30});
  assert.deepEqual(view.months.map(m=>m.salary),[100,200]);assert.equal(view.months[0].otherIncome,7);
  assert.deepEqual(source,before);assert.deepEqual(view.warnings,[]);
});

test('weekly offset rows are not shifted twice, and a revised week updates all actual charts',()=>{
  const source=months(),entries=[entry('2026-11-30',10),entry('2026-12-02',20)];
  source[0].budgets[0].actual=10;source[1].budgets[0].actual=20;
  const record=week('2026-12-05',100),synced=syncWeeklyReview(source,entries,record);
  const view=accountingLedger(synced,entries,[record]);
  assert.deepEqual(spending(view.months),{'2026-11':100,'2026-12':0});
  const revised={...record,amounts:{...record.amounts,daily:70}},updated=syncWeeklyReview(synced,entries,revised);
  const revisedView=accountingLedger(updated,entries,[revised]);
  assert.deepEqual(spending(revisedView.months),{'2026-11':70,'2026-12':0});
  assert.equal(budgetCompletion(plan,revisedView.months[0].budgets,'2026-11',[revised]).daily.completed,true);
  assert.equal(budgetCompletion(plan,revisedView.months[1].budgets,'2026-12',[revised]).daily.completed,false);
  const charts=financeChartData(500,revisedView.months[0].budgets,plan,15);
  assert.equal(charts.usage.consumption,85);assert.equal(charts.waterfall.at(-1).value,415);
  assert.equal(charts.monthly.reduce((s,r)=>s+r.value,0),85);
});

test('cross-tenth saved allocations reconcile both months even when dates are in one calendar month',()=>{
  const source=months(),entries=[entry('2026-12-08',10),entry('2026-12-12',20)];source[1].budgets[0].actual=30;
  const record=week('2026-12-13',100,0,{expenseMonthSplit:{daily:25}});
  const synced=syncWeeklyReview(source,entries,record),view=accountingLedger(synced,entries,[record]);
  assert.deepEqual(spending(view.months),{'2026-11':25,'2026-12':75});assert.deepEqual(view.warnings,[]);
  assert.equal(weeklyPeriodAmount(record,'daily','2026-11-10','2026-12-09'),25);
  assert.equal(weeklyPeriodAmount(record,'daily','2026-12-10','2027-01-09'),75);
});

test('legacy weekly residuals and imported report-only reviews do not create duplicate spending',()=>{
  const source=months(),entries=[entry('2026-12-02',20)];source[1].budgets[0].actual=20;
  const record=week('2026-12-05',100);
  source[1].budgets.push({id:'legacy',name:'Weekly',group:'daily',actual:80,reviewPeriod:{id:record.id,start:record.start,end:record.end}});
  assert.deepEqual(spending(accountingLedger(source,entries,[record]).months),{'2026-11':100,'2026-12':0});
  assert.deepEqual(spending(accountingLedger(months(),[],[record]).months),{'2026-11':0,'2026-12':0});
});

test('fully dated managed adjustments need no review snapshot to resolve their accounting period',()=>{
  const source=months(),entries=[entry('2026-12-08',10),entry('2026-12-12',20)];source[1].budgets[0].actual=30;
  const record=week('2026-12-13',30),synced=syncWeeklyReview(source,entries,record);
  const result=accountingLedger(synced,entries);assert.deepEqual(spending(result.months),{'2026-11':10,'2026-12':20});assert.deepEqual(result.warnings,[]);
});

test('an account-only update preserves saved income date evidence from an imported week',()=>{
  const record=week('2026-12-13',0,100,{incomeLedger:[{id:'pay',date:'2026-12-08',flow:'income',categoryId:'salary',group:'income',name:'Salary',amount:100,note:''}]});
  const update={reviewId:record.id,asOf:record.end,savedAt:'2026-12-14T12:00:00Z',published:true,module:'accounts',moduleDraft:{accounts:[]},before:{},after:{monthlyRecords:[],datedEntries:[]}};
  const [restored]=accountingWeeks([record],[update]);assert.equal(weeklyPeriodAmount(restored,'income','2026-11-10','2026-12-09'),100);
});

test('unknown boundary amounts stay unresolved instead of being distributed or counted as zero',()=>{
  const record=week('2026-12-13',100,200);
  assert.equal(weeklyPeriodAmount(record,'daily','2026-11-10','2026-12-09'),null);
  assert.equal(weeklyPeriodAmount(record,'income','2026-11-10','2026-12-09'),null);
  const result=monthlyReviewSummary([record],[],'2026-11','2026-12-20');
  assert.equal(result.spending,null);assert.equal(result.surplus,null);assert.equal(result.report,undefined);
});

test('five intersecting weeks are clipped by ledger dates; full month includes only actual project payments',()=>{
  const dates=['2026-11-15','2026-11-22','2026-11-29','2026-12-06','2026-12-13'];
  const records=dates.map((end,i)=>week(end,10,100,{ledger:[
    {id:`e${i}`,date:i===4?'2026-12-08':end,name:'Daily',categoryId:'food',group:'daily',flow:'expense',amount:10,note:''},
    {id:`i${i}`,date:i===4?'2026-12-08':end,name:'Income',categoryId:'salary',group:'income',flow:'income',amount:100,note:''}
  ]}));
  const projects=[{id:'p',name:'Actual',current:15,actualDate:'2026-12-09'},{id:'q',name:'Next',current:30,actualDate:'2026-12-10'},{id:'r',name:'Already booked',current:50,actualDate:'2026-12-01',includedInLedger:true}];
  const result=monthlyReviewSummary(records,[],'2026-11','2026-12-20',projects);
  assert.equal(result.weeks.length,5);assert.equal(result.coveredDays,30);assert.equal(result.days,30);
  assert.equal(result.complete,true);assert.equal(result.income,500);assert.equal(result.spending,65);assert.equal(result.surplus,435);
  assert.equal(result.report.start,'2026-11-10');assert.equal(result.report.end,'2026-12-09');assert.equal(result.report.monthlyProjectPaid,15);
  assert.equal(result.report.balances.cash,100);assert.equal(result.closing.end,'2026-12-06');
  assert.equal(m.reviewTotals(result.report).spending,65);
  assert.equal(m.parseFinanceReview(JSON.parse(JSON.stringify(result.report))).monthlyProjectPaid,15);
  assert.equal(monthlyReviewSummary(records,[],'2026-12','2026-12-13',projects).spending,30);
});

test('four weeks can summarize a current partial period, and missing days remain visible',()=>{
  const records=['2026-11-15','2026-11-22','2026-11-29','2026-12-05'].map(end=>week(end));
  const result=monthlyReviewSummary(records,[],'2026-11','2026-12-05');
  assert.equal(result.weeks.length,4);assert.equal(result.coveredDays,26);assert.equal(result.complete,true);
  const gap=monthlyReviewSummary(records.filter((_,i)=>i!==1),[],'2026-11','2026-12-05');
  assert.equal(gap.gaps.length,7);assert.equal(gap.complete,false);assert.equal(gap.report,undefined);
  const previous=monthlyReviewSummary(records,[],'2026-10','2026-12-05');assert.equal(previous.complete,false);assert.equal(previous.coveredDays,1);
});

test('latest module revision replaces one week, retains notes and does not count snapshots twice',()=>{
  const record=week('2026-11-22',100,0,{savedAt:'2026-11-22T12:00:00Z'});
  const patch={amounts:{...record.amounts,daily:150},notes:{daily:'Revised'}};
  const update={reviewId:record.id,asOf:record.end,savedAt:'2026-11-23T12:00:00Z',published:true,module:'spending',moduleDraft:patch,before:{},after:{}};
  const weeks=accountingWeeks([record],[update]);assert.equal(weeks.length,1);assert.equal(weeks[0].amounts.daily,150);assert.equal(weeks[0].notes.daily,'Revised');
  assert.equal(monthlyReviewSummary([record],[update],'2026-11','2026-12-05').ordinary,150);
  const only=accountingWeeks([],[update]);assert.equal(only[0].amounts.daily,150);assert.equal(only[0].income,null);
});

test('a later partial module save cannot silently carry earlier-cutoff income into new days',()=>{
  const record=week('2026-12-02',20,100);
  const update={reviewId:record.id,asOf:'2026-12-05',savedAt:'2026-12-05T12:00:00Z',published:true,module:'spending',moduleDraft:{amounts:record.amounts,notes:{}},before:{},after:{}};
  const [latest]=accountingWeeks([record],[update]);assert.equal(latest.end,'2026-12-05');assert.equal(latest.income,null);
});

test('net transfers use weekly cutoff accounting period and are never consumption',()=>{
  const record=week('2026-12-05');record.amounts.investment=2750;record.amounts.emergency=500;
  assert.equal(budgetCompletion(plan,[],'2026-11',[record]).investment.completed,true);
  assert.equal(budgetCompletion(plan,[],'2026-12',[record]).investment.completed,false);
  const boundary=week('2026-12-13');boundary.amounts.investment=100;
  assert.equal(weeklyPeriodAmount(boundary,'investment','2026-11-10','2026-12-09'),0);
  assert.equal(weeklyPeriodAmount(boundary,'investment','2026-12-10','2027-01-09'),100);
  assert.equal(monthlyReviewSummary([record],[],'2026-11','2026-12-05').ordinary,0);
});
