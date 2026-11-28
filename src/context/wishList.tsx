"use client";
import { GetLoggedUserWishlist } from "@/app/actions/wishlist.actions";
import { WishlistI } from "@/types/wishlist/wishlist.type";
import { useSession } from "next-auth/react";
import React, { createContext, useEffect, useState } from "react";

type WishlistItemsContextValue = {
  numOfWishlisttItems: number;
  wishlistProductIds: string[];
  handleWishlisttItemsCount: () => Promise<void>;
};

export const WishlistContext =
  createContext<WishlistItemsContextValue | null>(null);

export default function WishlistItemsContext({
  children,
}: {
  children: React.ReactNode;
}) {
  const [numOfWishlisttItems, setNumOfWishlisttItems] = useState(0);
  const [wishlistProductIds, setWishlistProductIds] = useState<string[]>([]);
  const { status } = useSession();

  async function handleWishlisttItemsCount() {
    try {
      const response: WishlistI = await GetLoggedUserWishlist();
      const items = response?.data ?? [];

      setNumOfWishlisttItems(response?.count ?? items.length);
      setWishlistProductIds(items.map((item) => item._id));
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      handleWishlisttItemsCount();
    } else if (status === "unauthenticated") {
      setNumOfWishlisttItems(0);
      setWishlistProductIds([]);
    }
  }, [status]);

  return (
    <WishlistContext.Provider
      value={{
        numOfWishlisttItems,
        wishlistProductIds,
        handleWishlisttItemsCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
