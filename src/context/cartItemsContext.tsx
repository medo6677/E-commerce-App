"use client";
import { getLoggedUserCart } from "@/app/actions/cart.actions";
import { CartTypeI } from "@/types/cart/cart.type";
import { useSession } from "next-auth/react";
import React, { createContext, useEffect, useState } from "react";

type CartItemsContextValue = {
  numOfCartItems: number;
  cartProductIds: string[];
  handleCartItemsCount: () => Promise<void>;
};

export const CartContext = createContext<CartItemsContextValue | null>(null);

export default function CartItemsContext({
  children,
}: {
  children: React.ReactNode;
}) {
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cartProductIds, setCartProductIds] = useState<string[]>([]);
  const { status } = useSession();

  async function handleCartItemsCount() {
    try {
      const response: CartTypeI = await getLoggedUserCart();
      const products = response?.data?.products ?? [];
      const cartCount = products.reduce((acc, item) => acc + item.count, 0);
      const ids = products.map((item) =>
        typeof item.product === "string"
          ? item.product
          : (item.product?._id ?? item.product?.id ?? item._id)
      );

      setNumOfCartItems(cartCount);
      setCartProductIds(ids);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      handleCartItemsCount();
    } else if (status === "unauthenticated") {
      setNumOfCartItems(0);
      setCartProductIds([]);
    }
  }, [status]);

  return (
    <CartContext.Provider
      value={{ numOfCartItems, cartProductIds, handleCartItemsCount }}
    >
      {children}
    </CartContext.Provider>
  );
}
