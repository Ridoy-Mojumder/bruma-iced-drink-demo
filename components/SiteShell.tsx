"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CartProvider, useCart } from "./CartContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

function ShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const { cart, cartOpen, setCartOpen, setQty } = useCart();

  // Fade-through-dark page transition (reference reel behaviour):
  // overlay starts opaque on route change, fades out over ~0.5s.
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(overlay, { opacity: 0, pointerEvents: "none" });
      return;
    }
    if (firstRender.current) {
      firstRender.current = false;
      gsap.fromTo(overlay, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power2.out", pointerEvents: "none" });
      return;
    }
    gsap.fromTo(
      overlay,
      { opacity: 1, pointerEvents: "auto" },
      { opacity: 0, duration: 0.55, ease: "power2.out", pointerEvents: "none", delay: 0.05 }
    );
  }, [pathname]);

  // Scroll reveals, re-registered per page.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <>
      <div ref={overlayRef} className="page-transition" aria-hidden="true" />
      <Navbar />
      {children}
      <Footer />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onSetQty={setQty} />
    </>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ShellInner>{children}</ShellInner>
    </CartProvider>
  );
}
