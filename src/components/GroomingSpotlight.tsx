import Link from "next/link";
import { Scissors, ArrowRight } from "lucide-react";

export default function GroomingSpotlight() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-forest text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center">
        <div className="p-8 sm:p-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-orange">
            <Scissors size={14} /> Grooming Spotlight
          </span>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-4xl leading-tight">
            Salon-quality grooming, at home.
          </h2>
          <p className="mt-3 text-white/70 max-w-md">
            Explore our curated grooming bundles — shampoos, brushes, nail clippers & dryers picked by
            professional groomers for every coat type.
          </p>
          <Link
            href="/grooming"
            className="btn-pop mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white"
          >
            Explore Grooming <ArrowRight size={16} />
          </Link>
        </div>
        <div className="relative h-64 md:h-full min-h-[280px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/19145895/pexels-photo-19145895.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
            alt="Dog grooming session"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
