import Link from "next/link";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { desc } from "drizzle-orm";
import { Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pet Care Blog — PetNest",
  description: "Expert pet care tips, grooming guides and breed advice for Indian pet parents.",
};

export default async function BlogPage() {
  const posts = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="font-serif-display text-4xl text-forest">Pet Care Tips &amp; Guides</h1>
        <p className="mt-3 text-charcoal/60">Expert advice from vets & groomers to keep your pets happy and healthy.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="card-lift flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white">
            <div className="aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <span className="w-fit rounded-full bg-peach px-2.5 py-0.5 text-[10px] font-semibold text-forest uppercase">{post.category}</span>
              <p className="font-semibold text-lg leading-snug">{post.title}</p>
              <p className="text-sm text-charcoal/60 line-clamp-3">{post.excerpt}</p>
              <div className="mt-auto flex items-center justify-between text-xs text-charcoal/40">
                <span>By {post.author}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {post.readMinutes} min read</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
