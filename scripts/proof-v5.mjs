import { chromium } from "playwright-core";
import fs from "node:fs";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const out = process.env.HOME + "/workspace/your_files/iced-drink-gsap-demo/v5";
fs.mkdirSync(out, { recursive: true });
const base = process.env.BASE_URL || "http://localhost:3108";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const results = [];
const check = (name, ok, extra = "") => { results.push(`${ok ? "PASS" : "FAIL"} ${name} ${extra}`); console.log(results[results.length - 1]); };
const overflow = async (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
async function shot(p, file, scrollY = null) {
  if (scrollY !== null) { await p.evaluate((y) => window.scrollTo(0, y), scrollY); await p.waitForTimeout(1100); }
  await p.screenshot({ path: `${out}/${file}` });
}
async function scrollToText(p, text) {
  await p.evaluate((t) => {
    const el = [...document.querySelectorAll("h2,h3")].find((e) => e.textContent.includes(t));
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 110);
  }, text);
  await p.waitForTimeout(1200);
}

// HOME
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.mouse.move(240, 300);
await page.waitForTimeout(900);
await shot(page, "01-home-hero-desktop.png");
check("home overflow", (await overflow(page)) === 0);

// hero transition single-glass sampling
await page.getByTestId("thumb-iced-matcha").click();
await page.waitForTimeout(1700);
const samples = [];
await page.getByTestId("thumb-iced-lemon-tea").click();
for (let i = 0; i < 22; i++) {
  samples.push(await page.evaluate(() =>
    [...document.querySelectorAll(".hero-glass")].map((g) => parseFloat(getComputedStyle(g).opacity))
  ));
  await page.waitForTimeout(50);
}
const doubles = samples.filter((s) => s.filter((o) => o > 0.15).length > 1).length;
check("hero transition single-glass", doubles === 0, `doubleSamples=${doubles}`);
await page.waitForTimeout(1200);

// hero fly-to-cart
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
const orderBtn = page.locator(".order-btn").first();
await orderBtn.click();
await page.waitForTimeout(1600);
let count = await page.getByTestId("cart-count").textContent().catch(() => "0");
check("hero fly-to-cart count=1", count.trim() === "1", `count=${count}`);

await scrollToText(page, "Born from a");
await shot(page, "02-home-story-desktop.png");
await scrollToText(page, "Slow work,");
await shot(page, "03-home-process-desktop.png");
await scrollToText(page, "The four");
await shot(page, "04-home-featured-desktop.png");
await scrollToText(page, "People come back");
await shot(page, "05-home-reviews-desktop.png");
await scrollToText(page, "Find the");
await shot(page, "06-home-visit-desktop.png");

// FAQ accordion
await scrollToText(page, "Before you");
await page.getByTestId("faq-q-1").click();
await page.waitForTimeout(400);
check("faq opens", await page.getByTestId("faq-a-1").isVisible());
await shot(page, "07-home-faq-desktop.png");

// newsletter
await scrollToText(page, "First taste,");
await page.getByTestId("newsletter-email").fill("test@example.com");
await page.getByTestId("newsletter-submit").click();
await page.waitForTimeout(400);
check("newsletter done", await page.getByTestId("newsletter-done").isVisible());

// NAV to menu (route change + cart persists)
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.locator(".nav-links a[href='/menu']").click();
await page.waitForTimeout(1400);
check("nav to /menu", page.url().endsWith("/menu"), page.url());
count = await page.getByTestId("cart-count").textContent().catch(() => "0");
check("cart persists home->menu", count.trim() === "1", `count=${count}`);
check("menu nav active", await page.locator(".nav-links a[href='/menu'].active").count() === 1);
await shot(page, "08-menu-desktop.png");
check("menu overflow", (await overflow(page)) === 0);

// SHOP add + fly
await page.locator(".nav-links a[href='/shop']").click();
await page.waitForTimeout(1400);
await shot(page, "09-shop-desktop.png");
await page.getByTestId("add-matcha-bottle").click();
await page.waitForTimeout(1700);
count = await page.getByTestId("cart-count").textContent().catch(() => "0");
check("shop fly-to-cart count=2", count.trim() === "2", `count=${count}`);
await page.getByTestId("cart-button").click();
await page.waitForTimeout(700);
const subtotal = await page.getByTestId("cart-subtotal").textContent();
check("cart subtotal $12.00", subtotal.includes("12.00"), subtotal);
await shot(page, "10-cart-drawer-desktop.png");
await page.keyboard.press("Escape");
await page.waitForTimeout(500);

// ABOUT
await page.goto(base + "/about", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await shot(page, "11-about-desktop.png");
await scrollToText(page, "Inside the");
await shot(page, "12-about-gallery-desktop.png");
check("about overflow", (await overflow(page)) === 0);

// CONTACT + form
await page.goto(base + "/contact", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await shot(page, "13-contact-desktop.png");
await page.getByTestId("form-submit").scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.getByTestId("form-submit").click();
await page.waitForTimeout(400);
check("form errors", (await page.getByTestId("error-name").isVisible()) && (await page.getByTestId("error-email").isVisible()));
await page.locator("#cf-name").fill("Test User");
await page.locator("#cf-email").fill("test@example.com");
await page.getByTestId("form-submit").click();
await page.waitForTimeout(400);
check("form success", await page.getByTestId("form-success").isVisible());
check("contact overflow", (await overflow(page)) === 0);

// 404
const resp = await page.goto(base + "/no-such-page", { waitUntil: "networkidle" });
await page.waitForTimeout(900);
check("404 status", resp.status() === 404, `status=${resp.status()}`);
await shot(page, "14-404-desktop.png");

// PHONE
const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
for (const [path, file] of [["/", "15-home-phone.png"], ["/menu", "16-menu-phone.png"], ["/shop", "17-shop-phone.png"]]) {
  await phone.goto(base + path, { waitUntil: "networkidle" });
  await phone.waitForTimeout(1100);
  check(`phone ${path} overflow`, (await overflow(phone)) === 0);
  await phone.screenshot({ path: `${out}/${file}` });
}
// mobile menu nav
await phone.getByTestId("menu-button").click();
await phone.waitForTimeout(500);
await phone.screenshot({ path: `${out}/18-mobile-menu-phone.png` });
await phone.locator(".mobile-menu a[href='/about']").click();
await phone.waitForTimeout(1400);
check("mobile menu nav to /about", phone.url().endsWith("/about"), phone.url());
check("phone about overflow", (await overflow(phone)) === 0);

await browser.close();
const fails = results.filter((r) => r.startsWith("FAIL"));
console.log(`\n${results.length - fails.length}/${results.length} checks passed`);
if (fails.length) process.exit(1);
