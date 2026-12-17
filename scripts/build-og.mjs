#!/usr/bin/env node
// Render the 1200x630 social cards in public/og/ with headless Chrome.
// Run by hand (`pnpm og`) and commit the PNGs: the deploy host has no Chrome.
// Needs network on first paint for Geist (same Google Fonts link as the site).
// Set CHROME to a Chromium-based browser binary if it isn't found.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { WORKS } from "../app/lib/works.ts"; // Node strips the types; titles never drift.

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "public/og");

const CHROME =
  process.env.CHROME ||
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find(existsSync);
if (!CHROME) {
  console.error("Set CHROME to a Chromium-based browser binary");
  process.exit(1);
}

// Page cards use the page's own h1 (or a plain label) as the title.
const PAGES = [
  { file: "home", label: "Humza Khan", title: "Sr. Product Engineer" },
  { file: "works", label: "Works", title: "Things I built, and what changed." },
  { file: "resume", label: "Resume", title: "Product Engineer" },
  { file: "writings", label: "Humza Khan", title: "Writings" },
  { file: "blog", label: "Blog", title: "Essays & Notes" },
];

const cards = [
  ...PAGES,
  ...WORKS.map((work) => ({ file: `works/${work.id}`, label: work.meta.replaceAll("\u2060", ""), title: work.title })),
];

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const html = ({ label, title }) => `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600&family=Geist+Mono:wght@400;500&display=swap">
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; padding: 72px 80px 64px;
    display: flex; flex-direction: column; justify-content: space-between;
    background: #0e1320; color: #f0f4fc; font-family: 'Geist', sans-serif;
  }
  main { flex: 1; display: flex; flex-direction: column; justify-content: center; padding-bottom: 12px; }
  .label { font-size: 30px; font-weight: 400; color: #a0c0e0; letter-spacing: 0.01em; }
  h1 {
    margin-top: 28px; max-width: 1040px; font-size: ${title.length > 28 ? 84 : 112}px; font-weight: 600;
    line-height: 1.1; letter-spacing: -0.03em; text-wrap: balance;
  }
  .foot {
    display: flex; justify-content: space-between; align-items: baseline;
    border-top: 2px solid #1e2a3e; padding-top: 28px;
  }
  .name { font-size: 32px; font-weight: 600; letter-spacing: -0.01em; }
  .name span { color: #a0c0e0; }
  .url { font-family: 'Geist Mono', monospace; font-size: 28px; color: #a6b4cd; }
</style></head>
<body>
  <main><div class="label">${escape(label)}</div><h1>${escape(title)}</h1></main>
  <div class="foot"><div class="name">humza k<span>.</span></div><div class="url">humza.io</div></div>
</body></html>`;

const work = mkdtempSync(join(tmpdir(), "og-"));
try {
  mkdirSync(join(OUT, "works"), { recursive: true });
  for (const card of cards) {
    const page = join(work, "card.html");
    const png = join(OUT, `${card.file}.png`);
    writeFileSync(page, html(card));
    execFileSync(
      CHROME,
      [
        "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
        "--force-device-scale-factor=1", "--window-size=1200,630",
        "--virtual-time-budget=8000", `--screenshot=${png}`, pathToFileURL(page).href,
      ],
      { stdio: "ignore" },
    );
    const kb = Math.round(statSync(png).size / 1024);
    console.log(`${card.file}.png  ${kb} KB${kb > 200 ? "  (over 200 KB)" : ""}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
