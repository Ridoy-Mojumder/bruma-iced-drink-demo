"use client";

import { useEffect } from "react";
import { formatPrice, products } from "@/data/drinks";

export type CartItems = Record<string, number>;

interface Props {
  open: boolean;
  items: CartItems;
  onClose: () => void;
  onSetQty: (id: string, qty: number) => void;
}

export default function CartDrawer({ open, items, onClose, onSetQty }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const lines = products.filter((p) => (items[p.id] ?? 0) > 0);
  const subtotal = lines.reduce((sum, p) => sum + p.price * (items[p.id] ?? 0), 0);

  return (
    <>
      <div className={`drawer-backdrop${open ? " open" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`drawer${open ? " open" : ""}`} aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drawer-head">
          <span className="serif">Your Cart</span>
          <button type="button" onClick={onClose} aria-label="Close cart" style={{ fontSize: 22, lineHeight: 1 }}>×</button>
        </div>
        <div className="drawer-body">
          {lines.length === 0 && <p className="cart-empty">Your cart is empty. Add a bottled drink or something from the pantry.</p>}
          {lines.map((p) => (
            <div className="cart-line" key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.imageAlt} />
              <div className="cart-line-main">
                <span className="cart-line-name">{p.name}</span>
                <span className="cart-line-price">{formatPrice(p.price)}</span>
                <div className="qty-row">
                  <button type="button" className="qty-btn" aria-label={`Decrease ${p.name}`} onClick={() => onSetQty(p.id, (items[p.id] ?? 0) - 1)}>−</button>
                  <span data-testid={`qty-${p.id}`}>{items[p.id]}</span>
                  <button type="button" className="qty-btn" aria-label={`Increase ${p.name}`} onClick={() => onSetQty(p.id, (items[p.id] ?? 0) + 1)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="subtotal-row">
            <span>Subtotal</span>
            <span className="serif" data-testid="cart-subtotal">{formatPrice(subtotal)}</span>
          </div>
          <button type="button" className="checkout-btn">Checkout</button>
          <p className="demo-note">Demo only — no real checkout or payment.</p>
        </div>
      </aside>
    </>
  );
}
