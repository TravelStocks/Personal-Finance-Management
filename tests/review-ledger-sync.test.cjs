const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loadModel}=require('../scripts/finance-review.cjs');
const {syncWeeklyReview}=loadModel('review-ledger-sync');
const m=loadModel('finance-review-model');
const months=()=>[{id:'2026-10',salary:13000,otherIncome:0,budgets:[{id:'food',name:'Food',group:'daily',actual:20,plan:0,required:false,fixed:false}]}];
const record=()=>m.parseFinanceReview({...m.newReviewDraft('week','2026-10-29'),income:0,amounts:{rent:0,parents:0,learning:0,travel:0,partner:0,small:0,daily:100,investment:2750,emergency:500},balances:{cash:0,investments:0,otherAssets:0,debt:0}});
const entries=[{id:'e',date:'2026-10-28',flow:'expense',categoryId:'food',amount:20,note:''}];
test('weekly saving posts only residual consumption, is idempotent and does not mutate source',()=>{
 const input=months(),before=structuredClone(input),r=record();
 const first=syncWeeklyReview(input,entries,r);
 assert.equal(first[0].budgets.reduce((s,b)=>s+b.actual,0),100);
 assert.equal(first[0].budgets[1].actual,80);
 assert.deepEqual(syncWeeklyReview(first,entries,r),first);
 assert.deepEqual(input,before);
 const changed=syncWeeklyReview(first,entries,{...r,amounts:{...r.amounts,daily:40}});
 assert.equal(changed[0].budgets.reduce((s,b)=>s+b.actual,0),40);
 assert.equal(changed[0].budgets.some(b=>b.group==='investment'),false);
});
test('calendar boundary before the tenth posts to previous month without invented transaction dates',()=>{
 const r=record();assert.throws(()=>syncWeeklyReview(months(),entries,{...r,income:10}),/收入合计/);
 const cross={...r,start:'2026-10-26',end:'2026-11-01'};
 assert.equal(syncWeeklyReview(months(),entries,cross)[0].budgets.reduce((s,b)=>s+b.actual,0),100);
 assert.throws(()=>syncWeeklyReview(months(),entries,{...r,type:'month'}),/仅周复盘/);
});
test('dated conversion removes the prior weekly residual without adding twice',()=>{
 const first=syncWeeklyReview(months(),entries,record());
 const next=syncWeeklyReview(first,[{...entries[0],amount:100}],record());
 assert.equal(next[0].budgets.filter(b=>b.reviewPeriod).length,0);
});

test('week crossing the tenth splits only when needed without duplicating dated expenses',()=>{
 const input=['2026-11','2026-12'].map((id,i)=>({id,salary:0,otherIncome:0,budgets:[{id:'food',name:'Food',group:'daily',actual:i?30:0,plan:0,required:false,fixed:false}]}));
 const dated=[{id:'nov',date:'2026-12-08',flow:'expense',categoryId:'food',amount:10,note:''},{id:'dec',date:'2026-12-12',flow:'expense',categoryId:'food',amount:20,note:''}];
 const r=m.parseFinanceReview({...record(),start:'2026-12-07',end:'2026-12-13',expenseMonthSplit:{daily:25}});
 const before=structuredClone(input),result=syncWeeklyReview(input,dated,r);
 assert.deepEqual(result.map(month=>month.budgets.reduce((s,b)=>s+b.actual,0)),[25,75]);
 assert.deepEqual(result.map(month=>month.budgets.find(b=>b.reviewPeriod).actual),[25,45]);
 assert.deepEqual(syncWeeklyReview(result,dated,r),result);assert.deepEqual(input,before);
 assert.deepEqual(m.parseFinanceReview(JSON.parse(JSON.stringify(r))).expenseMonthSplit,{daily:25});
 const revised=syncWeeklyReview(result,dated,{...r,expenseMonthSplit:{daily:0}});
 assert.deepEqual(revised.map(month=>month.budgets.reduce((s,b)=>s+b.actual,0)),[0,100]);
 const cleared=syncWeeklyReview(result,[],{...r,amounts:{...r.amounts,daily:0},expenseMonthSplit:{daily:0}});
 assert.ok(cleared.every(month=>!month.budgets.some(b=>b.reviewPeriod)));
 assert.equal(dated.length,2);
});

test('cross-year refunds, dated-only weeks, missing allocations and invalid imports stay explicit',()=>{
 const input=['2026-12','2027-01'].map(id=>({id,salary:0,otherIncome:0,budgets:[]}));
 const r=m.parseFinanceReview({...record(),start:'2027-01-04',end:'2027-01-10',amounts:{...record().amounts,daily:0},expenseMonthSplit:{daily:30}});
 const result=syncWeeklyReview(input,[],r);
 assert.deepEqual(result.map(month=>month.budgets.reduce((s,b)=>s+b.actual,0)),[30,-30]);
 assert.throws(()=>syncWeeklyReview(input,[],{...r,amounts:{...r.amounts,daily:40},expenseMonthSplit:undefined}),/跨账期支出归属/);
 assert.throws(()=>syncWeeklyReview(input.slice(1),[],r),/添加 2026-12/);
 assert.throws(()=>m.parseFinanceReview({...r,expenseMonthSplit:{daily:null}}),/跨月归属/);
 assert.throws(()=>m.parseFinanceReview({...r,expenseMonthSplit:{investment:5}}),/分类无效/);
 assert.throws(()=>m.parseFinanceReview({...record(),expenseMonthSplit:{daily:5}}),/仅用于跨10日/);
 const dated=[{id:'e',date:'2027-01-10',flow:'expense',categoryId:'food',amount:100,note:''}];
 input[1].budgets=[{id:'food',group:'daily',actual:100}];
 const allDated=syncWeeklyReview(input,dated,{...r,amounts:{...r.amounts,daily:100},expenseMonthSplit:undefined});
 assert.ok(allDated.every(month=>!month.budgets.some(b=>b.reviewPeriod)));
});

test('November 30 through December 5 automatically belongs to November, including dated payments',()=>{
 const input=['2026-11','2026-12'].map((id,i)=>({id,salary:0,otherIncome:0,budgets:[{id:'food',group:'daily',actual:i?20:10}]}));
 const dated=[{id:'nov',date:'2026-11-30',flow:'expense',categoryId:'food',amount:10},{id:'dec',date:'2026-12-02',flow:'expense',categoryId:'food',amount:20}];
 const r=m.parseFinanceReview({...record(),start:'2026-11-30',end:'2026-12-05'});
 const result=syncWeeklyReview(input,dated,r);
 assert.deepEqual(result.map(month=>month.budgets.reduce((s,b)=>s+b.actual,0)),[100,0]);
 assert.deepEqual(syncWeeklyReview(result,dated,r),result);
 assert.deepEqual(dated.map(row=>row.date),['2026-11-30','2026-12-02']);
 const {expenseMonth}=loadModel('expense-period');
 assert.equal(expenseMonth('2026-12-09'),'2026-11');assert.equal(expenseMonth('2026-12-10'),'2026-12');
 assert.equal(expenseMonth('2027-01-01'),'2026-12');
});
