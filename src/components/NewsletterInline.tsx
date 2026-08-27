"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

export default function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("loading");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // ignore
    }
    setStatus("done");
  }

  return (
    <div className="rounded-3xl bg-peach/60 p-8 sm:p-12 text-center">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-orange text-white">
        <Mail size={24} />
      </div>
      <h2 className="font-serif-display text-2xl sm:text-3xl text-forest">Join the PetNest Pack</h2>
      <p className="mt-2 text-sm text-charcoal/60 max-w-md mx-auto">
        Get pet-care tips, exclusive deals & new arrivals delivered to your inbox.
      </p>
      {status !== "done" ? (
        <form onSubmit={handleSubmit} className="mt-5 mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-full border border-forest/15 bg-white px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-orange/40"
          />
          <button type="submit" disabled={status === "loading"} className="btn-pop rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      ) : (
        <div className="mt-5 flex items-center justify-center gap-2 text-forest font-semibold animate-scale-in">
          <CheckCircle2 size={20} /> Subscribed! Check your inbox for a welcome treat 🐾
        </div>
      )}
    </div>
  );
}
