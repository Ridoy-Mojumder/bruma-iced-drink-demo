import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { ContactSection } from "@/components/Sections";
import Faq from "@/components/Faq";
import { hours } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact — BRUMA Iced Drink Bar",
  description: "Visit BRUMA at 14 Lantern Row, opening hours and a demo contact form.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHead
        eyebrow="Contact"
        title="Come sit"
        titleEm="in the cold."
        sub="Find us at 14 Lantern Row, Old Town — or send a note below. Demo form, messages are not sent."
      />
      <section className="section section-tight-top">
        <div className="container">
          <div className="contact-photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/v5/contact-cafe.jpg" alt="Small cafe storefront at dusk with warm glowing windows" />
          </div>
          <div className="visit-strip reveal">
            <div>
              <h3>Address</h3>
              <p>14 Lantern Row, Old Town</p>
            </div>
            {hours.map((h) => (
              <div key={h.days}>
                <h3>{h.days}</h3>
                <p>{h.time}</p>
              </div>
            ))}
            <div>
              <h3>Write to us</h3>
              <p>hello@bruma.example</p>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
      <section className="section section-alt">
        <div className="container faq-wrap">
          <div className="section-head reveal">
            <p className="eyebrow">Quick Answers</p>
            <h2 className="section-title">Before you <em>write.</em></h2>
          </div>
          <div className="reveal">
            <Faq limit={3} />
          </div>
        </div>
      </section>
    </main>
  );
}
