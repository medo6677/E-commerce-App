import type { Metadata } from "next";
import Slider from "@/components/slider/slider";
import { ProductDetails } from "@/components/products/product-details";
import { ProductDetailsTabs } from "@/components/products/product-details-tabs";
import { RelatedProductsCarousel } from "@/components/products/product-details/related-products-carousel";
import { getProductById, getProducts } from "@/services/products/products.services";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  // Load product metadata
  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: product?.title || "Product Details",
    description:
      product?.description?.slice(0, 160) ||
      "View product specifications, pricing, and reviews on FreshCart.",
  };
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Load selected product
  const { id } = await params;
  const data = await getProductById(id);

  // Fetch related products
  const relatedResponse = data?.category?._id
    ? await getProducts(1, 11, data.category._id)
    : null;
  const relatedProducts =
    relatedResponse?.data
      ?.filter((item) => item._id !== data?._id)
      .slice(0, 10) ?? [];

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 my-6">
      {/* Product breadcrumbs */}
      <div className="bredCrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{data?.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="product">
        <div className="grid grid-cols-12 gap-6 py-5 relative">
          <div className="md:order-1 col-span-12 md:col-span-4 order-2 overflow-hidden rounded-2xl p-3 shadow-sm self-start bg-white sticky md:top-34 lg:top-20">
            <Slider imgs={data?.images || []} />
          </div>
          <div className="col-span-12 md:col-span-8 order-1 rounded-2xl p-3 shadow-sm bg-white">
            <ProductDetails product={data} />
          </div>
        </div>
      </div>
      <ProductDetailsTabs product={data} />
      <RelatedProductsCarousel products={relatedProducts} />
    </div>
  );
}
