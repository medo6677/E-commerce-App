"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Package,
  MapPin,
  Phone,
  ChevronUp,
  ChevronDown,
  CreditCard,
  Banknote,
  Receipt,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OrderStatusBadge } from "./order-status-badge";
import type { OrderT } from "@/types/allOrder/order.type";

interface OrderCardProps {
  order: OrderT;
  defaultExpanded?: boolean;
}

export function OrderCard({ order, defaultExpanded = false }: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [thumbError, setThumbError] = useState(false);

  const status = order.isDelivered
    ? "delivered"
    : order.isPaid
      ? "on_the_way"
      : "processing";

  const itemsCount = order.cartItems.reduce((sum, item) => sum + item.count, 0);
  const extraItemsCount = order.cartItems.length > 1 ? order.cartItems.length - 1 : 0;
  const thumbnail = order.cartItems[0]?.product?.imageCover;

  const formattedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const city = order.shippingAddress?.city || "not deticted";
  const street = order.shippingAddress?.details || "not deticted";
  const phone = order.shippingAddress?.phone || "not deticted";

  const subtotal = order.totalOrderPrice

  return (
    <div
      className={`rounded-xl border bg-card transition-all overflow-hidden ${isExpanded
        ? "border-primary/40 shadow-sm"
        : "border-border shadow-2xs hover:border-border/90 hover:shadow-xs"
        }`}
    >
      {/* Top Summary Bar */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left: Thumbnail + Order Metadata */}
        <div className="flex items-start sm:items-center gap-4">
          {/* Thumbnail */}
          <div className="relative size-16 sm:size-18 rounded-xl bg-muted/40 border border-border/60 p-1.5 flex items-center justify-center shrink-0">
            {thumbnail && !thumbError ? (
              <Image
                src={thumbnail}
                alt={`Order #${order.id}`}
                fill
                sizes="72px"
                className="object-contain p-1"
                onError={() => setThumbError(true)}
              />
            ) : (
              <Package className="size-7 text-muted-foreground/60" />
            )}

            {extraItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center shadow-xs">
                +{extraItemsCount}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <OrderStatusBadge status={status} />
            </div>

            <div className="flex items-center gap-1.5 font-bold text-base sm:text-lg text-foreground">
              <span className="text-muted-foreground font-semibold text-sm">
                #
              </span>
              <span>{order.id}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1">
                <Package className="size-3.5" />
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" />
                {city}
              </span>
            </div>

            <div className="pt-0.5 text-base sm:text-lg font-bold text-foreground">
              {order.totalOrderPrice.toLocaleString()}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                EGP
              </span>
            </div>
          </div>
        </div>

        {/* Right: Payment Icon + Toggle Details Button */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between self-stretch gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
          <div
            className="size-8 rounded-lg bg-muted/60 border border-border/60 flex items-center justify-center text-muted-foreground"
            title={
              order.paymentMethodType === "card"
                ? "Paid by Card"
                : "Cash on Delivery"
            }
          >
            {order.paymentMethodType === "card" ? (
              <CreditCard className="size-4 text-violet-600 dark:text-violet-400" />
            ) : (
              <Banknote className="size-4 text-emerald-600 dark:text-emerald-400" />
            )}
          </div>

          <Button
            type="button"
            size="sm"
            variant={isExpanded ? "default" : "secondary"}
            onClick={() => setIsExpanded((prev) => !prev)}
            className="h-8 px-3 text-xs font-semibold gap-1 rounded-lg cursor-pointer"
          >
            <span>{isExpanded ? "Hide" : "Details"}</span>
            {isExpanded ? (
              <ChevronUp className="size-3.5" />
            ) : (
              <ChevronDown className="size-3.5" />
            )}
          </Button>
        </div>
      </div>

      {/* Expanded Details Section */}
      {isExpanded && (
        <div className="border-t border-border/70 bg-muted/15 p-4 sm:p-5 space-y-5">
          {/* Order Items */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="p-1 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <ShoppingBag className="size-3.5" />
              </span>
              <span>Order Items</span>
            </div>

            <div className="space-y-2 h-50 overflow-y-auto lg:h-auto">
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border/70 bg-card p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative size-12 rounded-lg bg-muted/40 border border-border/50 p-1 shrink-0 overflow-hidden">
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        fill
                        sizes="48px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground line-clamp-1">
                        {item.product.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.count} × {item.price.toLocaleString()} EGP
                      </p>
                    </div>
                  </div>

                  <div className="text-sm font-bold text-foreground shrink-0">
                    {(item.count * item.price).toLocaleString()}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      EGP
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom 2-Column Details: Delivery Address & Order Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Delivery Address */}
            <div className="rounded-xl border border-border/70 bg-card p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <span className="p-1 rounded-md bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
                  <MapPin className="size-3.5" />
                </span>
                <span>Delivery Address</span>
              </div>

              <div className="space-y-1 text-xs">
                <p className="font-semibold text-foreground">{city}</p>
                <p className="text-muted-foreground">{street}</p>
                {phone && (
                  <p className="inline-flex items-center gap-1.5 text-muted-foreground pt-1">
                    <Phone className="size-3.5 text-muted-foreground" />
                    <span>{phone}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <span className="p-1 rounded-md bg-amber-200/70 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">
                  <Receipt className="size-3.5" />
                </span>
                <span>Order Summary</span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">
                    {subtotal.toLocaleString()} EGP
                  </span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">
                    {order.shippingPrice === 0
                      ? "Free"
                      : `${order.shippingPrice.toLocaleString()} EGP`}
                  </span>
                </div>

                <Separator className="my-1.5 bg-amber-200/70 dark:bg-amber-800/50" />

                <div className="flex items-center justify-between text-sm font-bold text-foreground">
                  <span>Total</span>
                  <span>{order.totalOrderPrice.toLocaleString()} EGP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
