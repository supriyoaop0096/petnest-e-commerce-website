import { Star } from "lucide-react";

export default function StarRating({
  rating,
  size = 14,
  showValue = false,
}: {
  rating: number;
  size?: number;
  showValue?: boolean;
}) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, rating - (i - 1)));
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute text-charcoal/20" />
              <span className="absolute overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={size} className="text-orange fill-orange" />
              </span>
            </span>
          );
        })}
      </div>
      {showValue && <span className="text-xs font-semibold text-charcoal/70">{rating.toFixed(1)}</span>}
    </div>
  );
}
