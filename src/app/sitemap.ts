import type { MetadataRoute } from "next";
import { db } from "@/db";
import { products, blogPosts, breeds } from "@/db/schema";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://petnest.example.com";

  const [allProducts, allPosts, allBreeds] = await Promise.all([
    db.select({ slug: products.slug }).from(products),
    db.select({ slug: blogPosts.slug }).from(blogPosts),
    db.select({ slug: breeds.slug }).from(breeds),
  ]);

  const staticRoutes = [
    "",
    "/products",
    "/breeds",
    "/grooming",
    "/blog",
    "/about",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/returns",
    "/track-order",
    "/cart",
    "/wishlist",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = allProducts.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
  }));
  const blogRoutes = allPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(),
  }));
  const breedRoutes = allBreeds.map((b) => ({
    url: `${base}/products?breed=${b.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes, ...breedRoutes];
}
