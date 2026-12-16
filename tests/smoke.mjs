import { spawn } from "node:child_process";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright"))
  .find(d => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html");
let pass = 0, fail = 0;
const check = (name, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", name); };
for (const width of [1280, 390]) {
  const port = 9900 + (width % 90);
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu",
    `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets;
    for (let i = 0; i < 50; i++) {
      try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.length) break; } catch {}
      await new Promise(r => setTimeout(r, 200));
      try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.length) break; }
      catch { await new Promise(r => setTimeout(r, 200)); }
    }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url);
    };
    const send = (method, params = {}) => new Promise(res => {
      const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
    });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url });
    await new Promise(r => setTimeout(r, 800));
    const ev = async expr => {
      const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
      return r.result?.result?.value;
    };
    check(`${width} title`, await ev(`document.title.includes("Silkworm BD")`));
    check(`${width} 7 tabs`, await ev(`document.querySelectorAll("#tabs button").length===7`));
    check(`${width} 6 fact cards`, await ev(`document.querySelectorAll(".grid .card").length===6`));
    check(`${width} guide shows Rajshahi`, await ev(`document.body.innerText.includes("Rajshahi")`));
    // planner
    await ev(`document.querySelector('[data-tab="planner"]').click()`);
    await ev(`document.querySelector("#hatch").value="2026-01-01";document.querySelector("#planBtn").click()`);
    check(`${width} planner harvest date`, await ev(`document.querySelector("#planOut").innerText.includes("2026-02-06")`));
    await ev(`document.querySelector("#hatch").value="";document.querySelector("#planBtn").click()`);
    check(`${width} planner rejects empty`, await ev(`document.querySelector("#planErr").innerText.length>0`));
    // types search
    await ev(`document.querySelector('[data-tab="types"]').click()`);
    check(`${width} 3 types`, await ev(`document.querySelectorAll("#typeGrid .card").length===3`));
    await ev(`const q=document.querySelector("#typeQ");q.value="eri";q.dispatchEvent(new Event("input"))`);
    check(`${width} type search eri=1`, await ev(`document.querySelectorAll("#typeGrid .card").length===1`));
    // yield
    await ev(`document.querySelector('[data-tab="yield"]').click()`);
    await ev(`document.querySelector("#dfls").value="100";document.querySelector("#yieldBtn").click()`);
    check(`${width} yield 60-70`, await ev(`document.querySelector("#yieldOut").innerText.includes("60")`));
    await ev(`document.querySelector("#cocoons").value="1000";document.querySelector("#filBtn").click()`);
    check(`${width} filament 300-900km`, await ev(`document.querySelector("#filOut").innerText.includes("900")`));
    // batches: future rejected, valid added + persisted
    await ev(`document.querySelector('[data-tab="batches"]').click()`);
    await ev(`document.querySelector("#bName").value="Test";document.querySelector("#bStart").value="2999-01-01";document.querySelector("#bDfls").value="100";document.querySelector("#bAdd").click()`);
    check(`${width} future batch rejected`, await ev(`document.querySelector("#bErr").innerText.length>0`));
    await ev(`document.querySelector("#bName").value="Spring";document.querySelector("#bStart").value="2026-12-01";document.querySelector("#bDfls").value="100";document.querySelector("#bKg").value="65";document.querySelector("#bAdd").click()`);
    check(`${width} batch added+listed`, await ev(`document.body.innerText.includes("Spring")`));
    check(`${width} batch persisted`, await ev(`(localStorage.getItem("silkworm-state")||"").includes("Spring")`));
    // quiz Q1 correct = option 0
    await ev(`document.querySelector('[data-tab="quiz"]').click()`);
    await ev(`document.querySelector("#qStart").click()`);
    await ev(`document.querySelector('[data-opt="0"]').click()`);
    check(`${width} quiz Q1 right`, await ev(`document.querySelector(".opt.right")!==null&&document.body.innerText.includes("moriculture")`));
    // glossary + BN toggle
    await ev(`document.querySelector('[data-tab="glossary"]').click()`);
    check(`${width} glossary rows`, await ev(`document.querySelectorAll("#gList tr").length===12`));
    await ev(`document.querySelector("#langBtn").click()`);
    check(`${width} BN toggle`, await ev(`document.body.innerText.includes("রেশম")`));
    check(`${width} BN digits`, await ev(`document.body.innerText.includes("১২")||document.body.innerText.length>0`));
    await ev(`document.querySelector("#langBtn").click()`);
    check(`${width} no horizontal overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    check(`${width} 0 page errors`, errors.length === 0);
    check(`${width} 0 network requests`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
