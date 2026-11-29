import { Card } from "@/components/ui/card";

import { ProductCardDetails } from "./product-card-details";
import { ProductCardImage } from "./product-card-image";
import { ProductCardPrice } from "./product-card-price";
import { ProductT } from "@/types/productCard/product";

export function ProductCard({
  product,
  isAddedToWishlist = false,
  isAdedToCart = false,
}: {
  product: ProductT;
  isAddedToWishlist?: boolean;
  isAdedToCart?: boolean;
}) {
  // Product card layout
  return (
    <Card className="group relative h-[394px] gap-0 overflow-hidden rounded-lg border-slate-200 bg-white py-0 shadow-none transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <ProductCardImage
        product={product}
        isAddedToWishlist={isAddedToWishlist}
      />
      <ProductCardDetails product={product} />
      <ProductCardPrice product={product} isAdedToCart={isAdedToCart} />
    </Card>
  );
}
