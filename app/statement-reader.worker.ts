import {read,utils} from "xlsx";
import {detectImportHeader} from "./statement-import-format";

self.onmessage=event=>{
  try {
    const {buffer,fileName,hash}=event.data;
    let input: string|ArrayBuffer=buffer;
    if(/\.csv$/i.test(fileName)){
      try {input=new TextDecoder("utf-8",{fatal:true}).decode(buffer);}catch {input=new TextDecoder("gb18030").decode(buffer);}
    }
    const workbook=read(input,{type:typeof input==="string"?"string":"array",raw:true,cellDates:true,cellFormula:false,cellHTML:false,sheetRows:5002,dateNF:"yyyy-mm-dd"});
    if(workbook.SheetNames.length>20)throw new Error("工作表超过 20 个，请仅保留需要导入的流水表。");
    let count=0;
    const sheets=workbook.SheetNames.flatMap((name,index)=>{
      const sheet=workbook.Sheets[name];
      const range=utils.decode_range(sheet["!fullref"]??sheet["!ref"]??"A1");
      if(range.e.r>5000 || range.e.c>79)throw new Error("单表最多 5000 行、80 列，请分批导出。");
      const rows=utils.sheet_to_json<unknown[]>(sheet,{header:1,raw:true,defval:"",blankrows:true}).map(row=>row.map(value=>{
        const text=value instanceof Date?value.toISOString().slice(0,10):String(value);
        if(text.length>20000)throw new Error("单个字段内容过长，请核对文件格式；未截断导入。");
        return text;
      }));
      count+=rows.length;
      if(count>5000)throw new Error("单个文件最多 5000 行，请分批导出。");
      if(!rows.some(row=>row.some(Boolean)))return [];
      const {headerRow,mapping}=detectImportHeader(rows);
      return [{id:`${hash}:${index}`,fileName,fileHash:hash,sheetName:name,rows,headerRow,mapping,accountId:""}];
    });
    if(!sheets.length)throw new Error("文件中没有可读取的数据。");
    self.postMessage({sheets});
  } catch(error){self.postMessage({error:error instanceof Error?error.message:"文件解析失败"});}
};
