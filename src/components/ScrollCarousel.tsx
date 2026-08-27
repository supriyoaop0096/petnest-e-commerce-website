"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ScrollCarousel({
  children,
  itemClassName = "w-[220px] sm:w-[240px]",
}: {
  children: React.ReactNode;
  itemClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function scroll(dir: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <button
        onClick={() => scroll(-1)}
        aria-label="Scroll left"
        className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg sm:grid hover:bg-peach"
      >
        <ChevronLeft size={20} />
      </button>
      <div
        ref={ref}
        className="scrollbar-hide flex gap-4 overflow-x-auto scroll-smooth pb-2"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} className={`shrink-0 ${itemClassName}`} style={{ scrollSnapAlign: "start" }}>
                {child}
              </div>
            ))
          : children}
      </div>
      <button
        onClick={() => scroll(1)}
        aria-label="Scroll right"
        className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg sm:grid hover:bg-peach"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
