import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ProductGrid } from "@/components/products/product-grid";
import { PaginationComponent } from "@/components/utils/Pagination";
import {
  getCategoryById,
  getSubcategoriesByCategory,
} from "@/services/home/categories.services";
import { getFilteredProducts } from "@/services/products/products.services";

interface SubcategoryProductsPageProps {
  params: Promise<{ id: string; subId: string }>;
  searchParams: Promise<{
    page?: string;
    limit?: string;
  }>;
}

export async function generateMetadata({
  params,
}: SubcategoryProductsPageProps): Promise<Metadata> {
  // Load subcategory metadata
  const { id, subId } = await params;
  const [category, subcategories] = await Promise.all([
    getCategoryById(id),
    getSubcategoriesByCategory(id),
  ]);
  const sub = subcategories.find((s) => s._id === subId);

  return {
    title: sub?.name
      ? `${sub.name} - ${category.name}`
      : category?.name || "Subcategory",
    description: `Shop ${sub?.name || "products"} in ${category?.name || "FreshCart"} at great prices.`,
  };
}

export default async function SubcategoryProductsPage({
  params,
  searchParams,
}: SubcategoryProductsPageProps) {
  // Load subcategory products
  const { id, subId } = await params;
  const { page, limit } = await searchParams;

  const currentPage = Number(page) || 1;
  const currentLimit = Number(limit) || 40;

  const [category, subcategories, productsResponse] = await Promise.all([
    getCategoryById(id),
    getSubcategoriesByCategory(id),
    getFilteredProducts({
      subcategory: subId,
      page: currentPage,
      limit: currentLimit,
    }),
  ]);

  const currentSubcategory = subcategories.find((sub) => sub._id === subId);
  const subcategoryName = currentSubcategory?.name || "Subcategory";

  const products = productsResponse?.data ?? [];
  const totalPages = productsResponse?.metadata?.numberOfPages || 1;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    { label: category.name, href: `/categories/${id}` },
    { label: subcategoryName },
  ];

  return (
    <main className="w-full min-h-[calc(100vh-200px)] bg-background">
      {/* Green Gradient Header */}
      <header className="flex min-h-[180px] items-center bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80] text-white">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6">
          <Breadcrumb>
            <BreadcrumbList className="gap-2 text-xs text-white/75">
              {breadcrumbs.map((breadcrumb, index) => (
                <Fragment key={`${breadcrumb.label}-${index}`}>
                  {index > 0 && (
                    <BreadcrumbSeparator className="text-white/70 [&>svg]:size-3" />
                  )}
                  <BreadcrumbItem>
                    {index === breadcrumbs.length - 1 ? (
                      <BreadcrumbPage className="font-medium text-white">
                        {breadcrumb.label}
                      </BreadcrumbPage>
                    ) : breadcrumb.href ? (
                      <BreadcrumbLink
                        asChild
                        className="text-white/75 hover:text-white"
                      >
                        <Link href={breadcrumb.href}>{breadcrumb.label}</Link>
                      </BreadcrumbLink>
                    ) : (
                      <span>{breadcrumb.label}</span>
                    )}
                  </BreadcrumbItem>
                </Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>

          <div className="mt-3 flex items-center gap-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-white/25 bg-white/15 p-1">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="56px"
                className="rounded-lg object-cover"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                {subcategoryName}
              </h1>
              <p className="mt-1 text-sm text-white/85">
                Explore products in {subcategoryName}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Subcategory Products */}
      <section
        aria-label={`${subcategoryName} products`}
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/categories/${id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0AAD0A] sm:text-sm"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to {category.name}</span>
          </Link>

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {products.length}
            </span>{" "}
            products
          </p>
        </div>

        <ProductGrid products={products} />

        {totalPages > 1 && (
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            limit={currentLimit}
          />
        )}
      </section>
    </main>
  );
}
