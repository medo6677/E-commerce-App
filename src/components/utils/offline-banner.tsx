"use client";

import { useEffect, useState } from "react";
import { useOffline } from "next/offline";
import { AnimatePresence, motion } from "motion/react";
import { WifiOff, RefreshCw } from "lucide-react";

export function OfflineBanner() {
  const nextOffline = useOffline();
  const [browserOffline, setBrowserOffline] = useState(false);

  useEffect(() => {
    setBrowserOffline(!navigator.onLine);

    const handleOffline = () => setBrowserOffline(true);
    const handleOnline = () => setBrowserOffline(false);

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const isOffline = nextOffline || browserOffline;

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-2xl"
        >
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-red-500" />
          </span>

          <WifiOff className="size-4 shrink-0 text-amber-400" aria-hidden />

          <span className="whitespace-nowrap text-slate-200">
            You&apos;re offline
            <span className="hidden text-slate-400 sm:inline">
              {" "}
              — changes will retry when you reconnect
            </span>
          </span>

          <RefreshCw
            className="size-4 shrink-0 animate-spin text-slate-400"
            aria-hidden
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
