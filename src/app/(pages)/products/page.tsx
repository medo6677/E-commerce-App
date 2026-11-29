import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse and filter all FreshCart products by category, brand, and price range.",
};

import { PageHeader } from "@/components/page-header";
import { ProductGrid } from "@/components/products/product-grid";
import { PaginationComponent } from "@/components/utils/Pagination";
import { ProductsFilterSidebar } from "@/components/products/filters/products-filter-sidebar";
import { ProductsToolbar } from "@/components/products/filters/products-toolbar";
import { getFilteredProducts } from "@/services/products/products.services";
import { getCategories } from "@/services/home/categories.services";
import { getBrands } from "@/services/brands/brands.sevices";

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    category?: string | string[];
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    keyword?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  // Read product filters
  const {
    page,
    limit,
    category,
    brand,
    minPrice,
    maxPrice,
    sort,
    keyword,
  } = await searchParams;

  // Normalize filter parameters
  const currentPage = Number(page) || 1;
  const currentLimit = Number(limit) || 40;
  const categoriesFilter = Array.isArray(category)
    ? category
    : category
      ? [category]
      : undefined;

  const [response, categories, brands] = await Promise.all([
    // Fetch filtered products
    getFilteredProducts({
      page: currentPage,
      limit: currentLimit,
      categories: categoriesFilter,
      brand,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sort,
      keyword,
    }),
    getCategories(),
    getBrands(),
  ]);

  const products = response?.data ?? [];
  const totalPages = response?.metadata?.numberOfPages || 1;

  return (
    <main className="w-full">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        icon={PackageSearch}
        title="All Products"
        description="Browse our wide range of products."
        background="bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80] text-white"
      />

      <section
        aria-label="Products"
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6"
      >
        <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* Left Filter Sidebar */}
          <ProductsFilterSidebar categories={categories} brands={brands} />

          {/* Right Content: Search + Sort + Grid + Pagination */}
          <div className="space-y-5">
            <ProductsToolbar totalResults={products.length} />

            <ProductGrid
              products={products}
              className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
            />

            <PaginationComponent
              currentPage={currentPage}
              totalPages={totalPages}
              limit={currentLimit}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
