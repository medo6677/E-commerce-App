import { Skeleton } from "@/components/ui/skeleton";

export default function CategoriesLoading() {
  // Render categories loading state
  return (
    <>
      {/* Page Header Skeleton */}
      <div className="bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80] px-6 py-10">
        <div className="mx-auto max-w-[1440px] space-y-2">
          <div className="flex gap-2">
            <Skeleton className="h-4 w-10 bg-white/30" />
            <Skeleton className="h-4 w-4 bg-white/30" />
            <Skeleton className="h-4 w-20 bg-white/30" />
          </div>
          <Skeleton className="h-8 w-44 bg-white/30" />
          <Skeleton className="h-4 w-64 bg-white/30" />
        </div>
      </div>

      {/* Categories Grid Skeleton */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 rounded-xl border bg-card p-4"
            >
              <Skeleton className="h-24 w-full rounded-lg" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
