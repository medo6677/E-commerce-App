import { ShoppingCart } from "lucide-react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading FreshCart"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-white px-4"
    >
      {/* Brand */}
      <div className="flex select-none items-center gap-2">
        <ShoppingCart className="size-7 text-[#0AAD0A]" strokeWidth={2.5} />
        <span className="text-xl font-extrabold tracking-tight text-slate-800">
          Fresh<span className="text-[#0AAD0A]">Cart</span>
        </span>
      </div>

      {/* Animated cart on track */}
      <div className="flex flex-col items-center gap-5">
        <div className="loading-cart-track" aria-hidden="true">
          <ShoppingCart className="loading-cart-icon" strokeWidth={2.25} />
        </div>

        {/* Staggered pulse dots */}
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="loading-dot loading-dot-1" />
          <span className="loading-dot loading-dot-2" />
          <span className="loading-dot loading-dot-3" />
        </div>

        <p className="text-sm font-medium tracking-wide text-slate-400">
          Loading your store…
        </p>
      </div>
    </div>
  );
}
