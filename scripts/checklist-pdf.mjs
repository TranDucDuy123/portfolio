// Dựng public/tai-lieu/duyweb-checklist.pdf từ src/data/resources.ts. Sửa checklist xong thì chạy lại:
//   npx tsx scripts/checklist-pdf.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resourceChecklists } from "../src/data/resources.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/tai-lieu/duyweb-checklist.pdf");
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const logo = pathToFileURL(path.join(root, "public/brand/duyweb-lockup-horizontal-light.svg")).href;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const pages = resourceChecklists.map((c, i) => `<section>
  <header><img src="${logo}" alt="Duy Web"><span>Checklist ${i + 1}/${resourceChecklists.length}</span></header>
  <h1>${esc(c.title.replace(/^Checklist /, ""))}</h1>
  <p class="d">${esc(c.description)}</p>
  <ol>${c.items.map((it) => `<li><i></i><div><b>${esc(it.category)}</b><p>${esc(it.text)}</p></div></li>`).join("")}</ol>
  <div class="s"><p>Đạt: ______ / ${c.items.length}</p><p>Việc sửa trước: ______________________</p></div>
  <footer>duyweb.info.vn/resources<span>Zalo Đức Duy: 0938.415.218</span></footer>
</section>`).join("");

const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>Checklist website và tài sản số - Duy Web</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=block">
<style>@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font:400 11.5pt/1.45 "Be Vietnam Pro",sans-serif;color:#141414}
section{width:210mm;height:296.5mm;padding:16mm 18mm;display:flex;flex-direction:column;break-after:page;border-top:3mm solid #BC0202}section:last-child{break-after:auto}
header{display:flex;justify-content:space-between;align-items:center;font-size:10pt;color:#555}header img{height:11mm}
h1{font-weight:800;font-size:23pt;line-height:1.25;margin-top:8mm}.d{margin-top:3mm;color:#444}
ol{list-style:none;margin-top:6mm}li{display:flex;gap:5mm;padding:3mm 0;border-top:.3mm solid #ddd}li i{flex:none;width:6mm;height:6mm;border:.5mm solid #141414;border-radius:1mm;margin-top:1mm}li b{font-weight:600;font-size:10pt;color:#BC0202}
.s{display:flex;justify-content:space-between;margin-top:6mm;padding:5mm;background:#F5F2F1;border-radius:2mm;font-weight:600;white-space:nowrap}
footer{margin-top:auto;display:flex;justify-content:space-between;font-size:10pt;color:#555}</style>${pages}</html>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "checklist-"));
const file = path.join(tmp, "in.html");
fs.writeFileSync(file, html);
execFileSync(edge, ["--headless", "--disable-gpu", `--user-data-dir=${path.join(tmp, "p")}`, "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${out}`, pathToFileURL(file).href], { stdio: "ignore", timeout: 50000 });
console.log(out, Math.round(fs.statSync(out).size / 1024) + " KB");
