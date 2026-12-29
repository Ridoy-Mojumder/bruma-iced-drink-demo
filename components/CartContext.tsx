"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { flyToCart } from "./flyToCart";

export type CartItems = Record<string, number>;

interface CartContextValue {
  cart: CartItems;
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addWithFlight: (id: string, sourceImg: HTMLImageElement | null, bare?: boolean) => void;
  setQty: (id: string, qty: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "bruma-cart-v2";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItems>({});
  const [cartOpen, setCartOpen] = useState(false);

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
    <CartContext.Provider value={{ cart, cartCount, cartOpen, setCartOpen, addWithFlight, setQty }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
