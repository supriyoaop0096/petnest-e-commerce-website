import { db } from "@/db";
import { products, blogPosts } from "@/db/schema";
import { eq, sql, desc } from "drizzle-orm";
import Hero from "@/components/Hero";
import TrendingSearches from "@/components/TrendingSearches";
import CategoryTiles from "@/components/CategoryTiles";
import ProductCarouselSection from "@/components/ProductCarouselSection";
import BreedCard from "@/components/BreedCard";
import ScrollCarousel from "@/components/ScrollCarousel";
import GroomingSpotlight from "@/components/GroomingSpotlight";
import DealsTabs from "@/components/DealsTabs";
import BlogPreview from "@/components/BlogPreview";
import NewsletterInline from "@/components/NewsletterInline";
import TrustBadges from "@/components/TrustBadges";
import RevealSection from "@/components/RevealSection";
import Link from "next/link";
import { getAllCategories, getAllBreeds, serializeProduct, getCategoriesMap } from "@/lib/queries";

export const dynamic = "force-dynamic";

async function getTaggedProducts(tag: string, limit = 10) {
  const catMap = await getCategoriesMap();
  const rows = await db
    .select()
    .from(products)
    .where(sql`${products.tags} @> ${JSON.stringify([tag])}::jsonb`)
    .limit(limit);
  return rows.map((r) => serializeProduct(r, catMap.get(r.categoryId)));
}

export default async function HomePage() {
  const [categories, breeds, popular, bestsellers, newArrivals, deals, posts] = await Promise.all([
    getAllCategories(),
    getAllBreeds(),
    (async () => {
      const catMap = await getCategoriesMap();
      const rows = await db.select().from(products).orderBy(desc(products.reviewCount)).limit(12);
      return rows.map((r) => serializeProduct(r, catMap.get(r.categoryId)));
    })(),
    getTaggedProducts("bestseller", 8),
    getTaggedProducts("new", 8),
    getTaggedProducts("deal", 8),
    db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt)).limit(3),
  ]);

  return (
    <div>
      <Hero />
      <TrendingSearches />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-16 pb-20">
        <RevealSection>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-forest mb-5">Shop by Category</h2>
          <CategoryTiles categories={categories} />
        </RevealSection>

        <RevealSection>
          <ProductCarouselSection
            title="Popular Products"
            subtitle="Loved by pet parents across India"
            products={popular}
            viewAllHref="/products"
          />
        </RevealSection>

        <RevealSection>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-forest">Shop by Breed</h2>
              <p className="mt-1 text-sm text-charcoal/60">Curated essentials for your pet&apos;s exact needs</p>
            </div>
            <Link href="/breeds" className="text-sm font-semibold text-orange hover:underline shrink-0">
              View All Breeds →
            </Link>
          </div>
          <ScrollCarousel itemClassName="w-[200px] sm:w-[220px]">
            {breeds.slice(0, 12).map((breed) => (
              <BreedCard key={breed.id} breed={breed} />
            ))}
          </ScrollCarousel>
        </RevealSection>

        <RevealSection>
          <GroomingSpotlight />
        </RevealSection>

        <RevealSection>
          <DealsTabs bestsellers={bestsellers} newArrivals={newArrivals} deals={deals} />
        </RevealSection>

        <RevealSection>
          <BlogPreview
            posts={posts.map((p) => ({
              id: p.id,
              slug: p.slug,
              title: p.title,
              excerpt: p.excerpt,
              content: p.content,
              coverImage: p.coverImage,
              category: p.category,
              author: p.author,
              readMinutes: p.readMinutes,
              createdAt: p.createdAt.toISOString(),
            }))}
          />
        </RevealSection>

        <RevealSection>
          <NewsletterInline />
        </RevealSection>

        <RevealSection>
          <TrustBadges />
        </RevealSection>
      </div>
    </div>
  );
}
