import {useState, type ComponentType} from "react";
import {LayoutDashboard, ArrowDownLeft, ArrowUpRight, WalletCards, ChartNoAxesCombined, CalendarDays, ClipboardCheck, Target, BookOpen, ShieldCheck, ReceiptText, Landmark, FolderClock, Archive, HeartPulse, Settings2, PanelLeftClose, Menu, X, Download, Upload, History, CircleCheck, HardDriveDownload} from "lucide-react";

const groups=[
  {title:"日常财务",ids:["overview","income","spending","accounts","reminders"]},
  {title:"规划与资产",ids:["budget","investment","fundBuckets","goals","balance","cashflow","emergency"]},
  {title:"复盘与记录",ids:["statementImport","periodReview","weeklyChanges","reports","monthlyArchive","health","future"]},
  {title:"数据管理",ids:["cloudSync"]},
];
const icons:Record<string,ComponentType<{size?:number;strokeWidth?:number}>>={overview:LayoutDashboard,income:ArrowDownLeft,spending:ArrowUpRight,accounts:WalletCards,reminders:ReceiptText,budget:BookOpen,investment:ChartNoAxesCombined,fundBuckets:Target,goals:Target,balance:Landmark,cashflow:ChartNoAxesCombined,emergency:ShieldCheck,periodReview:ClipboardCheck,weeklyChanges:FolderClock,reports:ChartNoAxesCombined,monthlyArchive:Archive,cloudSync:HardDriveDownload,health:HeartPulse,future:Settings2};

export function SureSidebar({active,items,onNavigate,status,syncStatus}:{active:string;items:Array<{id:string;title:string}>;onNavigate:(id:string)=>void;status:string;syncStatus:string}){
  const [open,setOpen]=useState(false);
  return <>
    <button type="button" className="sure-mobile-menu icon-button" title="打开导航" aria-label="打开导航" aria-expanded={open} onClick={()=>setOpen(true)}><Menu size={20}/></button>
    {open&&<button type="button" className="sure-nav-backdrop" aria-label="关闭导航" onClick={()=>setOpen(false)}/>}
    <nav className={`side-nav sure-sidebar ${open?"is-open":""}`} aria-label="财务模块导航">
      <div className="brand"><span className="brand-mark"><WalletCards size={21}/></span><div><strong>个人财务</strong><small>Personal Finance</small></div><button className="icon-button sure-close-nav" title="关闭导航" aria-label="关闭导航" onClick={()=>setOpen(false)}><X size={18}/></button></div>
      <div className="sure-nav-scroll">{groups.map(group=><div className="sure-nav-group" key={group.title}><p>{group.title}</p>{group.ids.map(id=>{
        const Icon=icons[id]??Upload,title=id==="overview"?"总览":items.find(row=>row.id===id)?.title;
        return <button key={id} type="button" className={id===active?"active":""} aria-current={id===active?"page":undefined} onClick={()=>{onNavigate(id);setOpen(false);}}><Icon size={17} strokeWidth={1.7}/><span>{title}</span>{id==="periodReview"&&<span className="sure-nav-dot"/>}</button>;
      })}</div>)}</div>
      <footer className="sure-nav-footer"><div className="sure-local-state"><CircleCheck size={15}/><span title={status}>本机保存状态</span></div><div className="sure-profile"><span>P</span><div><strong>我的财务空间</strong><small title={syncStatus}>{syncStatus}</small></div></div></footer>
    </nav>
  </>;
}

export function SureHeader({title,badge,ready,onExport,onImport,onHistory}:{title:string;badge:string;ready:boolean;onExport:()=>void;onImport:()=>void;onHistory:()=>void}){
  return <header className="topbar sure-topbar"><div className="sure-breadcrumb"><PanelLeftClose size={17}/><span>我的空间</span><span>/</span><strong>{title}</strong></div><div className="sure-top-actions"><span className="sure-preview-badge">{badge}</span><button className="icon-button" type="button" title="导入本地备份" aria-label="导入本地备份" onClick={onImport}><Upload size={17}/></button><button className="icon-button" type="button" title="历史版本" aria-label="历史版本" onClick={onHistory}><History size={17}/></button><button className="icon-button" type="button" title="下载完整本地备份" aria-label="下载完整本地备份" disabled={!ready} onClick={onExport}><Download size={18}/></button></div></header>;
}

export function SurePageHeading({month,months,onMonthChange,onReview}:{month:string;months:Array<{id:string;label:string}>;onMonthChange:(id:string)=>void;onReview:()=>void}){
  return <div className="sure-page-heading"><div><div className="sure-eyebrow">PERSONAL FINANCE <span>我的账本</span></div><h1>我的财务总览</h1><p>咔皮记账 · 日常支出记录 / 周度复盘 · 小额支付汇总</p></div><div className="sure-heading-actions"><label className="sure-month-select"><CalendarDays size={16}/><select aria-label="总览账期" value={month} onChange={e=>onMonthChange(e.target.value)}>{months.map(row=><option key={row.id} value={row.id}>{row.label}账期</option>)}</select></label><button className="primary-button" onClick={onReview}><ClipboardCheck size={16}/> 周期复盘</button></div></div>;
}
