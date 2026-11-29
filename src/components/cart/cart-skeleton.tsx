import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export function CartSkeleton() {
  // Cart loading placeholder
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mt-6">
      {/* Left Column: Cart Items Skeleton */}
      <div className="lg:col-span-8 space-y-4">
        <div className="space-y-3">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 w-full">
                  <Skeleton className="size-20 sm:size-24 rounded-lg shrink-0" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-5 w-3/4 max-w-[240px]" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <div className="flex items-center gap-2 pt-1">
                      <Skeleton className="size-7 rounded-md" />
                      <Skeleton className="h-4 w-6" />
                      <Skeleton className="size-7 rounded-md" />
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto self-end sm:self-stretch pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60 gap-4">
                  <Skeleton className="size-8 rounded-lg" />
                  <div className="space-y-1 text-right">
                    <Skeleton className="h-3 w-10 ml-auto" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Actions Skeleton */}
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>

      {/* Right Column: Order Summary Skeleton */}
      <div className="lg:col-span-4 lg:sticky lg:top-24">
        <div className="w-full rounded-xl border border-border bg-card overflow-hidden shadow-xs">
          <div className="p-4 sm:p-5 bg-muted/50 space-y-2">
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3 w-28" />
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            <Skeleton className="h-14 w-full rounded-lg" />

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

            <Skeleton className="h-9 w-full rounded-lg" />
            <Skeleton className="h-11 w-full rounded-lg" />

            <div className="flex items-center justify-center gap-4 pt-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
