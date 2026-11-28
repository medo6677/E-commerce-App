"use client";

import { useContext, useState } from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Check, Loader2, Plus } from "lucide-react";
import {
  addProductToCart,
  removeProductFromCart,
} from "@/app/actions/cart.actions";
import { sileo } from "sileo";
import { CartContext } from "@/context/cartItemsContext";

export default function AddToCartBtn({
  productId,
  productTitle,
}: {
  productId: string;
  productTitle: string;
  isAdedToCart?: boolean;
}) {
  const { cartProductIds, handleCartItemsCount } = useContext(CartContext)!;
  const [isLoading, setIsLoading] = useState(false);

  const isAddedToCart = cartProductIds.includes(productId);

  async function toggleCart() {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const updateCart = isAddedToCart
        ? removeProductFromCart
        : addProductToCart;
      const response = await updateCart(productId);

      if (response.status === "fail") {
        sileo.error({
          title: response.status,
          description: response.message,
        });
      } else {
        await handleCartItemsCount();
        sileo.success({
          title: response.status || "Success",
          description:
            response.message ||
            (isAddedToCart
              ? "Product removed from cart."
              : "Product added to cart successfully."),
        });
      }
    } catch (error) {
      console.error(error);
      sileo.error({
        title: "Cart update failed",
        description: "Could not update your cart. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div whileTap={{ scale: 0.9 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
      <Button
        type="button"
        size="icon"
        disabled={isLoading}
        aria-label={
          isAddedToCart
            ? `Remove ${productTitle} from cart`
            : `Add ${productTitle} to cart`
        }
        onClick={toggleCart}
        className="size-10 rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
      >
        {isLoading ? (
          <Loader2 aria-hidden="true" className="size-5 animate-spin" />
        ) : isAddedToCart ? (
          <Check aria-hidden="true" className="size-5" />
        ) : (
          <Plus aria-hidden="true" className="size-5" />
        )}
      </Button>
    </motion.div>
  );
}
