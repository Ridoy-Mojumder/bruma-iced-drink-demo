import { chromium } from "playwright-core";
import fs from "node:fs";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const out = "/tmp/font-candidates";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
for (const name of ["cormorant", "fraunces", "marcellus"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3107/", { waitUntil: "networkidle" });
  await page.evaluate((n) => document.documentElement.classList.add(`font-${n}`), name);
  await page.mouse.move(240, 300);
  await page.waitForTimeout(1700);
  console.log(name, await page.evaluate(() => {
    const t = document.querySelector(".hero-title");
    const cs = getComputedStyle(t);
    return { family: cs.fontFamily, size: cs.fontSize, lh: cs.lineHeight, title: t.textContent };
  }));
  await page.screenshot({ path: `${out}/${name}-hero.png` });
  // shop heading coherence
  await page.evaluate(() => document.querySelector("#shop").scrollIntoView());
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${out}/${name}-shop.png` });
  await page.close();
}
await browser.close();
console.log("DONE");
