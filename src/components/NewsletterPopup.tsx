"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Mail, CheckCircle2 } from "lucide-react";

const DISMISS_KEY = "petnest-newsletter-dismissed";

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(DISMISS_KEY)) return;

    const timer = setTimeout(() => setVisible(true), 12000);

    function onLeave(e: MouseEvent) {
      if (e.clientY < 10 && !sessionStorage.getItem(DISMISS_KEY)) {
        setVisible(true);
      }
    }
    document.addEventListener("mouseleave", onLeave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  function close() {
    setVisible(false);
    sessionStorage.setItem(DISMISS_KEY, "1");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // ignore
    }
    setSubmitted(true);
    sessionStorage.setItem(DISMISS_KEY, "1");
    setTimeout(() => setVisible(false), 2200);
  }

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-black/50 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-2xl"
          >
            <button onClick={close} aria-label="Close" className="absolute right-4 top-4 text-charcoal/40 hover:text-charcoal">
              <X size={20} />
            </button>
            {!submitted ? (
              <>
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-peach text-orange animate-paw-float">
                  <Mail size={30} />
                </div>
                <h3 className="font-serif-display text-2xl text-forest">Get 10% off your first order!</h3>
                <p className="mt-2 text-sm text-charcoal/60">
                  Join the PetNest pack for pet-care tips, deals & new arrivals straight to your inbox.
                </p>
                <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-full border border-forest/15 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange/40"
                  />
                  <button type="submit" className="btn-pop rounded-full bg-orange py-3 text-sm font-semibold text-white">
                    Claim My Discount
                  </button>
                </form>
                <button onClick={close} className="mt-3 text-xs text-charcoal/40 underline">
                  No thanks, I&apos;ll pay full price
                </button>
              </>
            ) : (
              <div className="py-6">
                <CheckCircle2 size={48} className="mx-auto mb-3 text-forest animate-scale-in" />
                <h3 className="font-serif-display text-xl text-forest">You&apos;re on the list! 🐾</h3>
                <p className="mt-1 text-sm text-charcoal/60">Use code WELCOME10 at checkout.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
