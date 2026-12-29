"use client";

import { useEffect, useState } from "react";

export default function Navbar({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.82);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav${solid ? " solid" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="wordmark">BRUMA<span>.</span></a>
        <nav className="nav-links" aria-label="Main">
          <a href="#top">Home</a>
          <a href="#menu">Menu</a>
          <a href="#shop">Shop</a>
          <a href="#contact">Contact</a>
          <button type="button" className="cart-btn" data-testid="cart-button" onClick={onCartOpen} aria-label={`Open cart, ${cartCount} items`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
              <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
            </svg>
            {cartCount > 0 && <span className="cart-count" data-testid="cart-count">{cartCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}
