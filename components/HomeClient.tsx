"use client";

import { useCallback, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import CartDrawer, { type CartItems } from "./CartDrawer";
import { ContactSection, Footer, MenuSection, ShopSection, useReveal } from "./Sections";
import { flyToCart } from "./flyToCart";

const STORAGE_KEY = "bruma-cart-v2";

export default function HomeClient() {
  const [cart, setCart] = useState<CartItems>({});
  const [cartOpen, setCartOpen] = useState(false);
  useReveal();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setCart(JSON.parse(raw) as CartItems);
    } catch {
      // storage unavailable — cart simply starts empty
    }
  }, []);

  // Functional updates: fly-to-cart landings can arrive in quick
  // succession, so never add from a stale cart snapshot.
  const updateCart = useCallback((fn: (prev: CartItems) => CartItems) => {
    setCart((prev) => {
      const next = fn(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const addToCart = useCallback(
    (id: string) => updateCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 })),
    [updateCart]
  );

  // Add with fly-to-cart animation; item + badge land when flight ends.
  const addWithFlight = useCallback(
    (id: string, sourceImg: HTMLImageElement | null, bare = false) =>
      flyToCart(sourceImg, () => addToCart(id), { bare }),
    [addToCart]
  );

  const setQty = useCallback(
    (id: string, qty: number) =>
      updateCart((prev) => {
        const next = { ...prev };
        if (qty <= 0) delete next[id];
        else next[id] = qty;
        return next;
      }),
    [updateCart]
  );

  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);

  return (
    <>
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <main id="top">
        <Hero onOrder={(productId, img) => addWithFlight(productId, img, true)} />
        <MenuSection />
        <ShopSection onAdd={(id, img) => addWithFlight(id, img)} />
        <ContactSection />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onSetQty={setQty} />
    </>
  );
}
