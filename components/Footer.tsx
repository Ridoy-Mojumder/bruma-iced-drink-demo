"use client";

import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { hours } from "@/data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <Link href="/" className="wordmark">BRUMA<span>.</span></Link>
            <p>An iced drink bar built around clear ice, real fruit and drinks made to order. Original demo concept — not a real shop.</p>
          </div>
          <div className="footer-col">
            <h3>Explore</h3>
            <Link href="/">Home</Link>
            <Link href="/menu">Menu</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h3>Visit</h3>
            <p>14 Lantern Row, Old Town</p>
            {hours.map((h) => (
              <p key={h.days}>{h.days}<br />{h.time}</p>
            ))}
          </div>
          <div className="footer-col footer-news">
            <h3>The Cold Letter</h3>
            <p>One short note a month — new drinks, first taste of seasonal pours.</p>
            <NewsletterForm compact />
          </div>
        </div>
        <div className="footer-base">
          <p>© {new Date().getFullYear()} BRUMA — demo concept. Photography AI-generated for this demo.</p>
          <p>Next.js + GSAP · Checkout, contact & newsletter are demo-only.</p>
        </div>
      </div>
    </footer>
  );
}
