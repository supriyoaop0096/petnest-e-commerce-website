"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

export default function GroomingConsultForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="h-fit rounded-2xl border border-forest/10 bg-white p-6">
      <div className="flex items-center gap-2 mb-1">
        <CalendarCheck size={20} className="text-orange" />
        <h3 className="font-semibold text-lg">Book a Free Grooming Consultation</h3>
      </div>
      <p className="text-sm text-charcoal/60 mb-4">
        Tell us about your pet and our grooming experts will recommend the right products & routine.
      </p>
      {submitted ? (
        <div className="flex flex-col items-center gap-2 py-8 text-center animate-scale-in">
          <CheckCircle2 size={40} className="text-forest" />
          <p className="font-semibold">Request received!</p>
          <p className="text-sm text-charcoal/60">Our team will reach out within 24 hours.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="flex flex-col gap-3"
        >
          <input required placeholder="Your Name" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
          <input required placeholder="Mobile Number" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
          <input required placeholder="Pet Breed" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
          <textarea placeholder="Tell us about your pet's coat / concerns" rows={3} className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
          <button type="submit" className="btn-pop rounded-full bg-forest py-3 text-sm font-semibold text-white">
            Request Consultation
          </button>
        </form>
      )}
    </div>
  );
}
