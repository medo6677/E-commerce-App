import { Skeleton } from "@/components/ui/skeleton";

export default function CategorySubcategoriesLoading() {
  return (
    <main className="w-full bg-background min-h-[calc(100vh-200px)]">
      {/* Header Skeleton */}
      <header className="flex min-h-[180px] items-center bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6">
          <Skeleton className="h-3.5 w-48 bg-white/25" />

          <div className="mt-3 flex items-center gap-4">
            <Skeleton className="size-14 shrink-0 rounded-xl bg-white/25" />
            <div className="space-y-2">
              <Skeleton className="h-7 w-44 bg-white/25" />
              <Skeleton className="h-4 w-60 bg-white/20" />
            </div>
          </div>
        </div>
      </header>

      {/* Subcategories Grid Skeleton */}
      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-4 h-5 w-56" />

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <Skeleton className="size-10 rounded-lg" />
              <Skeleton className="mt-4 h-4 w-3/4" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
