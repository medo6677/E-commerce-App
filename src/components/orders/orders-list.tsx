import React from "react";
import { OrderCard } from "./order-card";
import type { OrdersT } from "@/types/allOrder/order.type";
import { Skeleton } from "@/components/ui/skeleton";

export function OrdersList({ orders }: { orders: OrdersT | null }) {
  if (!orders) {
    return (
      <div className="space-y-3.5 mt-6">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
        You haven&apos;t placed any orders yet.
      </div>
    );
  }
console.log(orders);

  return (
    <div className="space-y-3.5 mt-6">
      {orders.map((order, index) => (
        <OrderCard
          key={order._id}
          order={order}
          defaultExpanded={index === 0}
        />
      ))}
    </div>
  );
}
