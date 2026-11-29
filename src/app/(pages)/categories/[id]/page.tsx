import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SubcategoriesGrid } from "@/components/categories/subcategories-grid";
import {
  getCategoryById,
  getSubcategoriesByCategory,
} from "@/services/home/categories.services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  // Load category metadata
  const { id } = await params;
  const category = await getCategoryById(id);

  return {
    title: category?.name || "Category",
    description: `Browse subcategories and products in ${category?.name || "this category"} on FreshCart.`,
  };
}

export default async function CategorySubcategoriesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Load category subcategories
  const { id } = await params;

  const [category, subcategories] = await Promise.all([
    getCategoryById(id),
    getSubcategoriesByCategory(id),
  ]);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    { label: category.name },
  ];

  return (
    <main className="w-full bg-background min-h-[calc(100vh-200px)]">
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
                {category.name}
              </h1>
              <p className="mt-1 text-sm text-white/85">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Subcategories Grid */}
      <SubcategoriesGrid
        categoryId={id}
        categoryName={category.name}
        subcategories={subcategories}
      />
    </main>
  );
}
