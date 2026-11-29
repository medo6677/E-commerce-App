import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function WishlistSkeleton() {
  // Wishlist loading placeholder
  return (
    <Card className="gap-0 overflow-hidden rounded-xl border-slate-200 bg-white p-0 shadow-none">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] table-fixed text-left">
          <colgroup>
            <col className="w-[49%]" />
            <col className="w-[16%]" />
            <col className="w-[14%]" />
            <col className="w-[21%]" />
          </colgroup>
          <thead className="bg-slate-50/80">
            <tr>
              <th className="py-3 pl-3 pr-4 text-xs font-medium text-slate-500 sm:pl-4">
                Product
              </th>
              <th className="px-3 py-3 text-xs font-medium text-slate-500">
                Price
              </th>
              <th className="px-3 py-3 text-xs font-medium text-slate-500">
                Status
              </th>
              <th className="py-3 pl-3 pr-3 text-right text-xs font-medium text-slate-500 sm:pl-4 sm:pr-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {[...Array(4)].map((_, index) => (
              <tr key={index} className="border-t border-slate-100">
                <td className="py-3.5 pl-3 pr-4 sm:pl-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-14 shrink-0 rounded-lg sm:size-16" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4 max-w-[220px]" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3.5">
                  <Skeleton className="h-4 w-20" />
                </td>
                <td className="px-3 py-3.5">
                  <Skeleton className="h-5 w-16 rounded-full" />
                </td>
                <td className="py-3.5 pl-3 pr-3 sm:pl-4 sm:pr-4">
                  <div className="flex items-center justify-end gap-2">
                    <Skeleton className="h-8 w-24 rounded-md" />
                    <Skeleton className="size-8 rounded-md" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
