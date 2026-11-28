import { Skeleton } from "@/components/ui/skeleton";

function SidebarSkeleton() {
  return (
    <div className="hidden lg:flex flex-col gap-6 w-[240px]">
      {/* Categories */}
      <div className="space-y-3">
        <Skeleton className="h-5 w-28" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-32" />
          </div>
        ))}
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-6 w-full rounded-full" />
        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-7 w-16 rounded-full" />
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-3">
        <Skeleton className="h-5 w-20" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-4 w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ToolbarSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="h-9 flex-1 rounded-md" />
      <Skeleton className="h-9 w-36 rounded-md" />
    </div>
  );
}

function ProductCardSkeleton() {
  return (
    <div className="rounded-xl border bg-card p-3 space-y-3">
      <Skeleton className="h-48 w-full rounded-lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      <Skeleton className="h-9 w-full rounded-md" />
    </div>
  );
}

export default function ProductsLoading() {
  return (
    <main className="w-full">
      {/* Page Header Skeleton */}
      <div className="bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80] px-6 py-10">
        <div className="mx-auto max-w-[1440px] space-y-2">
          <div className="flex gap-2">
            <Skeleton className="h-4 w-10 bg-white/30" />
            <Skeleton className="h-4 w-4 bg-white/30" />
            <Skeleton className="h-4 w-20 bg-white/30" />
          </div>
          <Skeleton className="h-8 w-48 bg-white/30" />
          <Skeleton className="h-4 w-64 bg-white/30" />
        </div>
      </div>

      {/* Content */}
      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <SidebarSkeleton />

          <div className="space-y-5">
            <ToolbarSkeleton />
            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
            {/* Pagination */}
            <div className="flex justify-center gap-2 pt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-9 w-9 rounded-md" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
