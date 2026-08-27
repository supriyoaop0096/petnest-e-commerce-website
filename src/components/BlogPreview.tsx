import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/types";

export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-forest">Pet Care Tips & Guides</h2>
          <p className="mt-1 text-sm text-charcoal/60">Expert advice for happier, healthier pets</p>
        </div>
        <Link href="/blog" className="text-sm font-semibold text-orange hover:underline shrink-0">
          View All →
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="card-lift flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white">
            <div className="aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <span className="w-fit rounded-full bg-peach px-2.5 py-0.5 text-[10px] font-semibold text-forest uppercase">
                {post.category}
              </span>
              <p className="font-semibold leading-snug line-clamp-2">{post.title}</p>
              <p className="text-xs text-charcoal/60 line-clamp-2">{post.excerpt}</p>
              <span className="mt-auto flex items-center gap-1 text-[11px] text-charcoal/40">
                <Clock size={12} /> {post.readMinutes} min read
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
