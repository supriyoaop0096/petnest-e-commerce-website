"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppBubble() {
  const message = encodeURIComponent("Hi PetNest! I need help choosing the right product for my pet.");
  return (
    <a
      href={`https://wa.me/919999999999?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl btn-pop animate-fade-up"
      style={{ animationDelay: "1s" }}
    >
      <MessageCircle size={28} fill="white" className="text-[#25D366]" />
    </a>
  );
}
