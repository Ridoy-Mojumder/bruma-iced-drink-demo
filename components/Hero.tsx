"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { drinks } from "@/data/drinks";

const AUTO_MS = 6000;
// Hero "Order Now" adds the current drink's bottled equivalent.
const DRINK_PRODUCT: Record<string, string> = {
  "iced-latte": "latte-bottle",
  "iced-chocolate": "chocolate-bottle",
  "iced-matcha": "matcha-bottle",
  "iced-lemon-tea": "lemon-tea-bottle",
};
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&'";

const INGREDIENT_SLOTS = [
  { left: "32%", top: "13%", size: 84, blur: 0, depth: 18, rotate: -14 },
  { left: "63%", top: "11%", size: 60, blur: 2, depth: 30, rotate: 20 },
  { left: "67%", top: "63%", size: 88, blur: 0, depth: 12, rotate: 8 },
  { left: "23%", top: "68%", size: 54, blur: 2.5, depth: 34, rotate: -24 },
  { left: "36%", top: "76%", size: 64, blur: 1, depth: 22, rotate: 16 },
];

function scrambleTo(el: HTMLElement, finalText: string, duration = 750) {
  const start = performance.now();
  let raf = 0;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const settled = Math.floor(p * finalText.length);
    let out = finalText.slice(0, settled);
    for (let i = settled; i < finalText.length; i++) {
      out += finalText[i] === " " ? " " : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    }
    el.textContent = out;
    if (p < 1) raf = requestAnimationFrame(tick);
    else el.textContent = finalText;
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

export default function Hero({ onOrder }: { onOrder: (productId: string, sourceImg: HTMLImageElement | null) => void }) {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const prevGlassRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const orderRef = useRef<HTMLButtonElement>(null);
  const [ordered, setOrdered] = useState(false);
  const orderedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressTween = useRef<gsap.core.Tween | null>(null);
  const indexRef = useRef(0);
  const lockRef = useRef(0);
  const reducedRef = useRef(false);

  const drink = drinks[index];

  const goTo = useCallback((next: number) => {
    const wrapped = ((next % drinks.length) + drinks.length) % drinks.length;
    if (wrapped === indexRef.current) return;
    setPrevIndex(indexRef.current);
    indexRef.current = wrapped;
    setIndex(wrapped);
  }, []);

  const next = useCallback(() => goTo(indexRef.current + 1), [goTo]);

  // Drink-change animation
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedRef.current = reduced;
    const d = drinks[index];
    // Hero background tint follows the drink colour in the glass.
    const colorVars = {
      "--hero-bg": d.colors.bg,
      "--hero-disc": d.colors.disc,
      "--hero-marquee": d.colors.marquee,
      "--hero-accent": d.colors.accent,
    };
    if (reduced) {
      gsap.set(heroRef.current, colorVars);
    } else {
      gsap.to(heroRef.current, { ...colorVars, duration: 0.9, ease: "power2.inOut", overwrite: "auto" });
    }
    let cancel1 = () => {};
    let cancel2 = () => {};
    if (title1Ref.current && title2Ref.current) {
      if (reduced) {
        title1Ref.current.textContent = d.name;
        title2Ref.current.textContent = d.secondLine;
      } else {
        cancel1 = scrambleTo(title1Ref.current, d.name);
        cancel2 = scrambleTo(title2Ref.current, d.secondLine, 900);
      }
    }
    if (!reduced) {
      // Sequential glass change, same centre x throughout: the old glass
      // fades/rises out in place FIRST, only then does the new glass enter.
      // Never two glasses side by side, never a horizontal shift.
      const leaving = prevIndex;
      const hasPrev = leaving !== null && prevGlassRef.current !== null;
      if (hasPrev) {
        gsap.to(prevGlassRef.current, {
          opacity: 0, y: -30, scale: 0.98, duration: 0.34, ease: "power2.in", overwrite: "auto",
          onComplete: () => setPrevIndex((cur) => (cur === leaving ? null : cur)),
        });
      }
      gsap.fromTo(
        glassRef.current,
        { opacity: 0, y: 42, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.68, delay: hasPrev ? 0.32 : 0, ease: "power3.out", overwrite: "auto" }
      );
      gsap.fromTo([descRef.current, orderRef.current], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.18, stagger: 0.1, ease: "power3.out" });
      gsap.fromTo(".ingredient", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.8, delay: 0.15, stagger: 0.07, ease: "power3.out" });
    } else {
      setPrevIndex(null);
    }
    // Idle float for ingredients
    const floats = reduced
      ? []
      : gsap.utils.toArray<HTMLElement>(".ingredient").map((el, i) =>
          gsap.to(el, { y: i % 2 ? 12 : -12, rotation: i % 2 ? 5 : -5, duration: 3 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.9 })
        );
    // Auto-rotate progress
    progressTween.current?.kill();
    if (!reduced && progressRef.current) {
      gsap.set(progressRef.current, { width: "0%" });
      progressTween.current = gsap.to(progressRef.current, {
        width: "100%",
        duration: AUTO_MS / 1000,
        ease: "none",
        onComplete: () => next(),
      });
      const hero = heroRef.current;
      if (hero?.matches(":hover")) progressTween.current.pause();
    }
    return () => {
      cancel1();
      cancel2();
      floats.forEach((t) => t.kill());
    };
  }, [index, next]);

  // Wheel / keyboard / swipe / parallax / hover-pause
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lockRef.current < 950) {
        e.preventDefault();
        return;
      }
      const dir = e.deltaY > 12 ? 1 : e.deltaY < -12 ? -1 : 0;
      if (!dir) return;
      const atEdge = (dir === 1 && indexRef.current === drinks.length - 1) || (dir === -1 && indexRef.current === 0);
      if (atEdge) return; // release: let the page scroll
      e.preventDefault();
      lockRef.current = now;
      goTo(indexRef.current + dir);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(indexRef.current + 1);
      if (e.key === "ArrowLeft") goTo(indexRef.current - 1);
    };
    let touchX = 0;
    const onTouchStart = (e: TouchEvent) => { touchX = e.touches[0].clientX; };
    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) goTo(indexRef.current + (dx < 0 ? 1 : -1));
    };
    const onMove = (e: MouseEvent) => {
      if (reducedRef.current) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      // Glass itself never shifts horizontally — it stays centred on the
      // disc; only the floating ingredients parallax.
      document.querySelectorAll<HTMLElement>(".ingredient").forEach((el) => {
        const depth = Number(el.dataset.depth || 16);
        gsap.to(el, { x: nx * depth, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      });
      void ny;
    };
    const onEnter = () => progressTween.current?.pause();
    const onLeave = () => progressTween.current?.resume();
    hero.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    hero.addEventListener("touchstart", onTouchStart, { passive: true });
    hero.addEventListener("touchend", onTouchEnd, { passive: true });
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseenter", onEnter);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      hero.removeEventListener("touchstart", onTouchStart);
      hero.removeEventListener("touchend", onTouchEnd);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseenter", onEnter);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, [goTo]);

  const marqueeText = `${drink.marquee} · `.repeat(3);

  return (
    <section ref={heroRef} className="hero" data-testid="hero" data-drink={drink.id} aria-label={`${drink.name} hero`}>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>
      <div className="hero-disc" aria-hidden="true" />

      {drink.ingredientImages.map((src, i) => {
        const slot = INGREDIENT_SLOTS[i % INGREDIENT_SLOTS.length];
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${drink.id}-${src}`}
            className="ingredient"
            data-depth={slot.depth}
            src={src}
            alt=""
            aria-hidden="true"
            style={{
              left: slot.left,
              top: slot.top,
              width: slot.size,
              filter: slot.blur ? `blur(${slot.blur}px)` : undefined,
              transform: `rotate(${slot.rotate}deg)`,
            }}
          />
        );
      })}

      {prevIndex !== null && (
        <div ref={prevGlassRef} className="hero-glass" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={drinks[prevIndex].heroImage} alt="" style={{ transform: `translateX(${drinks[prevIndex].glassOffsetX}%)` }} />
        </div>
      )}
      <div ref={glassRef} className="hero-glass">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={drink.heroImage} alt={drink.imageAlt} style={{ transform: `translateX(${drink.glassOffsetX}%)` }} />
      </div>

      <div className="hero-left">
        <div className="hero-text">
          <h1 className="hero-title">
            <span ref={title1Ref}>{drink.name}</span>
            <br />
            <span ref={title2Ref} className="line2">{drink.secondLine}</span>
          </h1>
          <p ref={descRef} className="hero-desc">{drink.description}</p>
        </div>
        <button
          ref={orderRef}
          type="button"
          className="order-btn"
          data-testid="hero-order"
          onClick={() => {
            const img = glassRef.current?.querySelector<HTMLImageElement>("img") ?? null;
            onOrder(DRINK_PRODUCT[drink.id], img);
            setOrdered(true);
            if (orderedTimer.current) clearTimeout(orderedTimer.current);
            orderedTimer.current = setTimeout(() => setOrdered(false), 1600);
          }}
        >
          {ordered ? "Added to Cart ✓" : "Order Now"}
        </button>
      </div>

      <div className="hero-right">
        <p className="hero-tagline">Cold by design,<br />poured with patience.</p>
        <p className="hero-tagline-sub">Small batches, clear ice, nothing rushed — since the first pour.</p>
      </div>

      <div className="hero-thumbs">
        <div className="thumb-row" role="tablist" aria-label="Choose a drink">
          {drinks.map((d, i) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={d.name}
              data-testid={`thumb-${d.id}`}
              className={`thumb${i === index ? " active" : ""}`}
              onClick={() => goTo(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.thumbImage} alt="" />
              {i === index && <span ref={progressRef} className="thumb-progress" />}
            </button>
          ))}
        </div>
        <p className="hero-hint">Scroll, swipe or use arrow keys</p>
      </div>
    </section>
  );
}
