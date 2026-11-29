"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Category } from "@/types/productCard/category";
import type { Brand } from "@/types/productCard/brand";

interface ProductsFilterSidebarProps {
  categories: Category[];
  brands: Brand[];
}

const PRICE_PRESETS = [
  { label: "Under 500", max: "500" },
  { label: "Under 1K", max: "1000" },
  { label: "Under 5K", max: "5000" },
  { label: "Under 10K", max: "10000" },
];

export function ProductsFilterSidebar({
  categories,
  brands,
}: ProductsFilterSidebarProps) {
  // Filter sidebar state
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectedCategories = searchParams.getAll("category");
  const selectedBrand = searchParams.get("brand") ?? "";
  const urlMinPrice = searchParams.get("minPrice") ?? "";
  const urlMaxPrice = searchParams.get("maxPrice") ?? "";

  const [minInput, setMinInput] = useState(urlMinPrice);
  const [maxInput, setMaxInput] = useState(urlMaxPrice);

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    Boolean(selectedBrand) ||
    Boolean(urlMinPrice) ||
    Boolean(urlMaxPrice) ||
    Boolean(searchParams.get("keyword"));

  function updateParams(mutator: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    mutator(params);
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function toggleCategory(categoryId: string) {
    updateParams((params) => {
      const current = params.getAll("category");
      params.delete("category");
      const next = current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId];
      next.forEach((id) => params.append("category", id));
    });
  }

  function toggleBrand(brandId: string) {
    updateParams((params) => {
      if (params.get("brand") === brandId) {
        params.delete("brand");
      } else {
        params.set("brand", brandId);
      }
    });
  }

  function applyPriceRange(minVal: string, maxVal: string) {
    updateParams((params) => {
      if (minVal.trim()) params.set("minPrice", minVal.trim());
      else params.delete("minPrice");

      if (maxVal.trim()) params.set("maxPrice", maxVal.trim());
      else params.delete("maxPrice");
    });
  }

  function clearAllFilters() {
    setMinInput("");
    setMaxInput("");
    router.push(pathname, { scroll: false });
  }

  return (
    <aside className="w-full">
      {/* Mobile Toggle Button */}
      <div className="mb-3 flex items-center justify-between lg:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="gap-2"
        >
          <SlidersHorizontal className="size-4" />
          <span>{mobileOpen ? "Hide Filters" : "Show Filters"}</span>
        </Button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
          >
            <RotateCcw className="size-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Filter Card */}
      <div
        className={`${
          mobileOpen ? "block" : "hidden"
        } rounded-xl border border-slate-200 bg-white p-4 shadow-2xs lg:block`}
      >
        {hasActiveFilters && (
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-semibold text-slate-700">
              Active Filters
            </span>
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
            >
              <RotateCcw className="size-3" />
              Reset
            </button>
          </div>
        )}

        {/* Categories */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Categories</h3>
          <div className="mt-3 max-h-56 space-y-2.5 overflow-y-auto pr-1">
            {categories.map((cat) => {
              const checked = selectedCategories.includes(cat._id);
              return (
                <label
                  key={cat._id}
                  className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleCategory(cat._id)}
                  />
                  <span className={checked ? "font-medium text-slate-900" : ""}>
                    {cat.name}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <Separator className="my-4" />

        {/* Price Range */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Price Range</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyPriceRange(minInput, maxInput);
            }}
            className="mt-3 space-y-2.5"
          >
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="mb-1 block text-[11px] text-slate-400">
                  Min (EGP)
                </span>
                <Input
                  type="number"
                  min={0}
                  placeholder="0"
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  onBlur={() => applyPriceRange(minInput, maxInput)}
                  className="h-8 text-xs"
                />
              </div>
              <div>
                <span className="mb-1 block text-[11px] text-slate-400">
                  Max (EGP)
                </span>
                <Input
                  type="number"
                  min={0}
                  placeholder="No limit"
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  onBlur={() => applyPriceRange(minInput, maxInput)}
                  className="h-8 text-xs"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {PRICE_PRESETS.map((preset) => {
                const isActive =
                  urlMaxPrice === preset.max &&
                  (!urlMinPrice || urlMinPrice === "0");
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setMinInput("0");
                      setMaxInput(preset.max);
                      applyPriceRange("0", preset.max);
                    }}
                    className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                      isActive
                        ? "border-[#0AAD0A] bg-emerald-50 text-[#0AAD0A]"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </form>
        </div>

        <Separator className="my-4" />

        {/* Brands */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Brands</h3>
          <div className="mt-3 max-h-56 space-y-2.5 overflow-y-auto pr-1">
            {brands.map((brand) => {
              const checked = selectedBrand === brand._id;
              return (
                <label
                  key={brand._id}
                  className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600 hover:text-slate-900"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleBrand(brand._id)}
                  />
                  <span className={checked ? "font-medium text-slate-900" : ""}>
                    {brand.name}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
