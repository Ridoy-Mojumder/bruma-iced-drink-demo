import { chromium } from "playwright-core";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3107/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const data = await page.evaluate(() => {
  const pick = (sel) => { const el = document.querySelector(sel); const r = el.getBoundingClientRect(); return { sel, x: r.x, y: r.y, w: r.width, h: r.height }; };
  return [pick(".hero"), pick(".hero-container"), pick(".hero-grid"), pick(".hero-stage-wrap"), pick(".hero-stage"), pick(".hero-glass"), pick(".hero-glass img"), pick(".hero-text"), pick(".hero-thumbs")];
});
console.log(JSON.stringify(data, null, 1));
await browser.close();
