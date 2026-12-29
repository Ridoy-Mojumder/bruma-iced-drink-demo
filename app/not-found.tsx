import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="container not-found-inner">
        <p className="eyebrow">404 — Lost in the cold</p>
        <h1 className="section-title">This glass is <em>empty.</em></h1>
        <p className="section-sub">The page you are looking for melted away. The drinks, however, are still cold.</p>
        <div className="cta-row">
          <Link href="/" className="order-btn">Back home</Link>
          <Link href="/menu" className="order-btn">See the menu</Link>
        </div>
      </div>
    </main>
  );
}
