"use client";
import React, { useEffect, useState } from "react";
import { OrdersPageHeader } from "./orders-page-header";
import { OrdersList } from "./orders-list";
import { getUserOrders } from "@/app/actions/allOrders.actions";
import { OrdersT } from "@/types/allOrder/order.type";
import { Skeleton } from "@/components/ui/skeleton";

function OrdersSkeleton() {
  return (
    <div className="space-y-4">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between mb-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      {/* Order Cards Skeleton */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-xl border bg-card p-5 space-y-4">
          {/* Order header */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
          {/* Items row */}
          <div className="flex gap-3">
            {Array.from({ length: 3 }).map((_, j) => (
              <Skeleton key={j} className="h-16 w-16 rounded-lg" />
            ))}
          </div>
          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-9 w-28 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function OrdersPageContent() {
  const [orders, setOrders] = useState<OrdersT | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchOrderData() {
    try {
      const response: OrdersT = await getUserOrders();
      setOrders(response);
    } catch {
      // silent
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchOrderData();
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {isLoading ? (
        <OrdersSkeleton />
      ) : (
        <>
          <OrdersPageHeader orderCount={orders?.length} />
          <OrdersList orders={orders as OrdersT} />
        </>
      )}
    </div>
  );
}
