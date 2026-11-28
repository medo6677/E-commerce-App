import React from "react";
import Link from "next/link";
import { Package, ArrowLeft } from "lucide-react";
import { StorePageHeader } from "../common/store-page-header";

interface OrdersPageHeaderProps {
  orderCount?: number;
}

export function OrdersPageHeader({ orderCount = 8 }: OrdersPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="flex-1">
        <StorePageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "My Orders" },
          ]}
          icon={Package}
          title="My Orders"
          description={
            <span>
              Track and manage your{" "}
              <span className="text-foreground font-semibold">
                {orderCount} {orderCount === 1 ? "order" : "orders"}
              </span>
            </span>
          }
        />
      </div>

      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline shrink-0 pb-2"
      >
        <ArrowLeft className="size-4" />
        <span>Continue Shopping</span>
      </Link>
    </div>
  );
}
