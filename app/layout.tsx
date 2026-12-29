import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

// Display serif: Cormorant Garamond (chosen over Fraunces / Marcellus / Playfair
// after same-hero comparison — most premium/editorial against the dark bg).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "BRUMA — Iced Drink Bar (Next.js + GSAP demo)",
  description: "Dark premium demo landing for an iced drink bar: GSAP drink-switch hero, menu, working demo cart and contact form.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
