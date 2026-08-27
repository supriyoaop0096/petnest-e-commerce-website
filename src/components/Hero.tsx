"use client";

import Link from "next/link";
import { ArrowUpRight, Play, ArrowRight, Plus, Star } from "lucide-react";

const AVATARS = [
  "https://images.pexels.com/photos/7752806/pexels-photo-7752806.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mint">
      {/* Mobile / Tablet layout */}
      <div className="lg:hidden px-5 pt-8 pb-4 text-center">
        <h1 className="font-serif-display text-forest leading-[0.95] text-[clamp(36px,10vw,56px)]">
          <span className="inline-block animate-word-pop">Everything</span>{" "}
          <span className="inline-block animate-word-pop delay-200">Your</span>
          <br />
          <span className="inline-block animate-word-pop delay-300">Pet</span>{" "}
          <span className="inline-block animate-word-pop delay-400">Loves</span>
        </h1>
        <p className="mt-3 animate-fade-up delay-500 text-sm text-charcoal/70 max-w-sm mx-auto">
          Food, grooming, toys & apparel for dogs and cats — delivered fresh across India.
        </p>
        <Link
          href="/products"
          className="btn-pop mt-5 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white animate-fade-up delay-600"
        >
          Explore Products <ArrowRight size={16} />
        </Link>

        <div className="mt-6 flex gap-3 animate-fade-up delay-700">
          <Link href="/grooming" className="relative flex-1 aspect-square overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/19145874/pexels-photo-19145874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Grooming kit" className="h-full w-full object-cover" />
            <span className="absolute bottom-2 left-2 right-2 rounded-full bg-white/90 py-1.5 text-[11px] font-semibold text-forest text-center">
              Grooming Kits
            </span>
          </Link>
          <Link href="/breeds" className="relative flex-1 aspect-[3/4] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/31534264/pexels-photo-31534264.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Shop by breed" className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-white">
                <Play size={16} fill="white" />
              </span>
            </span>
            <span className="absolute bottom-2 left-2 right-2 rounded-full bg-white/90 py-1.5 text-[11px] font-semibold text-forest text-center">
              Shop by Breed
            </span>
          </Link>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 animate-fade-up delay-800 text-sm">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {AVATARS.map((a) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={a} src={a} alt="" className="h-7 w-7 rounded-full border-2 border-mint object-cover" />
              ))}
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-mint bg-forest text-white">
                <Plus size={12} />
              </span>
            </div>
            <span className="font-semibold text-forest">50K+ happy pets</span>
          </div>
          <div className="h-4 w-px bg-forest/20" />
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-orange text-orange" />
            <span className="font-semibold text-forest">4.8</span>
          </div>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:block relative h-[86vh] min-h-[640px] max-h-[900px]">
        <div className="absolute inset-x-0 top-0 z-[5] px-12 pt-16 text-center">
          <h1 className="font-serif-display text-forest leading-[0.95] tracking-tight text-[clamp(60px,7vw,104px)]">
            <span className="inline-block animate-word-pop">Everything</span>
            <br />
            <span className="inline-block animate-word-pop delay-200">Your</span>{" "}
            <span className="inline-block animate-word-pop delay-300">Pets</span>{" "}
            <span className="inline-block animate-word-pop delay-400">Love</span>
          </h1>
        </div>

        {/* Left product card */}
        <Link
          href="/grooming"
          className="animate-slide-in-left delay-600 absolute left-12 top-[70px] z-[6] w-[clamp(160px,14vw,240px)]"
        >
          <div className="relative aspect-[260/257] overflow-hidden rounded-2xl shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/19145883/pexels-photo-19145883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Grooming kit" className="h-full w-full object-cover" />
            <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-forest text-white">
              <ArrowUpRight size={16} />
            </span>
          </div>
          <p className="mt-2 text-sm text-charcoal/70">Complete Grooming Kit</p>
          <p className="font-bold text-forest">₹1,499</p>
        </Link>

        {/* Right video card */}
        <div className="animate-slide-in-right delay-700 absolute right-12 top-[70px] z-[6] w-[clamp(120px,10vw,170px)]">
          <div className="relative aspect-[177/287] overflow-hidden rounded-2xl shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/31534264/pexels-photo-31534264.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Grooming tips video" className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-6 grid place-items-center">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-white shadow-lg">
                <Play size={16} fill="white" />
              </span>
            </span>
          </div>
          <p className="mt-2 text-xs text-charcoal/70 text-center">Watch grooming tips on Instagram &amp; YouTube</p>
        </div>

        {/* Bottom 3 images */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end">
          <div className="relative flex-1 overflow-hidden" style={{ maxHeight: "min(62vh, 50vw)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/33456401/pexels-photo-33456401.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Golden retriever"
              className="animate-photo-reveal delay-700 block h-auto w-full object-cover"
            />
            <div className="absolute bottom-[clamp(20px,4vh,50px)] left-6 animate-scale-in delay-1000 rounded-2xl bg-white/90 px-4 py-3">
              <p className="text-2xl font-bold text-forest leading-none">50K+</p>
              <p className="text-xs text-charcoal/60">Happy pet parents</p>
            </div>
          </div>
          <div className="relative flex-[1.3] overflow-hidden" style={{ maxHeight: "min(78vh, 64vw)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/17186345/pexels-photo-17186345.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Happy dogs"
              className="animate-photo-reveal delay-600 block h-auto w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-[clamp(20px,4vh,50px)] flex flex-col items-center gap-3 animate-scale-in delay-1100">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-white drop-shadow">Best Products for Your Pet</h2>
              <Link href="/products" className="btn-pop flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white">
                Explore Products <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="relative flex-1 overflow-hidden" style={{ maxHeight: "min(62vh, 50vw)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/28587792/pexels-photo-28587792.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Persian cat"
              className="animate-photo-reveal delay-800 block h-auto w-full object-cover"
            />
            <div className="absolute bottom-[clamp(20px,4vh,50px)] right-6 flex items-center gap-1.5 rounded-2xl bg-white/90 px-4 py-3 animate-scale-in delay-1200">
              <Star size={18} className="fill-orange text-orange" />
              <span className="font-bold text-forest">4.8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
