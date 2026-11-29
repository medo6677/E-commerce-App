import { ProductT } from "@/types/productCard/product";
import { ProductCard } from "./product-card";
import { ScrollReveal } from "@/components/utils/scroll-reveal";

type ProductGridProps = {
  products: ProductT[];
  className?: string;
};

export function ProductGrid({
  products,
  className = "grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 w-full",
}: ProductGridProps) {
  // Empty product state
  if (!products || products.length === 0) {
    return (
      <div className="flex items-center justify-center py-10">
        <p className="text-slate-500">No products found.</p>
      </div>
    );
  }
  // Render product cards
  return (
    <div className={className}>
      {products.map((product) => (
        <ScrollReveal key={product._id || product.id}>
          <ProductCard product={product} />
        </ScrollReveal>
      ))}
    </div>
  );
}
