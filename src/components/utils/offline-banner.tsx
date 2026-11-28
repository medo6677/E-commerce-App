"use client";

import { useOffline } from "next/offline";
import { WifiOff, RefreshCw } from "lucide-react";

export function OfflineBanner() {
  const isOffline = useOffline();

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-2xl"
    >
      {/* Pulsing red dot */}
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-red-500" />
      </span>

      <WifiOff className="size-4 text-amber-400 shrink-0" aria-hidden />

      <span className="whitespace-nowrap text-slate-200">
        You&apos;re offline
        <span className="text-slate-400">
          {" "}— changes will retry when you reconnect
        </span>
      </span>

      <RefreshCw
        className="size-4 shrink-0 animate-spin text-slate-400"
        aria-hidden
      />
    </div>
  );
}
