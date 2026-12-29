# BRUMA — Iced Drink Bar

A dark, premium iced-drink landing page demo built with **Next.js** and **GSAP**.
BRUMA is a fictional concept brand created for this demo — not a real business or client project.

## Features

- **Drink-switch hero** — four iced drinks (latte, chocolate, matcha, lemon tea) with a large photographic glass centre stage. Switch via photo thumbnails, arrow keys, mouse wheel, touch swipe, or 6-second auto-rotate with a progress indicator. The hero background tint follows the drink colour in the glass (caramel brown, deep cocoa, matcha green, amber tea), tweened smoothly with GSAP.
- **Giant serif marquee** scrolling behind the glass, continuing through drink changes.
- **Scramble headline** — Cormorant Garamond display type that letter-scrambles and re-forms on every drink change.
- **Floating ingredients** — realistic photo cut-outs (coffee beans, chocolate pieces, mint leaves, lemon slices) with depth blur, idle float and mouse parallax.
- **Fly-to-cart animation** — clicking *Add to Cart* (or hero *Order Now*) arcs the product photo into the navbar cart icon, with a cart pulse and badge pop on landing.
- **Menu, Shop & Contact sections** — menu panels with price lists, a filterable shop with a working cart drawer (quantities, subtotal, `localStorage` persistence), and a contact form with validation.
- Reduced-motion support, responsive down to phone widths, data-driven content in `data/drinks.ts`.

## Tech

- Next.js 16 (App Router) + React 19 + TypeScript
- GSAP (core + ScrollTrigger)
- Cormorant Garamond + Inter via `next/font`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production build:

```bash
npm run build
npm start
```

## Demo notes

- This is a **concept demo** for portfolio purposes.
- All photography is **AI-generated photorealistic imagery** created for this demo (unbranded packaging, no stock photos).
- Checkout and the contact form are **demo-only** — there is no backend, no payment processing, and messages are not sent anywhere. The cart is stored locally in your browser.
