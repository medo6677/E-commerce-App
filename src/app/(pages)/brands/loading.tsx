import { Skeleton } from "@/components/ui/skeleton";

export default function BrandsLoading() {
  // Render brands loading state
  return (
    <main>
      {/* Page Header Skeleton */}
      <div className="bg-gradient-to-br from-violet-600 via-violet-500 to-purple-400 px-6 py-10">
        <div className="mx-auto max-w-[1440px] space-y-2">
          <div className="flex gap-2">
            <Skeleton className="h-4 w-10 bg-white/30" />
            <Skeleton className="h-4 w-4 bg-white/30" />
            <Skeleton className="h-4 w-16 bg-white/30" />
          </div>
          <Skeleton className="h-8 w-40 bg-white/30" />
          <Skeleton className="h-4 w-56 bg-white/30" />
        </div>
      </div>

      {/* Brands Grid Skeleton */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 rounded-xl border bg-card p-4"
            >
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
