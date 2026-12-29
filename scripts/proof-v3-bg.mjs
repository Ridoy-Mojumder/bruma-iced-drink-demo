import { chromium } from "playwright-core";
import fs from "node:fs";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const out = process.env.HOME + "/workspace/your_files/iced-drink-gsap-demo/v3";
fs.mkdirSync(out, { recursive: true });
const base = process.env.BASE_URL || "http://localhost:3107/";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.mouse.move(240, 300); // hover pauses auto-rotate
const drinks = [
  ["iced-latte", "01-hero-latte-desktop.png"],
  ["iced-chocolate", "02-hero-chocolate-desktop.png"],
  ["iced-matcha", "03-hero-matcha-desktop.png"],
  ["iced-lemon-tea", "04-hero-lemon-desktop.png"],
];
const bgs = {};
for (const [id, file] of drinks) {
  if (id !== "iced-latte") await page.getByTestId(`thumb-${id}`).click();
  await page.waitForTimeout(1600);
  const info = await page.evaluate(() => {
    const hero = document.querySelector(".hero");
    const cs = getComputedStyle(hero);
    return {
      drink: hero.getAttribute("data-drink"),
      bg: cs.backgroundColor,
      disc: getComputedStyle(document.querySelector(".hero-disc")).backgroundColor,
      marquee: getComputedStyle(document.querySelector(".marquee-track span")).color,
      title: document.querySelector(".hero-title").textContent,
    };
  });
  console.log(id, JSON.stringify(info));
  bgs[id] = info.bg;
  await page.screenshot({ path: `${out}/${file}` });
}
const unique = new Set(Object.values(bgs));
console.log("unique hero bgs:", unique.size, unique.size === 4 ? "PASS" : "FAIL");

// mid-transition sample: colour should be between matcha and lemon
await page.getByTestId("thumb-iced-matcha").click();
await page.waitForTimeout(1600);
await page.getByTestId("thumb-iced-lemon-tea").click();
await page.waitForTimeout(350);
console.log("mid-transition bg:", await page.evaluate(() => getComputedStyle(document.querySelector(".hero")).backgroundColor));
await page.waitForTimeout(1200);

// cart + form still pass
await page.evaluate(() => document.querySelector("#shop").scrollIntoView());
await page.waitForTimeout(1200);
await page.getByTestId("add-latte-bottle").click();
await page.waitForTimeout(1700);
console.log("cart count after add (expect 1):", await page.getByTestId("cart-count").textContent());
await page.evaluate(() => document.querySelector("#contact").scrollIntoView());
await page.waitForTimeout(1000);
await page.getByTestId("form-submit").click();
await page.waitForTimeout(400);
console.log("form errors:", await page.getByTestId("error-name").textContent(), "|", await page.getByTestId("error-email").textContent());
await page.fill("#cf-name", "Ridoy");
await page.fill("#cf-email", "ridoy@example.com");
await page.fill("#cf-message", "Loved the matcha.");
await page.getByTestId("form-submit").click();
await page.waitForTimeout(700);
console.log("form success:", (await page.getByTestId("form-success").textContent()).slice(0, 50));

// phone matcha + overflow
const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await phone.goto(base, { waitUntil: "networkidle" });
await phone.getByTestId("thumb-iced-matcha").click();
await phone.waitForTimeout(1600);
console.log("phone matcha bg:", await phone.evaluate(() => getComputedStyle(document.querySelector(".hero")).backgroundColor));
console.log("phone overflow px:", await phone.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
await phone.screenshot({ path: `${out}/05-hero-matcha-phone.png` });

// reduced motion: instant colour
const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const rm = await rmCtx.newPage();
await rm.goto(base, { waitUntil: "networkidle" });
await rm.getByTestId("thumb-iced-matcha").click();
await rm.waitForTimeout(250);
console.log("reduced-motion matcha bg (instant):", await rm.evaluate(() => getComputedStyle(document.querySelector(".hero")).backgroundColor));

await browser.close();
console.log("done ->", out);
