"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="font-serif-display text-4xl text-forest">Get in Touch</h1>
        <p className="mt-3 text-charcoal/60">Questions about an order, product or your pet&apos;s needs? We&apos;re here to help.</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-peach text-orange"><Phone size={18} /></span>
            <div>
              <p className="font-semibold">Call Us</p>
              <p className="text-sm text-charcoal/60">+91 99999 99999 (10am - 7pm, Mon-Sat)</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-peach text-orange"><Mail size={18} /></span>
            <div>
              <p className="font-semibold">Email Us</p>
              <p className="text-sm text-charcoal/60">support@petnest.in</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-peach text-orange"><MessageCircle size={18} /></span>
            <div>
              <p className="font-semibold">WhatsApp</p>
              <p className="text-sm text-charcoal/60">Chat with us instantly via the bubble ↘</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-peach text-orange"><MapPin size={18} /></span>
            <div>
              <p className="font-semibold">Head Office</p>
              <p className="text-sm text-charcoal/60">4th Floor, Pawsome Tower, Bengaluru, Karnataka 560103</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-forest/10 bg-white p-6">
          {submitted ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <CheckCircle2 size={44} className="text-forest animate-scale-in" />
              <p className="font-semibold text-lg">Message sent!</p>
              <p className="text-sm text-charcoal/60">Our team will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="flex flex-col gap-4"
            >
              <input required placeholder="Your Name" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <input required type="email" placeholder="Email" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <input placeholder="Order ID (optional)" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <textarea required rows={5} placeholder="How can we help?" className="rounded-xl border border-forest/15 px-4 py-2.5 text-sm outline-none" />
              <button className="btn-pop rounded-full bg-orange py-3 text-sm font-semibold text-white">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
