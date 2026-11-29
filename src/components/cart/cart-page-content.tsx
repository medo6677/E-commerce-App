"use client";
import React, { useContext, useEffect, useState } from "react";
import { CartItemsList } from "./cart-items-list";

import { CartTypeI } from "@/types/cart/cart.type";
import { getLoggedUserCart } from "@/app/actions/cart.actions";
import { OrderSummary } from "./order-summary";
import { EmptyCart } from "./empty-cart";
import { CartSkeleton } from "./cart-skeleton";
import { CartContext } from "@/context/cartItemsContext";
import { StorePageHeader } from "./cart-header";
import { ShoppingCart } from "lucide-react";

export function CartPageContent() {
  // Cart data and loading state
  const [userCart, setUserCart] = useState<CartTypeI | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { numOfCartItems } = useContext(CartContext)!;

  // Refresh current cart
  async function getCart() {
    try {
      const response = await getLoggedUserCart();
      setUserCart(response);
      console.log(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getCart();
  }, []);

  const products = userCart?.data?.products ?? [];

  // Render cart content states
  return (
    <>
      <StorePageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shopping Cart" },
        ]}
        icon={ShoppingCart}
        title="Shopping Cart"
        count={numOfCartItems}
        countLabel="items in your cart"
      />

      {isLoading ? (
        <CartSkeleton />
      ) : products.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mt-6">
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-8">
            <CartItemsList products={products} setUserCart={setUserCart} />
          </div>

          {/* Right Column: Order Summary (Sticky on Desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <OrderSummary
              isCheckout={false}
              itemCount={numOfCartItems}
              subtotal={userCart?.data?.totalCartPrice}
              shipping={0}
            />
          </div>
        </div>
      )}
    </>
  );
}
