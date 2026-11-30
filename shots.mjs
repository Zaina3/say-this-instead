#!/usr/bin/env node
// Takes the per-component before/after images in images/ with headless Chrome.
// No dependencies: it drives Chrome over the DevTools protocol with Node's built-in
// fetch and WebSocket (Node 22 or newer). Run: node shots.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333;
const SHOTS = ['header', 'stats', 'task-row', 'search', 'empty-state', 'validation', 'focus', 'payment', 'settings', 'copy', 'offline'];
const sleep = ms => new Promise(r => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find(t => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

try {
  const ws = new WebSocket(await target());
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let id = 0; const waiting = new Map();
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d.result); waiting.delete(d.id); } };
  const send = (method, params = {}) => new Promise(ok => { waiting.set(++id, ok); ws.send(JSON.stringify({ id, method, params })); });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 2, mobile: false });
  mkdirSync(join(ROOT, 'images'), { recursive: true });

  for (const page of ['before', 'after']) {
    for (const shot of SHOTS) {
      await send('Page.navigate', { url: `file://${join(ROOT, 'examples', page + '.html')}?shot=${shot}` });
      if (shot === 'focus') {
        await sleep(250);
        for (let i = 0; i < 2; i++) {
          await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
          await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
        }
      }
      let clip;
      for (let i = 0; i < 40 && !clip; i++) {
        await sleep(100);
        const r = await send('Runtime.evaluate', { expression: 'JSON.stringify(window.__clip||null)', returnByValue: true });
        clip = JSON.parse(r?.result?.value || 'null');
      }
      if (!clip || !(clip.width > 0)) { console.log(`skipped ${page} ${shot}`); continue; }
      const png = await send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 }, captureBeyondViewport: true });
      writeFileSync(join(ROOT, 'images', `${shot}-${page}.png`), Buffer.from(png.data, 'base64'));
      console.log(`${shot}-${page}.png  ${Math.round(clip.width)}x${Math.round(clip.height)}`);
    }
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
