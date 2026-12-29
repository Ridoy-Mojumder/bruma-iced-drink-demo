# BRUMA — Iced Drink Bar

A dark, premium multi-page iced-drink bar demo built with **Next.js** and **GSAP**.
BRUMA is a fictional concept brand created for this demo — not a real business or client project.

## Features

- **Drink-switch hero** — four iced drinks (latte, chocolate, matcha, lemon tea) with a large photographic glass centre stage. Switch via photo thumbnails, arrow keys, mouse wheel, touch swipe, or 6-second auto-rotate with a progress indicator. The hero background tint follows the drink colour in the glass (caramel brown, deep cocoa, matcha green, amber tea), tweened smoothly with GSAP.
- **Giant serif marquee** scrolling behind the glass, continuing through drink changes.
- **Scramble headline** — Cormorant Garamond display type that letter-scrambles and re-forms on every drink change.
- **Floating ingredients** — realistic photo cut-outs (coffee beans, chocolate pieces, mint leaves, lemon slices) with depth blur, idle float and mouse parallax.
- **Fly-to-cart animation** — clicking *Add to Cart* (or hero *Order Now*) arcs the product photo into the navbar cart icon, with a cart pulse and badge pop on landing.
- **Five real pages** — Home (hero + story, process, featured drinks, reviews, visit, FAQ, newsletter), `/menu`, `/shop`, `/about`, `/contact`, plus a branded 404. Shared navbar/footer/cart on every page, active nav states, mobile menu, and a fade-through-dark page transition.
- **Global cart** — context + `localStorage` persistence across pages; fly-to-cart works from the hero and shop.
- **Menu, Shop & Contact** — menu panels with price lists and customisation note, filterable shop with perks row and cart drawer (quantities, subtotal), contact form with validation, FAQ accordions and demo newsletter forms.
- Reduced-motion support, responsive down to phone widths, data-driven content in `data/drinks.ts` and `data/content.ts`.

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
- All photography is **AI-generated photorealistic imagery** created for this demo (38 images total: 23 original + 15 added for the multi-page expansion; unbranded packaging, no stock photos, no image repeated). Reviews, stats and hours are invented demo content.
- Checkout, the contact form and newsletter are **demo-only** — there is no backend, no payment processing, and messages are not sent anywhere. The cart is stored locally in your browser.
