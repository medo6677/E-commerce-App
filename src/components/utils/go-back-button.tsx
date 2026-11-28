"use client";
import { MoveLeft } from "lucide-react";

export function GoBackButton() {
  return (
    <button
      onClick={() => window.history.back()}
      className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-emerald-600"
    >
      <MoveLeft className="size-4" />
      Go back to previous page
    </button>
  );
}
