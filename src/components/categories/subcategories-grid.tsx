import Link from "next/link";
import { ArrowLeft, Folder } from "lucide-react";
import type { SubcategoryT } from "@/types/productCard/subcategory";

interface SubcategoriesGridProps {
  categoryId: string;
  categoryName: string;
  subcategories: SubcategoryT[];
}

export function SubcategoriesGrid({
  categoryId,
  categoryName,
  subcategories,
}: SubcategoriesGridProps) {
  // Subcategory navigation grid
  return (
    <section
      aria-label={`Subcategories in ${categoryName}`}
      className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8"
    >
      {/* Back Link */}
      <Link
        href="/categories"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0AAD0A] sm:text-sm"
      >
        <ArrowLeft className="size-3.5" />
        <span>Back to Categories</span>
      </Link>

      {/* Count Heading */}
      <h2 className="mt-4 text-sm font-semibold text-slate-800 sm:text-base">
        {subcategories.length}{" "}
        {subcategories.length === 1 ? "Subcategory" : "Subcategories"} in{" "}
        {categoryName}
      </h2>

      {/* Subcategories Grid */}
      {subcategories.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-10 text-center text-sm text-slate-500">
          No subcategories found in {categoryName}.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {subcategories.map((sub) => (
            <Link
              key={sub._id}
              href={`/categories/${categoryId}/${sub._id}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-sm"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-50 text-[#0AAD0A] transition-colors group-hover:bg-[#0AAD0A] group-hover:text-white">
                <Folder className="size-5 fill-current" aria-hidden="true" />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-900 transition-colors group-hover:text-[#0AAD0A]">
                {sub.name}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
