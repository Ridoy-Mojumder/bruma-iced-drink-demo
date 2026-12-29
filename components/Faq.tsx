"use client";

import { useState } from "react";
import { faqs } from "@/data/content";

export default function Faq({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq-item${isOpen ? " open" : ""}`} key={item.q}>
            <button
              type="button"
              className="faq-q"
              data-testid={`faq-q-${i}`}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <p className="faq-a" data-testid={`faq-a-${i}`}>{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
