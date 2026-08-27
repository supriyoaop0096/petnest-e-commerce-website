"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    category: "Orders & Shipping",
    id: "shipping",
    items: [
      { q: "How long does delivery take?", a: "Orders are dispatched within 24-48 hours and typically delivered in 3-6 business days, depending on your location." },
      { q: "Do you offer free shipping?", a: "Yes! Orders above ₹999 qualify for free shipping. Orders below that incur a flat ₹79 shipping fee." },
      { q: "Is Cash on Delivery (COD) available?", a: "Yes, COD is available for most pincodes across India, alongside UPI, cards, net banking and EMI options." },
    ],
  },
  {
    category: "Products",
    id: "products",
    items: [
      { q: "Are your products vet-approved?", a: "Yes, all food and grooming products go through review by our in-house veterinary panel before being listed." },
      { q: "How do I choose the right size for apparel?", a: "Each apparel product page includes a detailed size chart based on your pet's weight and body length." },
      { q: "Can I get product recommendations for my pet's breed?", a: "Absolutely — add your pet's breed to your profile in My Account, or browse our Shop by Breed collections." },
    ],
  },
  {
    category: "Returns & Refunds",
    id: "returns",
    items: [
      { q: "What is your return policy?", a: "We offer 7-day returns on unopened, unused products in original packaging. See our full Return & Refund Policy for details." },
      { q: "How long do refunds take?", a: "Refunds are processed within 5-7 business days after we receive the returned item." },
    ],
  },
  {
    category: "Account",
    id: "account",
    items: [
      { q: "Do I need an account to place an order?", a: "No, guest checkout is available. However, creating an account lets you track orders, save addresses and manage pet profiles." },
      { q: "Can I log in with just my mobile number?", a: "Yes, we support OTP-based mobile login in addition to email/password login." },
    ],
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-serif-display text-4xl text-forest text-center">Frequently Asked Questions</h1>
      <div className="mt-10 flex flex-col gap-10">
        {FAQS.map((section) => (
          <div key={section.category} id={section.id}>
            <h2 className="font-semibold text-lg text-forest mb-3">{section.category}</h2>
            <div className="flex flex-col gap-2">
              {section.items.map((item) => {
                const key = `${section.category}-${item.q}`;
                const isOpen = open === key;
                return (
                  <div key={key} className="rounded-2xl border border-forest/10 bg-white overflow-hidden">
                    <button
                      onClick={() => setOpen(isOpen ? null : key)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-medium">{item.q}</span>
                      <ChevronDown size={18} className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && <p className="px-5 pb-4 text-sm text-charcoal/65 animate-fade-up">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
