import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailsLoading() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 my-6">
      {/* Breadcrumb Skeleton */}
      <div className="flex items-center gap-2 mb-4">
        <Skeleton className="h-4 w-10" />
        <Skeleton className="h-4 w-3" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-3" />
        <Skeleton className="h-4 w-40" />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-12 gap-6 py-5">
        {/* Left: Image Slider */}
        <div className="md:order-1 col-span-12 md:col-span-4 order-2 overflow-hidden rounded-2xl p-3 shadow-sm bg-white">
          <Skeleton className="h-72 w-full rounded-xl" />
          <div className="flex gap-2 mt-3 justify-center">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-14 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="col-span-12 md:col-span-8 order-1 rounded-2xl p-5 shadow-sm bg-white space-y-4">
          {/* Brand badge */}
          <Skeleton className="h-5 w-24 rounded-full" />
          {/* Title */}
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-5 w-1/2" />

          {/* Rating */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-16" />
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-6 w-16" />
          </div>

          {/* Category */}
          <div className="flex gap-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-28" />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-11 flex-1 rounded-md" />
            <Skeleton className="h-11 w-11 rounded-md" />
            <Skeleton className="h-11 w-11 rounded-md" />
          </div>
        </div>
      </div>

      {/* Tabs Skeleton */}
      <div className="mt-6 rounded-xl border p-4 space-y-3">
        <div className="flex gap-4 border-b pb-3">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
        <Skeleton className="h-4 w-3/4" />
      </div>

      {/* Related Products Skeleton */}
      <div className="mt-8 space-y-4">
        <Skeleton className="h-6 w-48" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="min-w-[200px] rounded-xl border bg-card p-3 space-y-2">
              <Skeleton className="h-40 w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-8 w-full rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
