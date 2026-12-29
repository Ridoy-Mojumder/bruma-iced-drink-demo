import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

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
  description: "Dark premium multi-page demo for an iced drink bar: GSAP drink-switch hero, menu, shop with fly-to-cart, story and contact pages.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
