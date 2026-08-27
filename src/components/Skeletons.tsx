export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-forest/10 overflow-hidden">
      <div className="skeleton-shimmer aspect-square w-full" />
      <div className="p-3 flex flex-col gap-2">
        <div className="skeleton-shimmer h-3 w-3/4 rounded" />
        <div className="skeleton-shimmer h-3 w-1/2 rounded" />
        <div className="skeleton-shimmer h-4 w-1/3 rounded" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
