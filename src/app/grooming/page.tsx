import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCategoriesMap, serializeProduct } from "@/lib/queries";
import ProductGrid from "@/components/ProductGrid";
import RevealSection from "@/components/RevealSection";
import GroomingConsultForm from "./GroomingConsultForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Grooming Services & Products — PetNest",
  description: "Salon-quality grooming kits, tools and consultation for dogs and cats.",
};

const BEFORE_AFTER = [
  {
    before: "https://images.pexels.com/photos/19145883/pexels-photo-19145883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    after: "https://images.pexels.com/photos/19145874/pexels-photo-19145874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "Shih Tzu — full bath & trim",
  },
  {
    before: "https://images.pexels.com/photos/19145895/pexels-photo-19145895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    after: "https://images.pexels.com/photos/31534264/pexels-photo-31534264.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Pomeranian — deshedding & blow dry",
  },
];

const TIPS = [
  { title: "Brush before you bathe", text: "Always deshed and detangle before a bath — water tightens knots and makes them harder to remove." },
  { title: "Use lukewarm water", text: "Hot water can dry out skin. Lukewarm water keeps coats soft and comfortable." },
  { title: "Dry ears thoroughly", text: "Trapped moisture in ears (especially floppy-eared breeds) can lead to infections." },
  { title: "Trim nails every 3-4 weeks", text: "Overgrown nails affect posture and can cause pain while walking." },
];

export default async function GroomingPage() {
  const catMap = await getCategoriesMap();
  const groomingCatId = [...catMap.entries()].find(([, slug]) => slug === "grooming")?.[0];
  const rows = groomingCatId
    ? await db.select().from(products).where(eq(products.categoryId, groomingCatId))
    : [];
  const groomingProducts = rows.map((r) => serializeProduct(r, "grooming"));

  return (
    <div>
      <div className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-orange">
            ✨ Grooming, Simplified
          </span>
          <h1 className="mt-4 font-serif-display text-4xl sm:text-5xl">Salon-Quality Grooming at Home</h1>
          <p className="mt-3 max-w-xl mx-auto text-white/70">
            Professional-grade shampoos, brushes, clippers & dryers — plus free grooming guides from certified
            groomers.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 flex flex-col gap-16">
        <RevealSection>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-forest mb-5">Grooming Bundles & Tools</h2>
          <ProductGrid products={groomingProducts} />
        </RevealSection>

        <RevealSection>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-forest mb-5 text-center">Before &amp; After Transformations</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {BEFORE_AFTER.map((item) => (
              <div key={item.caption} className="overflow-hidden rounded-2xl border border-forest/10 bg-white">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.before} alt="Before grooming" className="h-48 w-full object-cover sm:h-56" />
                    <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white">BEFORE</span>
                  </div>
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.after} alt="After grooming" className="h-48 w-full object-cover sm:h-56" />
                    <span className="absolute right-2 top-2 rounded-full bg-orange px-2 py-0.5 text-[10px] font-bold text-white">AFTER</span>
                  </div>
                </div>
                <p className="p-4 text-sm font-medium text-charcoal/70">{item.caption}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-forest mb-5">Grooming Tips from the Pros</h2>
              <div className="flex flex-col gap-4">
                {TIPS.map((tip) => (
                  <div key={tip.title} className="rounded-2xl border border-forest/10 bg-white p-4">
                    <p className="font-semibold text-forest">{tip.title}</p>
                    <p className="mt-1 text-sm text-charcoal/60">{tip.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <GroomingConsultForm />
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
