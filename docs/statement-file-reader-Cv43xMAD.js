//#region app/statement-file-reader.ts
async function e(e) {
	if (!/\.(xlsx|xls|csv)$/i.test(e.name)) throw Error("请选择 Excel 或 CSV 流水文件。");
	if (e.size > 10 * 1024 * 1024) throw Error("单个文件不能超过 10 MB，请分批导出。");
	let t = await e.arrayBuffer(), n = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", t))).map((e) => e.toString(16).padStart(2, "0")).join("");
	return new Promise((r, i) => {
		let a = new Worker(new URL(
			/* @vite-ignore */
			"" + new URL("assets/statement-reader.worker-CxrgcgFr.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" }), o = () => {
			clearTimeout(s), a.terminate();
		}, s = setTimeout(() => {
			o(), i(/* @__PURE__ */ Error("文件解析超时，请缩小导出日期范围后再试。"));
		}, 2e4);
		a.onerror = () => {
			o(), i(/* @__PURE__ */ Error("无法读取文件，请检查文件是否加密或损坏。"));
		}, a.onmessage = (e) => {
			o(), e.data.error ? i(Error(e.data.error)) : r(e.data.sheets);
		}, a.postMessage({
			buffer: t,
			fileName: e.name,
			hash: n
		}, [t]);
	});
}
//#endregion
export { e as readFileInWorker };
