#!/usr/bin/env node
// Checks the 18 motion details of MOTION.md on a page, by driving it in headless Chrome and measuring what moves.
// No dependencies: Node 22 or newer and Google Chrome. Run:
//   node motion-test.mjs examples/motion-before.html     (expect almost everything to fail)
//   node motion-test.mjs examples/motion-after.html      (expect everything to pass)
// The page must use the element ids of examples/motion-before.html.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const FILE = resolve(process.argv[2] || 'examples/motion-after.html');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9334;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), 'motion-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

// Helpers that run inside the page.
const LIB = `
  window.T = {
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    $: (s) => document.querySelector(s),
    $$: (s) => [...document.querySelectorAll(s)],
    rect: (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; },
    // sample fn every dt ms, n times
    sample: async (fn, n, dt) => { const out = []; for (let i = 0; i < n; i++) { out.push(fn()); await T.sleep(dt); } return out; },
    distinct: (a, eps = 0.5) => a.filter((v, i) => a.findIndex((w) => Math.abs(w - v) <= eps) === i).length,
    anims: (root) => document.getAnimations().filter((a) => { const t = a.effect && a.effect.target; return t && root && (root === t || root.contains(t)); }),
    vt: () => document.getAnimations().some((a) => a.effect && a.effect.pseudoElement && a.effect.pseudoElement.includes('view-transition')),
    tx: (el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41,
    type: (el, text) => { el.focus(); el.value = text; el.dispatchEvent(new Event('input', { bubbles: true })); },
    visible: (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; },
  };
`;

// Each test: { n, name, run: page-side async expression returning { pass, note } }, optional node-side `mouse`.
const TESTS = [
  { n: 1, name: 'Skeleton loading', run: `(async () => {
      T.$('#inbox-reload').click(); await T.sleep(350);
      const box = T.$('#inbox'), h0 = T.rect(box).h;
      const sk = T.$$('#inbox *').filter((e) => T.visible(e) && !e.closest('#inbox-list') && (/skel|shimmer|placeholder|sk-|sk_/i.test(e.className + '') || (e.closest('[class*=skel]') && e.children.length === 0 && !e.textContent.trim())));
      const looping = T.anims(box).filter((a) => a.effect.getComputedTiming().iterations === Infinity).length;
      const spinnerOnly = T.$('#inbox-loading') && T.visible(T.$('#inbox-loading')) && sk.length === 0;
      await T.sleep(1500); const h1 = T.rect(box).h, rows = T.$$('#inbox .inbox-row').filter(T.visible).length;
      const pass = sk.length >= 3 && looping > 0 && !spinnerOnly && Math.abs(h1 - h0) <= 4 && rows >= 3;
      return { pass, note: 'placeholders ' + sk.length + ', shimmer loops ' + looping + ', height ' + Math.round(h0) + ' then ' + Math.round(h1) + ', rows ' + rows };
    })()` },
  { n: 2, name: 'Shared elements', run: `(async () => {
      const th = T.$('#trip-0 .trip-thumb'); th.scrollIntoView({ block: 'center' }); await T.sleep(100);
      const named = getComputedStyle(th).viewTransitionName && getComputedStyle(th).viewTransitionName !== 'none';
      const r0 = T.rect(th); T.$('#trip-0').click();
      const s = await T.sample(() => { const h = T.$('#trip-hero'); return { vt: T.vt(), w: h && T.visible(h) ? T.rect(h).w : 0, any: document.getAnimations().length }; }, 8, 40);
      await T.sleep(500); const hero = T.$('#trip-hero'), r1 = T.rect(hero);
      const usedVT = s.some((x) => x.vt), mid = s.some((x) => x.w > r0.w + 8 && x.w < r1.w - 8);
      return { pass: T.visible(hero) && (usedVT || mid), note: (usedVT ? 'view transition ran' : mid ? 'hero grew through intermediate sizes' : 'no travel seen') + (named ? ', thumbnail is named' : '') };
    })()` },
  { n: 3, name: 'Scroll reveals', run: `(async () => {
      scrollTo(0, 0); await T.sleep(200);
      const cards = T.$$('.feature-card'), c = cards[0];
      const before = { o: +getComputedStyle(c).opacity, t: getComputedStyle(c).transform };
      c.scrollIntoView({ block: 'center' });
      const s = await T.sample(() => +getComputedStyle(c).opacity, 10, 50); await T.sleep(500);
      const after = +getComputedStyle(c).opacity;
      scrollTo(0, 0); await T.sleep(300); c.scrollIntoView({ block: 'center' }); await T.sleep(60);
      const replay = +getComputedStyle(c).opacity < 0.9;
      const hiddenBefore = before.o < 0.5 || before.t !== 'none';
      return { pass: hiddenBefore && after > 0.99 && !replay, note: 'opacity ' + before.o + ' before, ' + after + ' after, ' + T.distinct(s, 0.02) + ' steps' + (replay ? ', replays on the way back' : '') };
    })()` },
  { n: 4, name: 'Morphing icons', run: `(async () => {
      const b = T.$('#menu-btn'); b.scrollIntoView(); const kids0 = b.querySelectorAll('*').length;
      const vis = () => [...b.querySelectorAll('svg')].filter((v) => getComputedStyle(v).display !== 'none'); const v0 = vis();
      b.click(); const s = await T.sample(() => T.anims(b).length, 6, 35); await T.sleep(400);
      const v1 = vis(), hiddenSwap = v0.length !== v1.length || v0.some((v, i) => v !== v1[i]);
      const pass = Math.max(...s) > 0 && b.getAttribute('aria-expanded') === 'true' && !hiddenSwap;
      return { pass, note: 'running animations inside the button: ' + Math.max(...s) + (hiddenSwap ? ', still swaps two SVGs' : '') + ', aria-expanded ' + b.getAttribute('aria-expanded') };
    })()` },
  { n: 5, name: 'Animated accordions', run: `(async () => {
      const q = T.$('#faq-q-0'), next = T.$('#faq-q-1'); q.scrollIntoView({ block: 'center' }); await T.sleep(100);
      const y0 = T.rect(next).y; q.click();
      const s = await T.sample(() => T.rect(next).y, 12, 30); await T.sleep(300); const y1 = T.rect(next).y;
      const mid = s.filter((y) => y > y0 + 2 && y < y1 - 2).length;
      return { pass: y1 - y0 > 20 && mid >= 2 && q.getAttribute('aria-expanded') === 'true', note: 'next row moved ' + Math.round(y1 - y0) + ' px through ' + mid + ' in-between positions' };
    })()` },
  { n: 6, name: 'Stacked toasts', run: `(async () => {
      const b = T.$('#toast-btn'); b.scrollIntoView({ block: 'center' });
      for (let i = 0; i < 3; i++) { b.click(); await T.sleep(180); }
      await T.sleep(700);
      const ts = T.$$('#toast-region .toast').filter(T.visible), rs = ts.map(T.rect);
      const tops = T.distinct(rs.map((r) => Math.round(r.y)), 3), widths = T.distinct(rs.map((r) => Math.round(r.w)), 2);
      return { pass: ts.length === 3 && tops === 3, note: ts.length + ' toasts at ' + tops + ' different heights, ' + widths + ' different widths' };
    })()` },
  { n: 7, name: 'Hover lift', mouse: '#price-1', run: `(async () => {
      const c = T.$('#price-1'); await T.sleep(1000);   // let any scroll reveal on the card finish first
      const m = new DOMMatrixReadOnly(getComputedStyle(c).transform), hov = c.matches(':hover');
      const ps = ['::after', '::before'].map((p) => getComputedStyle(c, p)).find((x) => x.boxShadow !== 'none' && +x.opacity > 0.5);
      const sh = getComputedStyle(c).boxShadow !== 'none' ? getComputedStyle(c).boxShadow : ps ? ps.boxShadow : 'none';
      const media = [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((r) => r.media && /hover:\\s*hover/.test(r.media.mediaText)); } catch { return false; } });
      return { pass: m.m42 < -1 && sh !== 'none', note: 'moved ' + m.m42.toFixed(1) + ' px on hover, shadow ' + (sh !== 'none') + ', inside a hover media query ' + media + (hov ? '' : ' (the test pointer did not register as hovering)') };
    })()` },
  { n: 8, name: 'Typing indicators', run: `(async () => {
      const log = T.$('#chat-log'); log.scrollIntoView({ block: 'center' });
      T.type(T.$('#chat-input'), 'How do I export my notes?'); T.$('#chat-send').click(); await T.sleep(450);
      const chat = log.parentElement, loops = T.anims(chat).filter((a) => a.effect.getComputedTiming().iterations === Infinity).length;
      const el = T.$$('#chat-log *').some((e) => /typing|dots|indicator/i.test(e.className + ''));
      const streaming = T.$$('#chat-log .msg.assistant').some((m) => m.textContent.trim().length > 0 && !/typing/i.test(m.className));
      return { pass: (loops >= 3 && el) || (streaming && false), note: 'looping dot animations ' + loops + ', typing element ' + el };
    })()` },
  { n: 9, name: 'Scroll snapping', run: `(async () => {
      const c = T.$('#carousel'); c.scrollIntoView({ block: 'center' });
      const type = getComputedStyle(c).scrollSnapType, align = getComputedStyle(T.$('#carousel .slide')).scrollSnapAlign;
      T.$('#car-next').click(); await T.sleep(1100);
      const slides = T.$$('#carousel .slide'), cl = T.rect(c).x + parseFloat(getComputedStyle(c).scrollPaddingLeft || 0) + parseFloat(getComputedStyle(c).paddingLeft || 0);
      const off = Math.min(...slides.map((s) => Math.min(Math.abs(T.rect(s).x - cl), Math.abs(T.rect(s).x + T.rect(s).w / 2 - (T.rect(c).x + T.rect(c).w / 2)))));
      const dots = T.$$('#car-dots *'), act = dots.findIndex((d) => /active|current|on\\b/.test(d.className + '') || d.getAttribute('aria-current') || d.getAttribute('aria-selected') === 'true');
      return { pass: /x/.test(type) && align !== 'none' && c.scrollLeft > 20 && off < 14, note: 'snap type ' + type + ', align ' + align + ', rests ' + Math.round(off) + ' px off a slide, active dot ' + (act + 1) };
    })()` },
  { n: 10, name: 'Directional slides', run: `(async () => {
      const w = T.$('#wizard'); w.scrollIntoView({ block: 'center' }); await T.sleep(100);
      const look = async (id) => { const s = await T.sample(() => ({ x: T.tx(T.$(id)), vt: T.vt(), n: T.anims(w).length, cls: document.documentElement.className + ' ' + w.className + ' ' + (w.dataset.dir || '') + (document.documentElement.dataset.dir || '') }), 6, 30); await T.sleep(450); return s; };
      T.$('#wiz-next').click(); const f = await look('#step-1');
      T.$('#wiz-back').click(); const b = await look('#step-0');
      const fx = f.map((s) => s.x).find((x) => Math.abs(x) > 2) || 0, bx = b.map((s) => s.x).find((x) => Math.abs(x) > 2) || 0;
      const vt = f.some((s) => s.vt) && b.some((s) => s.vt), dirMark = vt && f[0].cls !== b[0].cls;
      const pass = (fx > 0 && bx < 0) || dirMark;
      return { pass, note: vt ? 'view transitions, direction marker ' + (dirMark ? 'differs' : 'is the same both ways') : 'forward enters from ' + Math.round(fx) + ' px, back from ' + Math.round(bx) + ' px' };
    })()` },
  { n: 11, name: 'Layout animations', run: `(async () => {
      const g = T.$('#work-grid'); g.scrollIntoView({ block: 'center' }); await T.sleep(100);
      const keep = T.$$('.work-tile[data-kind="design"]'), p0 = keep.map(T.rect);
      T.$('#filter-design').click();
      const s = await T.sample(() => ({ moving: keep.filter((e) => getComputedStyle(e).transform !== 'none' && T.anims(e).length > 0).length, vt: T.vt() }), 6, 35);
      await T.sleep(500); const p1 = keep.map(T.rect), moved = p1.filter((r, i) => Math.abs(r.x - p0[i].x) + Math.abs(r.y - p0[i].y) > 8).length;
      const hidden = T.$$('.work-tile[data-kind="code"]').every((e) => !T.visible(e) || +getComputedStyle(e).opacity === 0);
      const glide = Math.max(...s.map((x) => x.moving)) > 0 || s.some((x) => x.vt);
      return { pass: moved > 0 && glide && hidden, note: moved + ' kept tiles changed place, ' + (glide ? 'gliding' : 'jumping') + ', filtered tiles hidden ' + hidden };
    })()` },
  { n: 12, name: 'Error shake', run: `(async () => {
      const f = T.$('#login-pass'); f.scrollIntoView({ block: 'center' }); await T.sleep(100);
      T.type(f, 'wrong'); const x0 = T.rect(f).x; T.$('#login-submit').click();
      const s = await T.sample(() => T.rect(f).x - x0, 16, 25); await T.sleep(200);
      const swing = Math.max(...s) - Math.min(...s), sides = Math.max(...s) > 2 && Math.min(...s) < -2;
      return { pass: sides && swing >= 6 && f.getAttribute('aria-invalid') === 'true' && Math.abs(T.rect(f).x - x0) < 1, note: 'field swung ' + swing.toFixed(1) + ' px, both sides ' + sides + ', aria-invalid ' + f.getAttribute('aria-invalid') };
    })()` },
  { n: 13, name: 'Drawn checkmarks', run: `(async () => {
      const b = T.$('#pay-btn'); b.scrollIntoView({ block: 'center' }); b.click(); await T.sleep(920);
      const read = () => T.$$('#pay-done path, #pay-done circle, #pay-done polyline, #pay-done line').map((e) => parseFloat(getComputedStyle(e).strokeDashoffset) || 0);
      const s = await T.sample(read, 16, 40); const cols = (s[0] || []).map((_, i) => T.distinct(s.map((r) => r[i] ?? 0), 0.01));
      await T.sleep(400);
      return { pass: cols.filter((c) => c >= 4).length >= 1 && T.visible(T.$('#pay-done')), note: 'stroke offsets changing on ' + cols.filter((c) => c >= 4).length + ' of ' + cols.length + ' shapes' };
    })()` },
  { n: 14, name: 'Streaming text', run: `(async () => {
      const log = T.$('#chat-log'); log.scrollIntoView({ block: 'center' });
      T.type(T.$('#chat-input'), 'How do I export my notes?'); T.$('#chat-send').click(); const t0 = performance.now(); let first = 0;
      const len = () => { const m = T.$$('#chat-log .msg.assistant').filter((e) => !/typing/i.test(e.className)).pop(); const n = m ? m.textContent.trim().length : 0; if (n > 0 && !first) first = performance.now() - t0; return n; };
      const s = await T.sample(len, 70, 80); const steps = T.distinct(s.filter((n) => n > 0), 0.5);
      return { pass: steps >= 6, note: 'reply grew in ' + steps + ' steps, first words after ' + Math.round(first) + ' ms, ' + s[s.length - 1] + ' characters in the end' };
    })()` },
  { n: 15, name: '3D tilt', mouse2: '#member-card', run: `(async () => {
      const c = T.$('#member-card'), a = window.__tiltA, b = getComputedStyle(c).transform;
      const is3d = /matrix3d/.test(a + b), differs = a !== b && a !== 'none' && b !== 'none';
      const persp = [c, c.parentElement, c.parentElement && c.parentElement.parentElement].some((e) => e && (getComputedStyle(e).perspective !== 'none' || /perspective/.test(e.style.transform || '')));
      return { pass: is3d && differs, note: (is3d ? '3D transform' : 'no 3D transform') + ', follows the pointer ' + differs + ', perspective set ' + persp };
    })()` },
  { n: 16, name: 'Scroll progress', run: `(async () => {
      scrollTo(0, 0); await T.sleep(200);
      const cand = () => T.$$('body *').filter((e) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return (s.position === 'fixed' || s.position === 'sticky') && r.top < 12 && r.height > 0 && r.height <= 10 && innerWidth - r.left > 100; });
      const read = () => { const c = cand(); const pick = c.concat(c.flatMap((e) => [...e.children])); return pick.map((e) => { const r = e.getBoundingClientRect(); return r.width; }); };
      // the bar may track the whole page or just the article, so "halfway" is the middle of the article
      const art = T.$('#article'), ar = art.getBoundingClientRect(), mid = ar.top + scrollY + ar.height / 2 - innerHeight / 2;
      const w0 = read(); scrollTo(0, mid); await T.sleep(300); const w1 = read();
      scrollTo(0, document.documentElement.scrollHeight); await T.sleep(300); const w2 = read();
      const i = w1.findIndex((w, k) => w - (w0[k] || 0) > 100 && (w2[k] || 0) - w > 100);
      scrollTo(0, 0);
      return { pass: i >= 0, note: i >= 0 ? 'bar is ' + Math.round(w0[i]) + ' px at the top, ' + Math.round(w1[i]) + ' px halfway, ' + Math.round(w2[i]) + ' px at the end' : 'no thin bar at the top that grows with scroll (' + w0.length + ' candidates)' };
    })()` },
  { n: 17, name: 'Ease-out curves', run: `(async () => {
      const bad = [], seen = new Set(); let uses = 0;
      const walk = (rules) => { for (const r of rules) { if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) continue; if (r.cssRules && !(r instanceof CSSKeyframesRule)) walk(r.cssRules); if (!r.style) continue;
        const tr = r.style.transition || '', tf = r.style.transitionTimingFunction || '', an = r.style.animation || '', af = r.style.animationTimingFunction || '';
        const text = r.cssText;
        if (/var\\(--ease/.test(text)) uses++;
        const hasT = (tr && tr !== 'none' && !/^all 0s/.test(tr)) || r.style.transitionProperty, hasA = an || r.style.animationName;
        if (hasT) { const f = (tr + ' ' + tf); if (/\\blinear\\b/.test(f) || (!/cubic-bezier|var\\(|ease-in|ease-out|steps|linear\\(/.test(f))) bad.push(r.selectorText + ' transition'); }
        if (hasA) { const f = (an + ' ' + af), loop = /infinite/.test(an + ' ' + (r.style.animationIterationCount || '')); if (!loop && (/\\blinear\\b/.test(f) && !/animation-timeline|scroll\\(|view\\(/.test(text))) bad.push(r.selectorText + ' animation'); }
      } };
      for (const s of document.styleSheets) { try { walk(s.cssRules); } catch {} }
      const root = getComputedStyle(document.documentElement), tokens = ['--ease-out', '--ease-in-out'].filter((t) => root.getPropertyValue(t).trim());
      return { pass: bad.length === 0 && tokens.length >= 1 && uses >= 3, note: tokens.length + ' easing tokens, used in ' + uses + ' rules, ' + (bad.length ? 'still linear or default: ' + [...new Set(bad)].slice(0, 4).join('; ') : 'no linear or default easing on interface motion') };
    })()` },
  { n: 18, name: 'Reduced motion', reduce: true, run: `(async () => {
      const css = [...document.styleSheets].some((s) => { try { const f = (rs) => [...rs].some((r) => (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) || (r.cssRules && !(r instanceof CSSKeyframesRule) && f(r.cssRules))); return f(s.cssRules); } catch { return false; } });
      const js = [...document.scripts].some((s) => /prefers-reduced-motion/.test(s.textContent));
      const f = T.$('#login-pass'); f.scrollIntoView({ block: 'center' }); await T.sleep(100); T.type(f, 'wrong'); const x0 = T.rect(f).x; T.$('#login-submit').click();
      const s = await T.sample(() => T.rect(f).x - x0, 14, 25); const swing = Math.max(...s) - Math.min(...s);
      const q = T.$('#faq-q-0'), next = T.$('#faq-q-1'); q.scrollIntoView({ block: 'center' }); await T.sleep(100); const y0 = T.rect(next).y; q.click();
      const a = await T.sample(() => T.rect(next).y, 8, 30); await T.sleep(200); const y1 = T.rect(next).y, mid = a.filter((y) => y > y0 + 2 && y < y1 - 2).length;
      const c = T.$$('.feature-card')[0]; c.scrollIntoView({ block: 'center' }); await T.sleep(400); const shown = +getComputedStyle(c).opacity > 0.99 && new DOMMatrixReadOnly(getComputedStyle(c).transform).m42 === 0;
      const loops = document.getAnimations().filter((x) => x.effect.getComputedTiming().iterations === Infinity && x.playState === 'running').length;
      const stillWorks = y1 - y0 > 20 && f.getAttribute('aria-invalid') === 'true';
      return { pass: css && swing < 1 && mid <= 1 && shown && stillWorks, note: 'media rule ' + css + ', checked in script ' + js + ', with it on: shake ' + swing.toFixed(1) + ' px, accordion in-between frames ' + mid + ', reveal settled ' + shown + ', states still change ' + stillWorks + ', loops running ' + loops };
    })()` },
];

let failed = 0;
try {
  const ws = new WebSocket(await target());
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let id = 0; const waiting = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } };
  const send = (method, params = {}) => new Promise((ok) => { waiting.set(++id, ok); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text);
    return r.result?.result?.value;
  };
  const point = async (sel, fx, fy) => {
    const r = await evaluate(`(() => { const e = document.querySelector('${sel}'); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width * ${fx}, y: r.top + r.height * ${fy} }; })()`);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r.x - 30, y: r.y - 20 });
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r.x, y: r.y });
  };
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  console.log(`Motion check: ${FILE}\n`);
  for (const t of TESTS) {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: t.reduce ? 'reduce' : 'no-preference' }] });
    await send('Page.navigate', { url: 'file://' + FILE });
    await sleep(700);
    let res;
    try {
      await evaluate(LIB);
      if (t.mouse) await point(t.mouse, 0.5, 0.5);
      if (t.mouse2) { await point(t.mouse2, 0.15, 0.2); await sleep(450); await evaluate(`window.__tiltA = getComputedStyle(document.querySelector('${t.mouse2}')).transform`); await point(t.mouse2, 0.85, 0.8); await sleep(450); }
      res = await evaluate(t.run);
    } catch (e) { res = { pass: false, note: 'test error: ' + String(e.message).split('\n')[0] }; }
    if (!res.pass) failed++;
    console.log(`${res.pass ? 'PASS' : 'FAIL'}  ${String(t.n).padStart(2)}. ${t.name.padEnd(20)} ${res.note}`);
  }
  console.log(`\n${TESTS.length - failed} of ${TESTS.length} passed`);
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
