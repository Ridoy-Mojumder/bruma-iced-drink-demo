import { chromium } from "playwright-core";
import fs from "node:fs";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const out = process.env.HOME + "/workspace/your_files/iced-drink-gsap-demo/v4";
fs.mkdirSync(out, { recursive: true });
const base = process.env.BASE_URL || "http://localhost:3107/";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.mouse.move(240, 300); // hover pauses auto-rotate

// glass-body centre as fraction of PNG width (measured from alpha rows)
const bodyFrac = { "iced-latte": 216.5/431, "iced-chocolate": 257/531, "iced-matcha": 235.5/476, "iced-lemon-tea": 264.5/676 };
const drinks = [
  ["iced-latte", "01-hero-latte-desktop.png"],
  ["iced-chocolate", "02-hero-chocolate-desktop.png"],
  ["iced-matcha", "03-hero-matcha-desktop.png"],
  ["iced-lemon-tea", "04-hero-lemon-desktop.png"],
];
for (const [id, file] of drinks) {
  if (id !== "iced-latte") await page.getByTestId(`thumb-${id}`).click();
  await page.waitForTimeout(1700);
  const m = await page.evaluate((frac) => {
    const disc = document.querySelector(".hero-disc").getBoundingClientRect();
    const glasses = [...document.querySelectorAll(".hero-glass")];
    const img = glasses[glasses.length - 1].querySelector("img").getBoundingClientRect();
    return {
      drink: document.querySelector(".hero").getAttribute("data-drink"),
      glassCount: glasses.length,
      discCx: disc.left + disc.width / 2,
      bodyCx: img.left + frac * img.width,
      imgCx: img.left + img.width / 2,
    };
  }, bodyFrac[id]);
  console.log(id, JSON.stringify(m), "body-disc offset px:", (m.bodyCx - m.discCx).toFixed(1),
    Math.abs(m.bodyCx - m.discCx) <= 4 ? "CENTRE PASS" : "CENTRE FAIL");
  await page.screenshot({ path: `${out}/${file}` });
}

// Transition frame strip + opacity sampling: matcha -> lemon (worst case)
await page.getByTestId("thumb-iced-matcha").click();
await page.waitForTimeout(1700);
const sampling = page.evaluate(() => new Promise((resolve) => {
  const rows = []; const t0 = performance.now();
  const iv = setInterval(() => {
    const els = [...document.querySelectorAll(".hero-glass")].map((el) => {
      const r = el.getBoundingClientRect();
      return { op: +getComputedStyle(el).opacity, cx: Math.round(r.left + r.width / 2) };
    });
    rows.push({ t: Math.round(performance.now() - t0), els });
    if (performance.now() - t0 > 1300) { clearInterval(iv); resolve(rows); }
  }, 50);
}));
await page.getByTestId("thumb-iced-lemon-tea").click();
for (const [label, wait] of [["t000", 0], ["t200", 200], ["t400", 200], ["t600", 200], ["t900", 300]]) {
  if (wait) await page.waitForTimeout(wait);
  await page.screenshot({ path: `${out}/strip-${label}.png`, clip: { x: 420, y: 120, width: 600, height: 780 } });
}
const rows = await sampling;
let maxBoth = 0;
for (const r of rows) {
  const vis = r.els.filter((e) => e.op > 0.15);
  if (vis.length > 1) maxBoth++;
  console.log("sample", r.t, JSON.stringify(r.els));
}
console.log("samples with 2 glasses >0.15 opacity:", maxBoth, maxBoth === 0 ? "OVERLAP PASS" : "OVERLAP FAIL");

// Rapid thumbnail clicking: no stuck double glass
for (const id of ["iced-latte", "iced-matcha", "iced-chocolate", "iced-lemon-tea", "iced-latte", "iced-matcha"]) {
  await page.getByTestId(`thumb-${id}`).click();
  await page.waitForTimeout(120);
}
await page.waitForTimeout(1800);
const afterRapid = await page.evaluate(() => ({
  glasses: document.querySelectorAll(".hero-glass").length,
  drink: document.querySelector(".hero").getAttribute("data-drink"),
  op: getComputedStyle(document.querySelector(".hero-glass")).opacity,
}));
console.log("after rapid clicks:", JSON.stringify(afterRapid), afterRapid.glasses === 1 ? "RAPID PASS" : "RAPID FAIL");

// Cart + form + overflow
await page.evaluate(() => document.querySelector("#shop")?.scrollIntoView());
await page.waitForTimeout(600);
const addBtn = page.locator(".add-btn").first();
await addBtn.scrollIntoViewIfNeeded();
await addBtn.click();
await page.waitForTimeout(1600);
console.log("cart count:", await page.getByTestId("cart-count").textContent().catch(() => "(none)"));
await page.evaluate(() => document.querySelector("#contact")?.scrollIntoView());
await page.waitForTimeout(600);
await page.getByTestId("form-submit").click();
await page.waitForTimeout(400);
console.log("form errors:", await page.getByTestId("error-name").count(), await page.getByTestId("error-email").count());

const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await phone.goto(base, { waitUntil: "networkidle" });
await phone.waitForTimeout(800);
await phone.evaluate(() => document.querySelector('[data-testid="thumb-iced-lemon-tea"]')?.click());
await phone.waitForTimeout(1700);
const pm = await phone.evaluate((frac) => {
  const disc = document.querySelector(".hero-disc").getBoundingClientRect();
  const glasses = [...document.querySelectorAll(".hero-glass")];
  const img = glasses[glasses.length - 1].querySelector("img").getBoundingClientRect();
  return {
    drink: document.querySelector(".hero").getAttribute("data-drink"),
    offset: (img.left + frac * img.width) - (disc.left + disc.width / 2),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
}, bodyFrac["iced-lemon-tea"]);
console.log("phone lemon:", JSON.stringify(pm), Math.abs(pm.offset) <= 4 && pm.overflow === 0 ? "PHONE PASS" : "PHONE FAIL");
await phone.screenshot({ path: `${out}/05-hero-lemon-phone.png` });
await browser.close();
console.log("done");
