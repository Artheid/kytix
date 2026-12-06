export function SkeletonLoader({ rows = 4 }: { rows?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading utility workspace"
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-zinc-900/60"
    >
      <div className="flex items-center justify-between gap-4 pb-6">
        <div className="space-y-2.5">
          <div className="skeleton-shimmer h-6 w-52 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-80 max-w-full rounded-md" />
        </div>
        <div className="skeleton-shimmer h-9 w-28 rounded-xl" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          {Array.from({ length: rows }).map((_, i) => (
            <div
              key={i}
              className="skeleton-shimmer h-10 rounded-xl"
              style={{ width: `${100 - (i % 3) * 12}%` }}
            />
          ))}
        </div>
        <div className="skeleton-shimmer h-48 rounded-xl" />
      </div>
    </div>
  );
}
