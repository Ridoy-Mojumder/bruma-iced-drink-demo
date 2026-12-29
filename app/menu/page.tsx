import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { MenuSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Menu — BRUMA Iced Drink Bar",
  description: "Coffee, chocolate, matcha and tea — every glass built to order over clear ice. Demo menu.",
};

export default function MenuPage() {
  return (
    <main>
      <PageHead
        eyebrow="The Menu"
        title="Four ways to"
        titleEm="stay cold."
        sub="Every glass is built to order over clear ice. Prices in USD, demo menu."
      />
      <MenuSection heading={false} />
    </main>
  );
}
