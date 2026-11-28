import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ProfileSkeleton() {
  return (
    <div className="grid items-start gap-5 md:grid-cols-[240px_minmax(0,1fr)] lg:gap-6">
      {/* Sidebar Card Skeleton */}
      <Card className="gap-3 rounded-xl border-slate-200 bg-white p-3 shadow-none">
        <Skeleton className="mx-2 mt-1 h-4 w-24" />
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5">
            <Skeleton className="size-7 rounded-md shrink-0" />
            <Skeleton className="h-3.5 w-24 flex-1" />
          </div>
          <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5">
            <Skeleton className="size-7 rounded-md shrink-0" />
            <Skeleton className="h-3.5 w-16 flex-1" />
          </div>
        </div>
      </Card>

      {/* Main Content Skeleton (Addresses Tab) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-3.5 w-48" />
          </div>
          <Skeleton className="h-8 w-28 rounded-md" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[...Array(2)].map((_, index) => (
            <Card
              key={index}
              className="gap-3 rounded-xl border-slate-200 bg-white p-4 shadow-none"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Skeleton className="size-9 rounded-lg shrink-0" />
                  <div className="space-y-1.5">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-36" />
                  </div>
                </div>
                <Skeleton className="size-8 rounded-md" />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-3.5 w-20" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
