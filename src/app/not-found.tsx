import Link from "next/link";
import { Home, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoBackButton } from "@/components/utils/go-back-button";

export const metadata = {
  title: "404 – Page Not Found | FreshCart",
  description: "The page you are looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[calc(100vh-200px)] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center">
      {/* Subtle radial bg */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#d1fae5_0%,transparent_70%)]"
      />

      {/* SVG Illustration */}
      <div className="relative z-10 w-full max-w-sm sm:max-w-md">
        <svg
          viewBox="0 0 500 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          aria-hidden
        >
          {/* Ground shadow */}
          <ellipse cx="250" cy="355" rx="130" ry="14" fill="#d1fae5" />

          {/* Empty shelf / box */}
          <rect x="100" y="180" width="300" height="150" rx="12" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
          <rect x="100" y="180" width="300" height="28" rx="12" fill="#e2e8f0" />
          <rect x="100" y="195" width="300" height="13" fill="#e2e8f0" />

          {/* Shelf planks */}
          <rect x="112" y="232" width="276" height="6" rx="3" fill="#cbd5e1" />
          <rect x="112" y="278" width="276" height="6" rx="3" fill="#cbd5e1" />

          {/* Magnifier glass */}
          <circle cx="250" cy="145" r="68" fill="white" stroke="#0AAD0A" strokeWidth="5" />
          <circle cx="250" cy="145" r="50" fill="#f0fdf4" />
          {/* Magnifier handle */}
          <line x1="300" y1="195" x2="336" y2="232" stroke="#0AAD0A" strokeWidth="8" strokeLinecap="round" />

          {/* Question mark inside magnifier */}
          <text x="250" y="168" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="52" fill="#0AAD0A">?</text>

          {/* 404 text */}
          <text x="250" y="354" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="38" letterSpacing="-1" fill="#0f172a">404</text>

          {/* Stars / sparkles */}
          <circle cx="130" cy="110" r="5" fill="#86efac" />
          <circle cx="370" cy="90" r="4" fill="#86efac" />
          <circle cx="395" cy="155" r="3" fill="#bbf7d0" />
          <circle cx="108" cy="165" r="3" fill="#bbf7d0" />

          {/* Dots pattern */}
          {[...Array(4)].map((_, i) => (
            <circle key={i} cx={148 + i * 68} cy={257} r="5" fill="#dcfce7" stroke="#86efac" strokeWidth="1.5" />
          ))}
          {[...Array(4)].map((_, i) => (
            <circle key={i} cx={148 + i * 68} cy={303} r="5" fill="#dcfce7" stroke="#86efac" strokeWidth="1.5" />
          ))}
        </svg>
      </div>

      {/* Text content */}
      <div className="relative z-10 mt-2 space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
          Page not found
        </h1>
        <p className="mx-auto max-w-xs text-sm text-slate-500 sm:max-w-sm sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back to shopping!
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button
          asChild
          size="lg"
          className="rounded-full bg-[#0AAD0A] px-7 text-white shadow-sm hover:bg-[#099409]"
        >
          <Link href="/">
            <Home className="mr-2 size-4" />
            Go Home
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="rounded-full border-slate-200 px-7 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
        >
          <Link href="/products">
            <ShoppingCart className="mr-2 size-4" />
            Browse Products
          </Link>
        </Button>
      </div>

      <div className="relative z-10 mt-5">
        <GoBackButton />
      </div>
    </div>
  );
}
