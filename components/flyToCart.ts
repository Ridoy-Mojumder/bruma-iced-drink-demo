import gsap from "gsap";

/**
 * Fly-to-cart: clone the source image, arc it to the navbar cart icon
 * (~0.9s, scale down to ~42px, slight rotation), pulse the cart on
 * landing, then call onLand (which adds the item + increments badge).
 * Reduced motion / missing elements: instant onLand, no flight.
 * Rapid clicks each spawn their own clone and land in order — the
 * cart add itself is functional-state based, so nothing double-adds
 * or gets lost.
 */
export function flyToCart(
  sourceImg: HTMLImageElement | null,
  onLand: () => void,
  opts: { bare?: boolean } = {}
) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cartBtn = document.querySelector<HTMLElement>('[data-testid="cart-button"]');
  if (reduced || !sourceImg || !cartBtn) {
    onLand();
    return;
  }

  const src = sourceImg.getBoundingClientRect();
  const cart = cartBtn.getBoundingClientRect();
  if (src.width === 0 || cart.width === 0) {
    onLand();
    return;
  }

  // Start size: source size capped so a tall hero glass / big card
  // photo does not cover the screen while flying.
  const startW = Math.min(src.width, 190, window.innerWidth * 0.38);
  const startH = startW * (src.height / src.width);
  const startX = src.left + src.width / 2 - startW / 2;
  const startY = src.top + src.height / 2 - startH / 2;
  const endScale = 42 / startW;
  const dx = cart.left + cart.width / 2 - (startX + startW / 2);
  const dy = cart.top + cart.height / 2 - (startY + startH / 2);

  const clone = document.createElement("img");
  clone.src = sourceImg.currentSrc || sourceImg.src;
  clone.alt = "";
  clone.setAttribute("aria-hidden", "true");
  clone.dataset.testid = "fly-clone";
  clone.className = opts.bare ? "fly-clone fly-clone-bare" : "fly-clone";
  Object.assign(clone.style, {
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${startW}px`,
    height: `${startH}px`,
  });
  document.body.appendChild(clone);

  const DURATION = 1.0;
  // Arc peak: rise, but never fly the clone centre above 84px
  // (shop cards sit near the top — an uncapped arc leaves the screen).
  const startCenterY = startY + startH / 2;
  const arcY = Math.max(dy * 0.3 - 110, 84 - startCenterY);
  const tl = gsap.timeline({
    onComplete: () => {
      clone.remove();
      onLand();
      // Cart pulse + badge pop at landing
      gsap.fromTo(cartBtn, { scale: 1 }, { scale: 1.22, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" });
      requestAnimationFrame(() => {
        const badge = cartBtn.querySelector<HTMLElement>(".cart-count");
        if (badge) gsap.fromTo(badge, { scale: 0.4 }, { scale: 1, duration: 0.45, ease: "back.out(3)" });
      });
    },
  });
  // Horizontal: smooth in-out. Vertical: rise into an arc, then drop
  // into the cart — together they read as a bezier-ish flight path.
  tl.to(clone, { x: dx, duration: DURATION, ease: "power2.inOut" }, 0)
    .to(clone, { y: arcY, duration: DURATION * 0.45, ease: "power2.out" }, 0)
    .to(clone, { y: dy, duration: DURATION * 0.55, ease: "power2.in" }, DURATION * 0.45)
    .to(clone, { scale: endScale, rotation: 7, duration: DURATION, ease: "power2.inOut" }, 0)
    .to(clone, { opacity: 0.25, duration: 0.18, ease: "power1.in" }, DURATION - 0.18);
}
