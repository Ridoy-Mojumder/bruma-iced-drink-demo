"use client";

import Hero from "@/components/Hero";
import { useCart } from "@/components/CartContext";
import {
  FaqSection,
  FeaturedSection,
  NewsletterCta,
  ProcessSection,
  ReviewsSection,
  StoryTeaser,
  VisitSection,
} from "@/components/HomeSections";

export default function HomePage() {
  const { addWithFlight } = useCart();
  return (
    <main>
      <Hero onOrder={(productId, img) => addWithFlight(productId, img, true)} />
      <StoryTeaser />
      <ProcessSection />
      <FeaturedSection />
      <ReviewsSection />
      <VisitSection />
      <FaqSection />
      <NewsletterCta />
    </main>
  );
}
