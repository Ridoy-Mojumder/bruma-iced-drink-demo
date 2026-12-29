import { chromium } from "playwright-core";
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome";
const out = process.env.HOME + "/workspace/your_files/iced-drink-gsap-demo";
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3107/", { waitUntil: "networkidle" });
await page.waitForTimeout(1800);
await page.mouse.move(200, 200); // hover pauses auto-rotate
await page.screenshot({ path: `${out}/01-hero-latte-desktop.png` });
console.log("drink1", await page.getByTestId("hero").getAttribute("data-drink"));
await page.getByTestId("thumb-iced-matcha").click();
await page.waitForTimeout(1600);
console.log("drink3", await page.getByTestId("hero").getAttribute("data-drink"));
await page.screenshot({ path: `${out}/02-hero-matcha-desktop.png` });
// menu
await page.evaluate(() => document.querySelector("#menu").scrollIntoView());
await page.waitForTimeout(1400);
await page.screenshot({ path: `${out}/03-menu-desktop.png` });
// shop + cart
await page.evaluate(() => document.querySelector("#shop").scrollIntoView());
await page.waitForTimeout(1200);
await page.getByTestId("add-beans-house").click();
await page.getByTestId("add-matcha-tin").click();
await page.waitForTimeout(400);
console.log("cartCount", await page.getByTestId("cart-count").textContent());
await page.screenshot({ path: `${out}/04-shop-desktop.png` });
await page.getByLabel(/Open cart/).click();
await page.waitForTimeout(800);
console.log("subtotal", await page.getByTestId("cart-subtotal").textContent());
await page.screenshot({ path: `${out}/05-cart-open-desktop.png` });
// qty +
await page.getByLabel("Increase House Espresso Beans 250g").click();
await page.waitForTimeout(300);
console.log("qty beans", await page.getByTestId("qty-beans-house").textContent(), "subtotal2", await page.getByTestId("cart-subtotal").textContent());
const stored = await page.evaluate(() => localStorage.getItem("bruma-cart-v1"));
console.log("localStorage", stored);
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
// contact validation + success
await page.evaluate(() => document.querySelector("#contact").scrollIntoView());
await page.waitForTimeout(1000);
await page.getByTestId("form-submit").click();
await page.waitForTimeout(400);
console.log("errors", await page.getByTestId("error-name").textContent(), "|", await page.getByTestId("error-email").textContent());
await page.fill("#cf-name", "Ridoy");
await page.fill("#cf-email", "ridoy@example.com");
await page.fill("#cf-message", "Loved the matcha, see you Saturday.");
await page.getByTestId("form-submit").click();
await page.waitForTimeout(700);
console.log("success", await page.getByTestId("form-success").textContent());
await page.screenshot({ path: `${out}/06-contact-desktop.png` });
// auto-rotate test: fresh page, no hover, wait 7.5s
const page2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page2.goto("http://localhost:3107/", { waitUntil: "networkidle" });
console.log("auto start", await page2.getByTestId("hero").getAttribute("data-drink"));
await page2.waitForTimeout(8000);
console.log("auto after 8s", await page2.getByTestId("hero").getAttribute("data-drink"));
// keyboard
await page2.keyboard.press("ArrowRight");
await page2.waitForTimeout(1500);
console.log("after ArrowRight", await page2.getByTestId("hero").getAttribute("data-drink"));
// phone
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await phone.goto("http://localhost:3107/", { waitUntil: "networkidle" });
await phone.waitForTimeout(1800);
await phone.screenshot({ path: `${out}/07-hero-phone.png` });
const overflow = await phone.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
console.log("phone horizontal overflow px", overflow);
await browser.close();
console.log("DONE");
