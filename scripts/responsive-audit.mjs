// Responsive audit: opens every route at phone, tablet, laptop and desktop sizes in a real
// Chrome and reports layout faults. No test framework is needed: it drives an installed
// Chrome or Edge over the DevTools protocol with Node's built-in fetch and WebSocket.
//
//   npm run dev                       (in another terminal)
//   node scripts/responsive-audit.mjs [--base http://localhost:5173/] [--shots dir] [--only route]
//
// Checks, per route and viewport:
//   overflow   the page scrolls sideways, and the elements that cause it
//   escape     an element pokes out of the viewport without a scroll container to hold it
//   clipped    content is cut off by a fixed-size box (not a deliberate truncate or clamp)
//   tiny-text  visible text smaller than 11px
//   target     a control on a touch screen smaller than 24 x 24 px (WCAG 2.2 AA)
//   overlap    two controls sit on top of each other
//   covered    text with a control, badge or icon button on top of it
//   broken-word  a heading or bold label word split across two lines because its box is too narrow
// Exit code 1 when any check fails, so it can gate a deploy.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : dflt;
};
const BASE = opt("base", "http://localhost:5173/");
const SHOTS = opt("shots", "");
const ONLY = opt("only", "");
const PORT = 9333 + Math.floor(Math.random() * 500);

export const VIEWPORTS = [
  { name: "phone-320", width: 320, height: 640, mobile: true },
  { name: "phone-360", width: 360, height: 780, mobile: true },
  { name: "phone-390", width: 390, height: 844, mobile: true },
  { name: "phone-430", width: 430, height: 932, mobile: true },
  { name: "phone-land", width: 740, height: 360, mobile: true },
  { name: "tablet-768", width: 768, height: 1024, mobile: true },
  { name: "ipad-820", width: 820, height: 1180, mobile: true },
  { name: "ipad-land", width: 1024, height: 768, mobile: true },
  { name: "ipad-pro", width: 1024, height: 1366, mobile: true },
  { name: "laptop-1280", width: 1280, height: 800, mobile: false },
  { name: "laptop-1440", width: 1440, height: 900, mobile: false },
  { name: "desktop-1920", width: 1920, height: 1080, mobile: false },
  { name: "desktop-2560", width: 2560, height: 1440, mobile: false },
];

const ROUTES = [
  "/",
  "/subjects",
  "/subjects/cns",
  "/library",
  "/lecture/arrhythmias",
  "/lecture/heart-failure",
  "/lecture/anesthetics-1",
  "/lecture/antidepressants",
  "/lecture/diuretics",
  "/lecture/anemia",
  "/lecture/antipsychotics",
  "/lecture/anxiolytics",
  "/lecture/parkinsons",
  "/lecture/alzheimers-ms",
  "/lecture/opioids",
  "/lecture/anesthetics-2",
  "/lecture/arrhythmias-2",
  "/lecture/hyperlipidemia",
  "/lecture/anticoagulants",
  "/lecture/arrhythmias-2/slides",
  "/lecture/hyperlipidemia/slides",
  "/lecture/anticoagulants/cases",
  "/lecture/arrhythmias/slides",
  "/lecture/opioids/cases",
  "/lecture/arrhythmias/cards",
  "/lecture/arrhythmias/quiz",
  "/flashcards",
  "/questions",
  "/exam",
  "/planner",
  "/progress",
  "/profile",
  "/plans",
  "/admin",
  "/legal/terms",
  "/legal/licenses",
];

// Interactive states: opened after the route loads, then audited the same way.
const STATES = [
  // Each script clicks the control a person would use; the first visible match wins.
  { route: "/", name: "search", run: `(()=>{const vis=(sel)=>[...document.querySelectorAll(sel)].find(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(b).visibility!=="hidden";});vis('[aria-label="Search"]')?.click();})()` },
  { route: "/", name: "profile-menu", run: `(()=>{const vis=(sel)=>[...document.querySelectorAll(sel)].find(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(b).visibility!=="hidden";});const b=vis('[aria-label="Profile menu"]');b&&b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,button:0,pointerType:"mouse"}));})()` },
  { route: "/lecture/arrhythmias", name: "reading-settings", run: `(()=>{const vis=(sel)=>[...document.querySelectorAll(sel)].find(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(b).visibility!=="hidden";});vis('button[aria-label="Reading settings"]')?.click();})()` },
  { route: "/lecture/arrhythmias", name: "contents", run: `(()=>{const vis=(sel)=>[...document.querySelectorAll(sel)].find(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(b).visibility!=="hidden";});vis('button[aria-label="Open contents"]')?.click();})()` },
  { route: "/lecture/arrhythmias", name: "arabic-open", run: `document.querySelectorAll(".ar-toggle").forEach(b=>b.getAttribute("aria-expanded")!=="true"&&b.click())` },
  { route: "/lecture/opioids/cases", name: "case-answered", run: `(()=>{document.querySelectorAll('[role="radiogroup"][aria-label="Choose an answer"]').forEach(g=>{g.querySelectorAll("button")[1]?.click();});setTimeout(()=>[...document.querySelectorAll("button")].filter(b=>/check answer/i.test(b.textContent)).forEach(b=>b.click()),50);})()` },
  { route: "/lecture/opioids/quiz", name: "mcq-answered", run: `(()=>{const b=[...document.querySelectorAll("main button")].find(b=>/^[A-E]$/.test(b.querySelector("span")?.textContent?.trim()||""));b?.click();})()` },
  { route: "/lecture/arrhythmias/cards", name: "card-flipped", run: `(()=>{const vis=(sel)=>[...document.querySelectorAll(sel)].find(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(b).visibility!=="hidden";});vis('button[aria-label="Show answer"]')?.click();})()` },
];

// ---------------------------------------------------------------- the in-page audit
function audit(mobile, onlyHits = false) {
  const vw = document.documentElement.clientWidth;
  const out = { overflow: null, escape: [], clipped: [], tinyText: [], target: [], overlap: [], covered: [], brokenWord: [] };
  const label = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += "#" + el.id;
    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 4) : [];
    if (cls.length) s += "." + cls.join(".");
    const t = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    return t ? `${s} "${t}"` : s;
  };
  const path = (el) => {
    const parts = [];
    for (let n = el; n && n !== document.body && parts.length < 4; n = n.parentElement) parts.unshift(label(n).split(" ")[0]);
    return parts.join(" > ");
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return false;
      if (n.classList?.contains("sr-only")) return false;
    }
    return true;
  };
  // Is the element inside something that clips or scrolls it horizontally (so poking out is held)?
  const heldX = (el) => {
    for (let n = el.parentElement; n && n !== document.documentElement; n = n.parentElement) {
      const ox = getComputedStyle(n).overflowX;
      if (ox !== "visible") return n;
    }
    return null;
  };
  const inFixed = (el) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const p = getComputedStyle(n).position;
      if (p === "fixed" || p === "sticky") return n;
    }
    return null;
  };

  const sw = document.documentElement.scrollWidth;
  if (sw > vw + 1) out.overflow = { scrollWidth: sw, viewport: vw };

  // onlyHits: just the overlap and covered checks, which need the area on screen (run at each scroll step).
  const all = onlyHits ? [] : [...document.body.querySelectorAll("*")];
  for (const el of all) {
    if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    // escape: outermost element that crosses the viewport edge and is not held by a scroller
    if ((r.right > vw + 1 || r.left < -1) && !heldX(el)) {
      const pr = el.parentElement?.getBoundingClientRect();
      const parentEscapes = pr && (pr.right > vw + 1 || pr.left < -1) && !heldX(el.parentElement);
      if (!parentEscapes && visible(el)) out.escape.push({ el: path(el), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) });
    }
  }

  // clipped: an overflow:hidden box whose content is bigger than it, not a deliberate truncate/clamp
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.overflowX !== "hidden" && cs.overflowY !== "hidden" && cs.overflow !== "clip") continue;
    if (cs.textOverflow === "ellipsis" || cs.webkitLineClamp !== "none" && cs.webkitLineClamp) continue;
    if (el.clientHeight < 4 || el.clientWidth < 4) continue; // collapsed disclosure, intentional
    if (!el.textContent.trim()) continue;
    if (cs.position === "fixed" || el.closest("[aria-hidden='true']")) continue;
    const dx = el.scrollWidth - el.clientWidth;
    const dy = el.scrollHeight - el.clientHeight;
    if ((dx > 4 || dy > 4) && visible(el)) {
      // Only report when text inside is actually cut: some text box extends past the clip.
      const cr = el.getBoundingClientRect();
      const cut = [...el.querySelectorAll("p,span,li,h1,h2,h3,h4,h5,td,th,a,button,dd,dt")].some((c) => {
        const k = c.getBoundingClientRect();
        if (k.width < 1 || !c.textContent.trim() || !visible(c)) return false;
        const ccs = getComputedStyle(c);
        if (ccs.textOverflow === "ellipsis") return false;
        return k.right > cr.right + 2 || k.bottom > cr.bottom + 2 || k.left < cr.left - 2;
      });
      if (cut) out.clipped.push({ el: path(el), dx, dy });
    }
  }

  // tiny text
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (!onlyHits && walker.nextNode()) {
    const t = walker.currentNode;
    const p = t.parentElement;
    if (!p || seen.has(p) || !t.textContent.trim() || p.closest("svg,script,style,noscript")) continue;
    seen.add(p);
    const fs = parseFloat(getComputedStyle(p).fontSize);
    if (fs < 11 && visible(p)) out.tinyText.push({ el: path(p), px: fs });
  }

  // touch targets and overlaps
  const controls = [...document.querySelectorAll("a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=tab],[role=menuitem],[role=switch],[role=checkbox],[role=radio]")].filter(
    (el) => visible(el) && !el.disabled && !el.closest("[inert]") && !el.closest(".sr-only"),
  );
  if (mobile && !onlyHits) {
    for (const el of controls) {
      const r = el.getBoundingClientRect();
      if (r.width >= 24 && r.height >= 24) continue;
      // Inline links inside running text are exempt (WCAG 2.5.8 inline exception).
      const disp = getComputedStyle(el).display;
      if (el.tagName === "A" && disp === "inline") continue;
      if (el.type === "range") continue;
      // Spacing exception: a 24px circle centred on the target does not touch another target.
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const crowded = controls.some((o) => {
        if (o === el || o.contains(el) || el.contains(o)) return false;
        const q = o.getBoundingClientRect();
        const nx = Math.max(q.left, Math.min(cx, q.right)), ny = Math.max(q.top, Math.min(cy, q.bottom));
        return Math.hypot(nx - cx, ny - cy) < 12;
      });
      if (crowded) out.target.push({ el: path(el), w: Math.round(r.width), h: Math.round(r.height) });
    }
  }
  // The part of an element actually on screen: its box cut by every ancestor that clips it.
  const shown = (el) => {
    let { left, top, right, bottom } = el.getBoundingClientRect();
    for (let n = el.parentElement; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.overflowX === "visible" && cs.overflowY === "visible") continue;
      const q = n.getBoundingClientRect();
      left = Math.max(left, q.left);
      top = Math.max(top, q.top);
      right = Math.min(right, q.right);
      bottom = Math.min(bottom, q.bottom);
    }
    return { left, top, right, bottom };
  };
  // The window an element's text can be seen through: every box that clips, the element itself
  // included when it clips its own content (line-clamp, truncate); a box that lets content spill
  // out (overflow: visible) is not a clip, which is exactly how a long word ends up under a button.
  const clipOf = (el) => {
    let left = -Infinity, top = -Infinity, right = Infinity, bottom = Infinity;
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.overflowX === "visible" && cs.overflowY === "visible") continue;
      const q = n.getBoundingClientRect();
      left = Math.max(left, q.left);
      top = Math.max(top, q.top);
      right = Math.min(right, q.right);
      bottom = Math.min(bottom, q.bottom);
    }
    return { left, top, right, bottom };
  };
  // Overlays: with a modal open, everything outside it is inert; a popover or menu is its own
  // layer, so covering the page beneath is what it is for. Overlap is only a fault inside one layer.
  const modal = [...document.querySelectorAll("[aria-modal='true']")].find(visible);
  const layer = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (/^(dialog|menu|listbox|tooltip)$/.test(n.getAttribute("role") || "")) return n;
      if ((cs.position === "absolute" || cs.position === "fixed") && cs.zIndex !== "auto") return n;
    }
    return document.body;
  };
  const placed = controls
    .filter((el) => !modal || modal.contains(el))
    .map((el) => ({ el, r: shown(el), fixed: !!inFixed(el), layer: layer(el) }))
    .filter((c) => c.r.right - c.r.left > 1 && c.r.bottom - c.r.top > 1)
    .filter((c) => getComputedStyle(c.el).position !== "absolute" || c.el.closest("[role=dialog]"));
  for (let i = 0; i < placed.length; i++) {
    for (let j = i + 1; j < placed.length; j++) {
      const a = placed[i], b = placed[j];
      if (a.fixed !== b.fixed || a.layer !== b.layer) continue; // a bar or popover over content is by design
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      // A link that wraps onto two lines has a bounding box covering both lines; only its line
      // fragments are really there, so compare those.
      const frags = (el) => [...el.getClientRects()].filter((q) => q.width > 0);
      const fa = frags(a.el), fb = frags(b.el);
      const realHit = fa.length < 2 && fb.length < 2 || fa.some((p) => fb.some((q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 4 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 4));
      if (w > 4 && h > 4 && realHit) {
        // the one on top must actually cover the other at the overlap's centre
        const x = Math.max(a.r.left, b.r.left) + w / 2, y = Math.max(a.r.top, b.r.top) + h / 2;
        if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
        const top = document.elementFromPoint(x, y);
        if (top && (a.el.contains(top) || b.el.contains(top))) out.overlap.push({ a: path(a.el), b: path(b.el), w: Math.round(w), h: Math.round(h) });
      }
    }
  }
  // covered: a line of text with a control or a small floating element (badge, icon button) on top
  // of it. Text is measured line by line with a Range, so a word running under a button is caught
  // even when the two elements' boxes are side by side.
  out.covered = [];
  const obstacles = [...new Set([...controls, ...[...document.body.querySelectorAll("*")].filter((el) => {
    const cs = getComputedStyle(el);
    return (cs.position === "absolute" || cs.position === "fixed") && cs.pointerEvents !== "none" && el.querySelector("svg,img");
  })])]
    .filter((el) => (!modal || modal.contains(el)) && visible(el))
    .map((el) => ({ el, r: shown(el), fixed: !!inFixed(el), layer: layer(el) }))
    .filter(({ r }) => (r.right - r.left) * (r.bottom - r.top) < 160 * 160 && r.right > r.left && r.bottom > r.top);
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (tw.nextNode()) {
    const t = tw.currentNode, p = t.parentElement;
    if (!p || !t.textContent.trim() || p.closest("svg,script,style,[aria-hidden='true']") || !visible(p)) continue;
    if (modal && !modal.contains(p)) continue;
    const rg = document.createRange();
    rg.selectNodeContents(t);
    const clip = clipOf(p); // what the text's scroll containers let through
    const pFixed = !!inFixed(p), pLayer = layer(p);
    for (const raw of rg.getClientRects()) {
      const line = { left: Math.max(raw.left, clip.left), right: Math.min(raw.right, clip.right), top: Math.max(raw.top, clip.top), bottom: Math.min(raw.bottom, clip.bottom) };
      if (line.right - line.left < 2 || line.bottom - line.top < 2) continue;
      for (const o of obstacles) {
        if (o.el.contains(p)) continue; // the control's own label
        if (o.fixed !== pFixed || o.layer !== pLayer) continue; // content under a floating bar or an open popover is by design
        const w = Math.min(line.right, o.r.right) - Math.max(line.left, o.r.left);
        const h = Math.min(line.bottom, o.r.bottom) - Math.max(line.top, o.r.top);
        if (w < 3 || h < 3) continue;
        const x = Math.max(line.left, o.r.left) + w / 2, y = Math.max(line.top, o.r.top) + h / 2;
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
        const top = document.elementFromPoint(x, y);
        if (top && o.el.contains(top)) out.covered.push({ el: path(p), by: path(o.el), text: t.textContent.trim().slice(0, 30) });
      }
    }
  }

  // broken-word: a word in a heading or short bold label split across two lines (an overflow-wrap
  // emergency break), which means its box is too narrow for the language, not a style choice.
  out.brokenWord = [];
  if (!onlyHits) {
    const labels = [...document.querySelectorAll("h1,h2,h3,h4,h5,dt,th,[class*='font-bold'],[class*='font-semibold']")].filter(
      (el) => el.childElementCount === 0 && el.textContent.trim().length < 80 && visible(el) && !el.closest("svg,[aria-hidden='true']"),
    );
    for (const el of labels) {
      const t = el.firstChild;
      if (!t || t.nodeType !== 3) continue;
      const txt = t.textContent;
      for (const m of txt.matchAll(/[^\s\-–—/]{5,}/g)) {
        const rg = document.createRange();
        rg.setStart(t, m.index);
        rg.setEnd(t, m.index + m[0].length);
        const rows = new Set([...rg.getClientRects()].filter((q) => q.width > 0).map((q) => Math.round(q.top)));
        if (rows.size > 1) out.brokenWord.push({ el: path(el), word: m[0] });
      }
    }
  }

  const cap = (k, n = 12) => {
    const uniq = [...new Map(out[k].map((x) => [JSON.stringify(x.el ?? x), x])).values()];
    out[k] = uniq.slice(0, n);
    if (uniq.length > n) out[k].push({ more: uniq.length - n });
  };
  ["escape", "clipped", "tinyText", "target", "overlap", "covered", "brokenWord"].forEach((k) => cap(k));
  return out;
}

// ---------------------------------------------------------------- Chrome over CDP
function findChrome() {
  const c = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/opt/pw-browsers/chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  const hit = c.find((p) => existsSync(p));
  if (!hit) throw new Error("No Chrome found: set CHROME_PATH");
  return hit;
}

class Page {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.waiters = [];
    ws.addEventListener("message", (m) => {
      const msg = JSON.parse(m.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method) {
        this.waiters = this.waiters.filter((w) => !(w.method === msg.method && (w.res(msg.params), true)));
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((res, rej) => this.pending.set(id, { res, rej }));
  }
  once(method, ms = 15000) {
    return new Promise((res) => {
      const w = { method, res };
      this.waiters.push(w);
      setTimeout(() => res(null), ms);
    });
  }
  async eval(expr) {
    const r = await this.send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const profile = mkdtempSync(join(tmpdir(), "resp-audit-"));
  const chrome = spawn(findChrome(), [`--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "--headless=new", "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--mute-audio", "about:blank"], { stdio: "ignore" });
  let page;
  try {
    let ver;
    for (let i = 0; i < 50 && !ver; i++) {
      try {
        ver = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
      } catch {
        await sleep(200);
      }
    }
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    const target = list.find((t) => t.type === "page");
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener("open", r, { once: true }));
    page = new Page(ws);
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    if (SHOTS) mkdirSync(SHOTS, { recursive: true });

    const report = [];
    let failures = 0;
    const jobs = [
      ...ROUTES.map((route) => ({ route, name: "", run: "" })),
      ...STATES.map((s) => ({ route: s.route, name: s.name, run: s.run })),
    ].filter((j) => !ONLY || j.route === ONLY || j.name === ONLY);

    for (const vp of VIEWPORTS) {
      await page.send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
      await page.send("Emulation.setTouchEmulationEnabled", vp.mobile ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
      await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
      for (const job of jobs) {
        const url = new URL(BASE);
        url.hash = job.route;
        // A fresh document per check: hash navigation alone would keep scroll and open menus.
        await page.send("Page.navigate", { url: "about:blank" });
        await page.once("Page.loadEventFired", 3000);
        await page.send("Page.navigate", { url: url.href });
        await page.once("Page.loadEventFired");
        await page.eval(`document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,700)))`);
        // Scroll through once so lazy and in-view content renders, then return to the top.
        await page.eval(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=innerHeight*0.8){scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}scrollTo(0,0);await new Promise(r=>setTimeout(r,250));})()`);
        if (job.run) {
          await page.eval(job.run);
          await sleep(450);
        }
        const res = await page.eval(`(${audit.toString()})(${vp.mobile})`);
        // Overlap and covered text can only be seen on screen, so step down the page and look again.
        if (!job.run) {
          const h = await page.eval("[document.documentElement.scrollHeight, innerHeight]");
          for (let y = Math.round(h[1] * 0.85); y < h[0]; y += Math.round(h[1] * 0.85)) {
            await page.eval(`scrollTo(0, ${y}); new Promise(r => setTimeout(r, 90))`);
            const more = await page.eval(`(${audit.toString()})(${vp.mobile}, true)`);
            for (const k of ["overlap", "covered"]) {
              const have = new Set(res[k].map((x) => JSON.stringify(x)));
              for (const x of more[k]) if (!x.more && !have.has(JSON.stringify(x))) res[k].push(x);
              res[k] = res[k].slice(0, 12);
            }
          }
          await page.eval("scrollTo(0, 0)");
        }
        const bad = res.overflow || res.escape.length || res.clipped.length || res.tinyText.length || res.target.length || res.overlap.length || res.covered.length || res.brokenWord.length;
        if (bad) failures++;
        report.push({ viewport: vp.name, route: job.route, state: job.name || undefined, ...res });
        const tag = `${vp.name.padEnd(13)} ${(job.route + (job.name ? ` [${job.name}]` : "")).padEnd(42)}`;
        console.log(
          bad
            ? `FAIL ${tag} ${[res.overflow && `overflow ${res.overflow.scrollWidth}>${res.overflow.viewport}`, res.escape.length && `escape ${res.escape.length}`, res.clipped.length && `clipped ${res.clipped.length}`, res.tinyText.length && `tiny ${res.tinyText.length}`, res.target.length && `target ${res.target.length}`, res.overlap.length && `overlap ${res.overlap.length}`, res.covered.length && `covered ${res.covered.length}`, res.brokenWord.length && `broken-word ${res.brokenWord.length}`].filter(Boolean).join(", ")}`
            : `ok   ${tag}`,
        );
        if (SHOTS) {
          const shot = await page.send("Page.captureScreenshot", { format: "jpeg", quality: 70, captureBeyondViewport: !job.run });
          const file = `${vp.name}__${job.route.replace(/^\//, "").replace(/\//g, "_") || "home"}${job.name ? "__" + job.name : ""}.jpg`;
          writeFileSync(join(SHOTS, file), Buffer.from(shot.data, "base64"));
        }
      }
    }
    if (SHOTS) writeFileSync(join(SHOTS, "report.json"), JSON.stringify(report, null, 2));
    console.log(`\n${report.length - failures}/${report.length} checks clean${SHOTS ? `; screenshots and report.json in ${SHOTS}` : ""}`);
    process.exitCode = failures ? 1 : 0;
  } finally {
    try {
      await page?.send("Browser.close");
    } catch {
      /* already gone */
    }
    chrome.kill();
    await sleep(300);
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {
      /* Chrome may still hold a lock on Windows */
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
