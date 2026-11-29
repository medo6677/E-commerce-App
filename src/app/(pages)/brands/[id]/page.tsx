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
import { getBrandById } from "@/services/brands/brands.sevices";
import { getFilteredProducts } from "@/services/products/products.services";

interface BrandProductsPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    page?: string;
    limit?: string;
  }>;
}

export async function generateMetadata({
  params,
}: BrandProductsPageProps): Promise<Metadata> {
  // Load brand metadata
  const { id } = await params;
  const brand = await getBrandById(id);

  return {
    title: brand?.name || "Brand",
    description: `Explore and shop official products from ${brand?.name || "this brand"} on FreshCart.`,
  };
}

export default async function BrandProductsPage({
  params,
  searchParams,
}: BrandProductsPageProps) {
  // Load brand products
  const { id } = await params;
  const { page, limit } = await searchParams;

  const currentPage = Number(page) || 1;
  const currentLimit = Number(limit) || 40;

  const [brand, productsResponse] = await Promise.all([
    getBrandById(id),
    getFilteredProducts({
      brand: id,
      page: currentPage,
      limit: currentLimit,
    }),
  ]);

  const products = productsResponse?.data ?? [];
  const totalPages = productsResponse?.metadata?.numberOfPages || 1;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Brands", href: "/brands" },
    { label: brand.name },
  ];

  return (
    <main className="w-full min-h-[calc(100vh-200px)] bg-background">
      {/* Violet Gradient Header */}
      <header className="flex min-h-[180px] items-center bg-gradient-to-br from-violet-600 via-violet-500 to-purple-400 text-white">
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
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-white/25 bg-white p-1.5">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="56px"
                className="object-contain p-1"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
                {brand.name}
              </h1>
              <p className="mt-1 text-sm text-white/85">
                Explore products from {brand.name}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Brand Products */}
      <section
        aria-label={`${brand.name} products`}
        className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/brands"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-violet-600 sm:text-sm"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Brands</span>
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
