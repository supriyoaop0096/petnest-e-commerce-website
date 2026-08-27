import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { eq, ne, desc } from "drizzle-orm";
import { Clock, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  if (!post) return { title: "Post Not Found — PetNest" };
  return { title: `${post.title} — PetNest Blog`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  if (!post) notFound();

  const relatedPosts = await db.select().from(blogPosts).where(ne(blogPosts.slug, slug)).orderBy(desc(blogPosts.createdAt)).limit(3);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <Link href="/blog" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-orange">
        <ArrowLeft size={15} /> Back to Blog
      </Link>
      <span className="rounded-full bg-peach px-3 py-1 text-xs font-semibold text-forest uppercase">{post.category}</span>
      <h1 className="mt-3 font-serif-display text-4xl text-forest leading-tight">{post.title}</h1>
      <div className="mt-3 flex items-center gap-3 text-sm text-charcoal/50">
        <span>By {post.author}</span>
        <span>·</span>
        <span className="flex items-center gap-1"><Clock size={13} /> {post.readMinutes} min read</span>
      </div>
      <div className="mt-6 aspect-[16/9] overflow-hidden rounded-3xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
      </div>
      <div className="mt-8 flex flex-col gap-4 text-base leading-relaxed text-charcoal/80">
        {post.content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-14 border-t border-forest/10 pt-8">
        <h2 className="font-serif-display text-2xl text-forest mb-4">More from the blog</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {relatedPosts.map((rp) => (
            <Link key={rp.id} href={`/blog/${rp.slug}`} className="card-lift overflow-hidden rounded-2xl border border-forest/10 bg-white">
              <div className="aspect-video overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={rp.coverImage} alt={rp.title} className="h-full w-full object-cover" />
              </div>
              <p className="p-3 text-sm font-semibold line-clamp-2">{rp.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
