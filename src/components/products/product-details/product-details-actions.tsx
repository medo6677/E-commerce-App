"use client";

import { useContext, useState } from "react";
import { Check, Heart, Loader2, Share2, ShoppingCart, Zap } from "lucide-react";
import { sileo } from "sileo";
import {
  addProductToWishlist,
  removeProductFromWishlist,
} from "@/app/actions/wishlist.actions";
import {
  addProductToCart,
  removeProductFromCart,
} from "@/app/actions/cart.actions";
import { WishlistContext } from "@/context/wishList";
import { CartContext } from "@/context/cartItemsContext";
import { cn } from "@/lib/utils";

interface ProductDetailsActionsProps {
  productId: string;
  isAddedToWishlist?: boolean;
  isAddedToCart?: boolean;
}

export function ProductDetailsActions({
  productId,
}: ProductDetailsActionsProps) {
  // Wishlist and cart state
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const wishlistContext = useContext(WishlistContext);
  const cartContext = useContext(CartContext);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      sileo.success({
        title: "Link copied",
        description: "Product link copied to clipboard.",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error(error);
      sileo.error({
        title: "Failed",
        description: "Could not copy the link.",
      });
    }
  }

  const isInWishlist =
    wishlistContext?.wishlistProductIds.includes(productId) ?? false;
  const isInCart = cartContext?.cartProductIds.includes(productId) ?? false;

  async function handleCartToggle() {
    if (isCartLoading) return;
    setIsCartLoading(true);

    try {
      const response = isInCart
        ? await removeProductFromCart(productId)
        : await addProductToCart(productId);

      if (response?.status === "success") {
        await cartContext?.handleCartItemsCount();
        sileo.success({
          title: response.status,
          description: response.message || "Cart updated successfully.",
        });
      } else {
        sileo.error({
          title: response?.status || "Failed",
          description: response?.message || "Something went wrong.",
        });
      }
    } catch (error) {
      console.error(error);
      sileo.error({
        title: "Error",
        description: "Could not update your cart. Please try again.",
      });
    } finally {
      setIsCartLoading(false);
    }
  }

  async function handleWishlistToggle() {
    if (isWishlistLoading) return;
    setIsWishlistLoading(true);

    try {
      const response = isInWishlist
        ? await removeProductFromWishlist(productId)
        : await addProductToWishlist(productId);

      if (response?.status === "success") {
        await wishlistContext?.handleWishlisttItemsCount();
        sileo.success({
          title: response.status,
          description: response.message,
        });
      } else {
        sileo.error({
          title: response?.status || "Failed",
          description: response?.message || "Something went wrong.",
        });
      }
    } catch (error) {
      console.error(error);
      sileo.error({
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsWishlistLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      {/* Primary Actions: Add to Cart & Buy Now */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleCartToggle}
          disabled={isCartLoading}
          aria-pressed={isInCart}
          className={cn(
            "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60",
            isInCart
              ? "bg-emerald-700 hover:bg-emerald-800"
              : "bg-[#0AAD0A] hover:bg-[#099509]"
          )}
        >
          {isCartLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Loading...</span>
            </>
          ) : isInCart ? (
            <>
              <Check className="size-4" />
              <span>In Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart className="size-4" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-black active:scale-[0.99]"
        >
          <Zap className="size-4 fill-white" />
          Buy Now
        </button>
      </div>

      {/* Secondary Actions: Wishlist & Share */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleWishlistToggle}
          disabled={isWishlistLoading}
          aria-pressed={isInWishlist}
          className={cn(
            "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60",
            isInWishlist
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          {isWishlistLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Loading...</span>
            </>
          ) : (
            <>
              <Heart
                className={cn(
                  "size-4 transition-colors",
                  isInWishlist && "fill-emerald-600 text-emerald-600"
                )}
              />
              <span>{isInWishlist ? "In Wishlist" : "Add to Wishlist"}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className={cn(
            "flex size-11 cursor-pointer items-center justify-center rounded-xl border transition",
            isCopied
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          )}
          aria-label="Share product"
        >
          {isCopied ? (
            <Check className="size-4 text-emerald-600" />
          ) : (
            <Share2 className="size-4" />
          )}
        </button>
      </div>
    </div>
  );
}
