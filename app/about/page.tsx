import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { gallery, processSteps, stats, values } from "@/data/content";

export const metadata: Metadata = {
  title: "About — BRUMA Iced Drink Bar",
  description: "The story behind BRUMA: clear ice, strong pours and drinks made to order. Demo concept.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHead
        eyebrow="Our Story"
        title="Born from a"
        titleEm="hot afternoon."
        sub="BRUMA is a fictional iced drink bar created as a design demo — but the obsession behind it is real."
      />

      <section className="section section-tight-top">
        <div className="container">
          <div className="about-hero-photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/v5/about-hero.jpg" alt="Dark drink bar counter with bottled iced drinks and warm pendant light" />
          </div>
          <div className="about-copy reveal">
            <h2 className="section-title">Why does iced coffee <em>go weak?</em></h2>
            <p className="body-text">
              That was the first question. Small ice, weak pours, syrup doing the work of flavour —
              most cold drinks are designed to melt. BRUMA was imagined the other way: big clear
              ice that barely melts, espresso pulled strong, matcha whisked fresh, lemons cut when
              you order. A drink that tastes the same at the last sip as the first.
            </p>
            <p className="body-text">
              Four signatures anchor the menu — latte, chocolate, matcha and lemon tea — each with
              its own colour, ritual and floating ingredients. Everything else on this site exists
              to serve those four glasses.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">What We Hold To</p>
            <h2 className="section-title">Three quiet <em>rules.</em></h2>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card reveal" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.detail}</p>
              </article>
            ))}
          </div>
          <div className="stats-row reveal">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
          <p className="demo-note reveal">Demo figures for this concept — not real business numbers.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">The Ritual</p>
            <h2 className="section-title">Slow work, <em>cold glass.</em></h2>
            <p className="section-sub">The same three rituals from the home page, in a little more detail.</p>
          </div>
          <div className="ritual-list">
            {processSteps.map((step, i) => (
              <article className="ritual-row reveal" key={step.title}>
                <span className="ritual-num">0{i + 1}</span>
                <div className="ritual-text">
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title">Inside the <em>cold corner.</em></h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure className="gallery-item reveal" key={item.image}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="about-cta reveal">
            <h2 className="section-title">Thirsty <em>yet?</em></h2>
            <div className="cta-row">
              <Link href="/menu" className="order-btn">See the menu</Link>
              <Link href="/shop" className="order-btn">Shop bottles</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
