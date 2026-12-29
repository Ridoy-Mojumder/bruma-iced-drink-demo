"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import { formatPrice, menuPanels, products, type ProductCategory } from "@/data/drinks";

export function MenuSection({ heading = true }: { heading?: boolean }) {
  return (
    <section id="menu" className="section">
      <div className="container">
        {heading && (
          <div className="section-head reveal">
            <p className="eyebrow">The Menu</p>
            <h2 className="section-title">Four ways to <em>stay cold.</em></h2>
            <p className="section-sub">Every glass is built to order over clear ice. Prices in USD, demo menu.</p>
          </div>
        )}
        <div className="menu-grid">
          {menuPanels.map((panel) => (
            <article className="menu-panel reveal" key={panel.title}>
              <div className="menu-panel-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.image} alt={panel.imageAlt} loading="lazy" />
              </div>
              <div className="menu-panel-body">
                <h3 className="menu-panel-title">{panel.title}</h3>
                <div className="menu-items">
                  {panel.items.map((item) => (
                    <div className="menu-item" key={item.name}>
                      <div className="menu-item-row">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-dots" aria-hidden="true" />
                        <span className="menu-item-price">{formatPrice(item.price)}</span>
                      </div>
                      <p className="menu-item-detail">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="menu-note reveal">
          <p><strong>Make it yours:</strong> sweetness — none, half or regular · milk — dairy, oat or almond · extra shot or extra matcha on any glass. Every drink is built to order, so tell us at the counter.</p>
          <Link href="/shop" className="text-link">Prefer it bottled? Visit the shop →</Link>
        </div>
      </div>
    </section>
  );
}

export function ShopSection({ heading = true }: { heading?: boolean }) {
  const { addWithFlight } = useCart();
  const [filter, setFilter] = useState<"all" | ProductCategory>("all");
  const [addedId, setAddedId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visible = products.filter((p) => filter === "all" || p.category === filter);

  const handleAdd = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget.closest(".product-card");
    const img = card?.querySelector<HTMLImageElement>(".product-photo img") ?? null;
    addWithFlight(id, img);
    setAddedId(id);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <section id="shop" className="section">
      <div className="container">
        {heading && (
          <div className="section-head reveal">
            <p className="eyebrow">The Shop</p>
            <h2 className="section-title">Take the cold<br /><em>home with you.</em></h2>
            <p className="section-sub">Bottled this morning, plus the pantry behind the bar. Demo shop — the cart works, checkout does not.</p>
          </div>
        )}
        <div className="perks-row reveal">
          <div className="perk"><strong>Bottled this morning</strong><span>Small batches, dated by hand</span></div>
          <div className="perk"><strong>Counter pickup</strong><span>Order ahead, skip the queue</span></div>
          <div className="perk"><strong>48-hour freshness</strong><span>Keep refrigerated, shake gently</span></div>
          <div className="perk"><strong>Pantry staples</strong><span>The same beans, leaf & lemon we pour</span></div>
        </div>
        <div className="chips reveal" role="tablist" aria-label="Filter products">
          {([["all", "All"], ["drinks", "Bottled Drinks"], ["pantry", "Pantry"]] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              className={`chip${filter === value ? " active" : ""}`}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="shop-grid">
          {visible.map((p) => (
            <article className="product-card reveal" key={p.id}>
              <div className="product-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.imageAlt} loading="lazy" />
                <span className="product-badge">{p.badge}</span>
              </div>
              <div className="product-body">
                <div className="product-text">
                  <h3 className="product-name">{p.name}</h3>
                  <p className="product-detail">{p.detail}</p>
                </div>
                <div className="product-foot">
                  <span className="product-price">{formatPrice(p.price)}</span>
                  <button
                    type="button"
                    data-testid={`add-${p.id}`}
                    className={`add-btn${addedId === p.id ? " added" : ""}`}
                    onClick={(e) => handleAdd(p.id, e)}
                  >
                    {addedId === p.id ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const nextErrors: { name?: string; email?: string } = {};
    if (!name) nextErrors.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSent(true);
  };

  return (
    <section id="contact" className="section contact-wrap">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <p className="eyebrow">Contact</p>
            <h2 className="contact-title">Come sit<br />in the cold.</h2>
            <div className="contact-lines">
              <p><strong>BRUMA Iced Drink Bar</strong><br />14 Lantern Row, Old Town</p>
              <p>Open daily, 9:00 — 22:00<br />hello@bruma.example</p>
            </div>
            <p className="demo-note">Demo contact form — messages are not sent anywhere.</p>
          </div>
          <div className="reveal">
            {sent ? (
              <div className="form-success" data-testid="form-success">
                <span className="serif">Thank you — message received.</span>
                <p>Demo only: nothing was actually sent. In a live build this would land in the bar&apos;s inbox.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <div className="field">
                  <label htmlFor="cf-name">Name</label>
                  <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Your name" />
                  {errors.name && <p className="field-error" data-testid="error-name">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
                  {errors.email && <p className="field-error" data-testid="error-email">{errors.email}</p>}
                </div>
                <div className="field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea id="cf-message" name="message" rows={4} placeholder="Tell us what you are craving…" />
                </div>
                <button type="submit" className="order-btn" data-testid="form-submit" style={{ alignSelf: "flex-start" }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
