"use client";

import Link from "next/link";
import { featuredDrinks, hours, processSteps, reviews } from "@/data/content";
import { formatPrice } from "@/data/drinks";
import Faq from "./Faq";
import NewsletterForm from "./NewsletterForm";

export function StoryTeaser() {
  return (
    <section className="section">
      <div className="container split">
        <div className="split-photo reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/v5/story-bar.jpg" alt="Barista pouring espresso over cold milk and clear ice in a dark cafe" loading="lazy" />
        </div>
        <div className="split-text reveal">
          <p className="eyebrow">Our Story</p>
          <h2 className="section-title">Born from a <em>hot afternoon.</em></h2>
          <p className="body-text">
            BRUMA started with one question: why does every iced drink taste watered down by the
            third sip? The answer became a bar built around clear ice, strong pours and fruit
            cut to order — cold drinks that stay themselves to the end.
          </p>
          <p className="body-text">
            Four signatures, one counter, nothing from a dispenser. This is a demo concept, but
            the obsession is real.
          </p>
          <Link href="/about" className="order-btn">Read the story</Link>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">How It&apos;s Made</p>
          <h2 className="section-title">Slow work, <em>cold glass.</em></h2>
          <p className="section-sub">Three quiet rituals behind every pour — no shortcuts, no syrups doing the heavy lifting.</p>
        </div>
        <div className="process-grid">
          {processSteps.map((step, i) => (
            <article className="process-card reveal" key={step.title}>
              <div className="process-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={step.image} alt={step.imageAlt} loading="lazy" />
                <span className="process-num">0{i + 1}</span>
              </div>
              <div className="process-text">
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Featured Drinks</p>
          <h2 className="section-title">The four <em>signatures.</em></h2>
          <p className="section-sub">Start here. Each one is built to order over clear ice.</p>
        </div>
        <div className="featured-grid">
          {featuredDrinks.map((drink) => (
            <Link href={drink.href} className="featured-card reveal" key={drink.name}>
              <div className="featured-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={drink.image} alt={drink.imageAlt} loading="lazy" />
              </div>
              <div className="featured-text">
                <h3>{drink.name}</h3>
                <p className="featured-detail">{drink.detail}</p>
                <p className="featured-foot"><span>{formatPrice(drink.price)}</span><span className="text-link">See menu →</span></p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Kind Words</p>
          <h2 className="section-title">People come back <em>for the cold.</em></h2>
          <p className="section-sub">Demo reviews for this concept — invented names, honest ambitions.</p>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <figure className="review-card reveal" key={review.name}>
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VisitSection() {
  return (
    <section className="section">
      <div className="container split split-reverse">
        <div className="split-text reveal">
          <p className="eyebrow">Visit Us</p>
          <h2 className="section-title">Find the <em>cold corner.</em></h2>
          <p className="body-text">14 Lantern Row, Old Town — a small dark bar with warm light and colder glasses.</p>
          <div className="hours-list">
            {hours.map((h) => (
              <div className="hours-row" key={h.days}>
                <span>{h.days}</span>
                <span className="menu-dots" aria-hidden="true" />
                <span>{h.time}</span>
              </div>
            ))}
          </div>
          <Link href="/contact" className="order-btn">Plan a visit</Link>
        </div>
        <div className="split-photo reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/v5/visit-cafe.jpg" alt="Moody cafe interior with dark wood counter and warm pendant lights" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section section-alt">
      <div className="container faq-wrap">
        <div className="section-head reveal">
          <p className="eyebrow">Questions</p>
          <h2 className="section-title">Before you <em>order.</em></h2>
        </div>
        <div className="reveal">
          <Faq />
        </div>
      </div>
    </section>
  );
}

export function NewsletterCta() {
  return (
    <section className="section newsletter-cta">
      <div className="container newsletter-inner reveal">
        <p className="eyebrow">The Cold Letter</p>
        <h2 className="section-title">First taste, <em>once a month.</em></h2>
        <p className="section-sub">New seasonal pours and small-batch bottles, announced to the list before the counter.</p>
        <NewsletterForm />
      </div>
    </section>
  );
}
