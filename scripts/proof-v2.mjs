import { chromium } from "playwright-core";
import fs from "node:fs";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const out = process.env.HOME + "/workspace/your_files/iced-drink-gsap-demo/v2";
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync("/tmp/bruma-video", { recursive: true });
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });

// ---------- 1) Animation proof recording ----------
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  recordVideo: { dir: "/tmp/bruma-video", size: { width: 1440, height: 900 } },
});
const page = await ctx.newPage();
const t0 = Date.now();
const log = (label) => console.log(`t=${((Date.now() - t0) / 1000).toFixed(2)}s ${label}`);
await page.goto("http://localhost:3107/", { waitUntil: "networkidle" });
log("loaded latte hero, idle (marquee + float)");
await page.mouse.move(240, 300);
await page.waitForTimeout(2200);
log("CLICK hero Order Now (fly glass -> cart)");
await page.getByTestId("hero-order").click();
await page.waitForTimeout(1700);
console.log("cart count after hero order:", await page.getByTestId("cart-count").textContent());
log("CLICK matcha thumbnail (scramble + glass change)");
await page.getByTestId("thumb-iced-matcha").click();
await page.waitForTimeout(2400);
console.log("drink:", await page.getByTestId("hero").getAttribute("data-drink"),
  "bg:", await page.evaluate(() => getComputedStyle(document.querySelector(".hero")).backgroundColor),
  "title:", await page.locator(".hero-title").textContent());
log("CLICK lemon thumbnail");
await page.getByTestId("thumb-iced-lemon-tea").click();
await page.waitForTimeout(2400);
log("scroll to menu");
await page.evaluate(() => document.querySelector("#menu").scrollIntoView({ behavior: "smooth" }));
await page.waitForTimeout(2400);
log("scroll to shop");
await page.evaluate(() => document.querySelector("#shop").scrollIntoView({ behavior: "smooth" }));
await page.waitForTimeout(2200);
log("CLICK Add to Cart latte bottle (fly card -> cart)");
await page.getByTestId("add-latte-bottle").click();
await page.waitForTimeout(1700);
console.log("cart count after shop add:", await page.getByTestId("cart-count").textContent());
log("CLICK Add to Cart matcha bottle (fly again)");
await page.getByTestId("add-matcha-bottle").click();
await page.waitForTimeout(1700);
console.log("cart count after 2nd shop add:", await page.getByTestId("cart-count").textContent());
log("open cart drawer");
await page.getByTestId("cart-button").click();
await page.waitForTimeout(1800);
console.log("subtotal:", await page.getByTestId("cart-subtotal").textContent());
log("end recording");
const video = page.video();
await ctx.close();
const videoPath = await video.path();
console.log("video webm:", videoPath);
fs.copyFileSync(videoPath, "/tmp/bruma-video/proof.webm");

// ---------- 2) Refreshed screenshots (new font) + interaction checks ----------
const p2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await p2.goto("http://localhost:3107/", { waitUntil: "networkidle" });
await p2.mouse.move(240, 300);
await p2.waitForTimeout(2000);
console.log("font:", await p2.evaluate(() => getComputedStyle(document.querySelector(".hero-title")).fontFamily));
await p2.screenshot({ path: `${out}/01-hero-latte-desktop.png` });
await p2.getByTestId("thumb-iced-matcha").click();
await p2.waitForTimeout(1800);
console.log("matcha bg:", await p2.evaluate(() => getComputedStyle(document.querySelector(".hero")).backgroundColor),
  "title:", await p2.locator(".hero-title").textContent());
await p2.screenshot({ path: `${out}/02-hero-matcha-desktop.png` });
await p2.getByTestId("thumb-iced-lemon-tea").click();
await p2.waitForTimeout(1800);
await p2.screenshot({ path: `${out}/03-hero-lemon-desktop.png` });
await p2.evaluate(() => document.querySelector("#menu").scrollIntoView());
await p2.waitForTimeout(1600);
await p2.screenshot({ path: `${out}/04-menu-desktop.png` });
await p2.evaluate(() => document.querySelector("#shop").scrollIntoView());
await p2.waitForTimeout(1400);
await p2.screenshot({ path: `${out}/05-shop-desktop.png` });
// rapid double-click same product: two flights, count must go +2 exactly
await p2.getByTestId("add-beans-house").scrollIntoViewIfNeeded();
await p2.waitForTimeout(600);
await p2.getByTestId("add-beans-house").click();
await p2.getByTestId("add-beans-house").click();
await p2.waitForTimeout(2200);
console.log("cart count after rapid double add (expect 2):", await p2.getByTestId("cart-count").textContent());
await p2.getByTestId("add-matcha-tin").click();
await p2.waitForTimeout(1600);
console.log("cart count after matcha tin (expect 3):", await p2.getByTestId("cart-count").textContent());
await p2.getByTestId("cart-button").click();
await p2.waitForTimeout(900);
console.log("subtotal (2x14+22=50):", await p2.getByTestId("cart-subtotal").textContent());
await p2.screenshot({ path: `${out}/06-cart-open-desktop.png` });
console.log("localStorage:", await p2.evaluate(() => localStorage.getItem("bruma-cart-v2")));
await p2.keyboard.press("Escape");
await p2.waitForTimeout(500);
await p2.evaluate(() => document.querySelector("#contact").scrollIntoView());
await p2.waitForTimeout(1200);
await p2.getByTestId("form-submit").click();
await p2.waitForTimeout(400);
console.log("form errors:", await p2.getByTestId("error-name").textContent(), "|", await p2.getByTestId("error-email").textContent());
await p2.screenshot({ path: `${out}/07-contact-desktop.png` });
await p2.fill("#cf-name", "Ridoy");
await p2.fill("#cf-email", "ridoy@example.com");
await p2.fill("#cf-message", "Loved the matcha, see you Saturday.");
await p2.getByTestId("form-submit").click();
await p2.waitForTimeout(700);
console.log("form success:", (await p2.getByTestId("form-success").textContent()).slice(0, 60));

// auto-rotate (fresh page, no hover)
const p3 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await p3.goto("http://localhost:3107/", { waitUntil: "networkidle" });
console.log("auto start:", await p3.getByTestId("hero").getAttribute("data-drink"));
await p3.waitForTimeout(8500);
console.log("auto after 8.5s:", await p3.getByTestId("hero").getAttribute("data-drink"));

// reduced motion: instant add, no clone
const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const rm = await rmCtx.newPage();
await rm.goto("http://localhost:3107/", { waitUntil: "networkidle" });
await rm.waitForTimeout(800);
await rm.getByTestId("hero-order").click();
await rm.waitForTimeout(250);
console.log("reduced-motion: clone present (expect false):", await rm.evaluate(() => !!document.querySelector('[data-testid="fly-clone"]')),
  "cart count (expect 1):", await rm.getByTestId("cart-count").textContent());
await rmCtx.close();

// phone: hero shot + fly at 390 + overflow
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await phone.goto("http://localhost:3107/", { waitUntil: "networkidle" });
await phone.waitForTimeout(2000);
await phone.screenshot({ path: `${out}/08-hero-phone.png` });
console.log("phone overflow px:", await phone.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
await phone.getByTestId("hero-order").click();
await phone.waitForTimeout(450);
await phone.screenshot({ path: "/tmp/bruma-video/phone-fly-mid.png" });
console.log("phone mid-flight clone:", await phone.evaluate(() => !!document.querySelector('[data-testid="fly-clone"]')));
await phone.waitForTimeout(1200);
console.log("phone cart count after flight (expect 1):", await phone.getByTestId("cart-count").textContent());

await browser.close();
console.log("DONE");
