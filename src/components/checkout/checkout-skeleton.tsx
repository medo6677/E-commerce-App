import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export function CheckoutSkeleton() {
  return (
    <>
      {/* Header Skeleton */}
      <div className="w-full space-y-3 pb-2">
        <Skeleton className="h-4 w-44" />
        <div className="flex items-center gap-3.5 pt-1">
          <Skeleton className="size-11 sm:size-12 rounded-xl shrink-0" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-52" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
      </div>

      {/* Back to Cart Link Skeleton */}
      <div className="mt-5 flex justify-end">
        <Skeleton className="h-4 w-28" />
      </div>

      {/* Main 2-Column Layout */}
      <div className="mt-4 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Shipping Address + Payment Method */}
        <div className="space-y-6 lg:col-span-8">
          {/* Shipping Address Card Skeleton */}
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            <div className="bg-muted/50 p-4 sm:p-5 space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3.5 w-56" />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-24 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
            </div>
          </div>

          {/* Payment Method Card Skeleton */}
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            <div className="bg-muted/50 p-4 sm:p-5 space-y-2">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-3.5 w-52" />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary Skeleton */}
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="w-full rounded-xl border border-border bg-card overflow-hidden shadow-xs">
            <div className="p-4 sm:p-5 bg-muted/50 space-y-2">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-3 w-28" />
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              {/* Mini Cart Items */}
              <div className="space-y-2.5">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-1">
                      <Skeleton className="size-11 rounded-md shrink-0" />
                      <div className="space-y-1.5 flex-1">
                        <Skeleton className="h-3.5 w-3/4" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                    </div>
                    <Skeleton className="h-4 w-16" />
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <Separator className="my-2" />
                <div className="flex items-center justify-between">
                  <Skeleton className="h-5 w-14" />
                  <Skeleton className="h-6 w-24" />
                </div>
              </div>

              <Skeleton className="h-11 w-full rounded-lg" />

              <div className="flex items-center justify-center gap-4 pt-1">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
