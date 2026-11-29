import { Skeleton } from "@/components/ui/skeleton";

export default function ForgetPasswordLoading() {
  return (
    <div className="my-6 grid w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm lg:grid-cols-2">
      <section className="hidden flex-col justify-center border-r border-slate-100 bg-[#fbfdfb] px-12 py-10 lg:flex">
        <Skeleton className="mx-auto aspect-[1.35] w-full max-w-md rounded-2xl" />
        <div className="mx-auto mt-6 w-full max-w-md space-y-3">
          <Skeleton className="mx-auto h-7 w-56" />
          <Skeleton className="mx-auto h-4 w-full" />
          <Skeleton className="mx-auto h-4 w-4/5" />
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-3 text-center">
            <Skeleton className="mx-auto h-6 w-28" />
            <Skeleton className="mx-auto h-8 w-52" />
            <Skeleton className="mx-auto h-4 w-64 max-w-full" />
          </div>

          <div className="flex items-center justify-center gap-4">
            <Skeleton className="size-9 rounded-full" />
            <Skeleton className="h-0.5 w-12" />
            <Skeleton className="size-9 rounded-full" />
            <Skeleton className="h-0.5 w-12" />
            <Skeleton className="size-9 rounded-full" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-11 w-full rounded-lg" />
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>

          <Skeleton className="h-11 w-full rounded-lg" />
          <Skeleton className="mx-auto h-4 w-36" />
        </div>
      </section>
    </div>
  );
}
