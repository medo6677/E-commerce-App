"use client";
import React, { useContext, useState } from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Heart, Loader2 } from "lucide-react";
import {
  addProductToWishlist,
  removeProductFromWishlist,
} from "@/app/actions/wishlist.actions";
import { sileo } from "sileo";
import { cn } from "@/lib/utils";
import { WishlistContext } from "@/context/wishList";

export default function AddToWishlistBtn({
  productId,
}: {
  productId: string;
  isAddedToWishlist?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { wishlistProductIds, handleWishlisttItemsCount } =
    useContext(WishlistContext)!;

  const isInWishlist = wishlistProductIds.includes(productId);

  async function handleWishlistToggle() {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = isInWishlist
        ? await removeProductFromWishlist(productId)
        : await addProductToWishlist(productId);

      if (response.status === "success") {
        await handleWishlisttItemsCount();
        sileo.success({
          title: response.status,
          description: response.message,
        });
      } else {
        sileo.error({
          title: response.status || "Failed",
          description: response.message || "Something went wrong.",
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div whileTap={{ scale: 0.88 }} transition={{ type: "spring", stiffness: 450, damping: 20 }}>
      <Button
        onClick={handleWishlistToggle}
        disabled={isLoading}
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        className={cn(
          "rounded-full border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700",
          isInWishlist &&
            "border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700"
        )}
      >
        {isLoading ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <Heart
            aria-hidden="true"
            className={cn(
              "transition-colors",
              isInWishlist && "fill-emerald-600 text-emerald-600"
            )}
          />
        )}
      </Button>
    </motion.div>
  );
}
