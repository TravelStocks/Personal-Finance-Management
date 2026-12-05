import {billPaid, type ReviewBill} from "./finance-review-model";

export function billCalendarEvents(bills: ReviewBill[], month: string, range?:{start:string;end:string}) {
  if(range) return bills.flatMap(bill=>{
    const dates=new Set([bill.date.slice(0,7),...Object.keys(bill.payments??{})]);
    return [...dates].flatMap(key=>calendarMonthEvents([bill],key)).map(event=>({...event,
      date:event.paidDate||event.date})).filter(event=>event.date.length===10&&event.date>=range.start&&event.date<=range.end);
  });
  return calendarMonthEvents(bills,month);
}

function calendarMonthEvents(bills: ReviewBill[], month: string) {
  return bills.filter(bill => bill.date.startsWith(month + "-") || billPaid(bill, month)).map(bill => {
    const paid = billPaid(bill, month);
    const paidDate = bill.payments?.[month] ?? "";
    return {
      date: bill.date.startsWith(month + "-") ? bill.date : paidDate || month,
      item: bill.name,
      inflow: bill.kind === "定存" ? bill.amount : 0,
      outflow: bill.kind === "定存" ? 0 : bill.amount,
      kind: "提醒，非新增记账",
      paid: bill.kind === "定存" ? undefined : paid,
      paidDate,
    };
  });
}
