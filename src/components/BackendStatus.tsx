"use client";

import React from "react";
import { api } from "@/lib/api";
import { cn } from "@/utils/cn";

export function BackendStatus() {
  const [info, setInfo] = React.useState<{ mode: string; configured: number; total: number } | null>(null);

  React.useEffect(() => {
    api
      .health()
      .then((h) => setInfo({ mode: h.mode, configured: h.configured, total: h.total }))
      .catch(() => setInfo({ mode: "offline", configured: 0, total: 0 }));
  }, []);

  if (!info) return null;

  const tone =
    info.mode === "live"
      ? "text-emerald-300 border-emerald-500/30 bg-emerald-500/10"
      : info.mode === "hybrid"
        ? "text-amber-300 border-amber-500/30 bg-amber-500/10"
        : info.mode === "offline"
          ? "text-rose-300 border-rose-500/30 bg-rose-500/10"
          : "text-white/55 border-white/10 bg-white/[0.04]";

  const label =
    info.mode === "live"
      ? "Live APIs"
      : info.mode === "hybrid"
        ? `APIs ${info.configured}/${info.total}`
        : info.mode === "offline"
          ? "Backend offline"
          : "Demo mode";

  return (
    <span className={cn("hidden h-8 items-center rounded-lg border px-2.5 text-[10.5px] font-semibold md:inline-flex", tone)}>
      <span className="me-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
