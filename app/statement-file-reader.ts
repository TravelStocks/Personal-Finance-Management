import type {ImportSheet} from "./statement-import-types";

export async function readFileInWorker(file:File):Promise<ImportSheet[]> {
  if(!/\.(xlsx|xls|csv)$/i.test(file.name)) throw new Error("请选择 Excel 或 CSV 流水文件。");
  if(file.size>10*1024*1024) throw new Error("单个文件不能超过 10 MB，请分批导出。");
  const buffer=await file.arrayBuffer();
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",buffer))).map(n=>n.toString(16).padStart(2,"0")).join("");
  return new Promise((resolve,reject)=>{
    const worker=new Worker(new URL("./statement-reader.worker.ts",import.meta.url),{type:"module"});
    const finish=()=>{clearTimeout(timeout);worker.terminate();};
    const timeout=setTimeout(()=>{finish();reject(new Error("文件解析超时，请缩小导出日期范围后再试。"));},20000);
    worker.onerror=()=>{finish();reject(new Error("无法读取文件，请检查文件是否加密或损坏。"));};
    worker.onmessage=event=>{finish();event.data.error?reject(new Error(event.data.error)):resolve(event.data.sheets);};
    worker.postMessage({buffer,fileName:file.name,hash},[buffer]);
  });
}
