import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function WishlistEmpty() {
  // Empty wishlist prompt
  return (
    <Card className="flex flex-col items-center justify-center rounded-xl border-slate-200 bg-white px-6 py-14 text-center shadow-none sm:py-16">
      <div className="flex size-16 items-center justify-center rounded-full bg-rose-50 text-rose-500">
        <Heart className="size-7" aria-hidden="true" />
      </div>

      <h2 className="mt-4 text-lg font-semibold text-slate-900 sm:text-xl">
        Your wishlist is empty
      </h2>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
        Save your favorite products here so you can easily find them and add
        them to your cart whenever you&apos;re ready.
      </p>

      <Button asChild className="mt-6 h-10 gap-2 rounded-lg px-5 text-sm font-semibold">
        <Link href="/products">
          <ShoppingBag className="size-4" />
          <span>Explore Products</span>
        </Link>
      </Button>
    </Card>
  );
}
