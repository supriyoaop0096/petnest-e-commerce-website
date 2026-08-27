import RevealSection from "@/components/RevealSection";
import { PawPrint, Heart, ShieldCheck, Truck } from "lucide-react";

export const metadata = { title: "About Us — PetNest" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
      <RevealSection>
        <div className="text-center max-w-2xl mx-auto">
          <span className="grid mx-auto h-16 w-16 place-items-center rounded-full bg-peach text-orange">
            <PawPrint size={28} />
          </span>
          <h1 className="mt-5 font-serif-display text-4xl text-forest">Our Story</h1>
          <p className="mt-4 text-charcoal/70 leading-relaxed">
            PetNest was born out of a simple frustration: finding trustworthy, high-quality products for our own
            pets in India was harder than it should be. Founded in 2021 by a small team of pet parents and
            veterinarians, we set out to build a one-stop destination for everything a dog or cat could need —
            from breed-specific nutrition to salon-quality grooming tools — all delivered reliably across India,
            with honest pricing in rupees and zero guesswork.
          </p>
        </div>
      </RevealSection>

      <RevealSection className="mt-16">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-forest/10 bg-white p-6 text-center">
            <Heart size={28} className="mx-auto text-coral" />
            <p className="mt-3 font-semibold">50,000+ Happy Pets</p>
            <p className="mt-1 text-sm text-charcoal/60">Trusted by pet parents in 200+ Indian cities</p>
          </div>
          <div className="rounded-2xl border border-forest/10 bg-white p-6 text-center">
            <ShieldCheck size={28} className="mx-auto text-orange" />
            <p className="mt-3 font-semibold">Vet-Approved Products</p>
            <p className="mt-1 text-sm text-charcoal/60">Every product is reviewed by our in-house vet panel</p>
          </div>
          <div className="rounded-2xl border border-forest/10 bg-white p-6 text-center">
            <Truck size={28} className="mx-auto text-forest" />
            <p className="mt-3 font-semibold">Pan-India Delivery</p>
            <p className="mt-1 text-sm text-charcoal/60">Fast dispatch within 24-48 hours, COD available</p>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="mt-16 text-center">
        <h2 className="font-serif-display text-3xl text-forest">Our Mission</h2>
        <p className="mt-3 max-w-2xl mx-auto text-charcoal/70">
          To make premium pet care accessible, joyful and stress-free for every Indian pet parent — one wagging
          tail and one happy purr at a time.
        </p>
      </RevealSection>
    </div>
  );
}
