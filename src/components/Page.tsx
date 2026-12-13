"use client";

import React from "react";
import { cn } from "@/utils/cn";

export function PageHeader({
  title,
  description,
  actions,
  meta,
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-5 flex flex-wrap items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h2 className="text-[19px] font-bold tracking-tight text-white">{title}</h2>
        {description && <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-white/45">{description}</p>}
        {meta && <div className="mt-3 flex flex-wrap items-center gap-2">{meta}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-start gap-2.5 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2">
      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-[9px] font-bold text-amber-400">
        i
      </span>
      <p className="text-[11px] leading-relaxed text-amber-200/70">{children}</p>
    </div>
  );
}

export function Grid({ cols = 4, className, children }: { cols?: 2 | 3 | 4 | 5 | 6; className?: string; children: React.ReactNode }) {
  const map = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 xl:grid-cols-3",
    4: "sm:grid-cols-2 xl:grid-cols-4",
    5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
    6: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
  }[cols];
  return <div className={cn("grid grid-cols-1 gap-3", map, className)}>{children}</div>;
}
