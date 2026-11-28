import { Skeleton } from "@/components/ui/skeleton";

export default function SubcategoryProductsLoading() {
  return (
    <main className="w-full min-h-[calc(100vh-200px)] bg-background">
      {/* Header Skeleton */}
      <header className="flex min-h-[180px] items-center bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6">
          <Skeleton className="h-3.5 w-60 bg-white/25" />

          <div className="mt-3 flex items-center gap-4">
            <Skeleton className="size-14 shrink-0 rounded-xl bg-white/25" />
            <div className="space-y-2">
              <Skeleton className="h-7 w-44 bg-white/25" />
              <Skeleton className="h-4 w-56 bg-white/20" />
            </div>
          </div>
        </div>
      </header>

      {/* Products Grid Skeleton */}
      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-5 flex items-center justify-between">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-4 w-32" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-5">
          {[...Array(10)].map((_, index) => (
            <div
              key={index}
              className="flex h-[394px] flex-col justify-between rounded-lg border border-slate-200 bg-white p-4"
            >
              <Skeleton className="h-48 w-full rounded-md" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3.5 w-24" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-20" />
                <Skeleton className="size-10 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
