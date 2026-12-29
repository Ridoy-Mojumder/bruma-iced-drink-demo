import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { ShopSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Shop — BRUMA Iced Drink Bar",
  description: "Bottled iced drinks and pantry staples. Demo shop with a working cart.",
};

export default function ShopPage() {
  return (
    <main>
      <PageHead
        eyebrow="The Shop"
        title="Take the cold"
        titleEm="home with you."
        sub="Bottled this morning, plus the pantry behind the bar. Demo shop — the cart works, checkout does not."
      />
      <ShopSection heading={false} />
    </main>
  );
}
