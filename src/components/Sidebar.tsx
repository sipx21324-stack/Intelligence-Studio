"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils/cn";
import { Progress } from "@/components/ui";
import { Link } from "@/i18n/navigation";

export type NavKey =
  | "overview"
  | "employees"
  | "studio"
  | "workflows"
  | "providers"
  | "benchmark"
  | "cost"
  | "quality"
  | "assets"
  | "reports"
  | "settings";

const navHref: Record<NavKey, string> = {
  overview: "/overview",
  employees: "/employees",
  studio: "/studio",
  workflows: "/workflows",
  providers: "/providers",
  benchmark: "/benchmark",
  cost: "/cost",
  quality: "/quality",
  assets: "/assets",
  reports: "/reports",
  settings: "/settings",
};

const navStructure: { group: "command" | "intelligence" | "governance"; items: { key: NavKey; icon: string; badge?: string }[] }[] = [
  {
    group: "command",
    items: [
      { key: "overview", icon: "◱" },
      { key: "employees", icon: "◈", badge: "8" },
      { key: "studio", icon: "▶" },
      { key: "workflows", icon: "⌗" },
    ],
  },
  {
    group: "intelligence",
    items: [
      { key: "providers", icon: "⬡", badge: "23" },
      { key: "benchmark", icon: "◎" },
      { key: "cost", icon: "$" },
      { key: "quality", icon: "✓", badge: "5" },
    ],
  },
  {
    group: "governance",
    items: [
      { key: "assets", icon: "▤" },
      { key: "reports", icon: "◧" },
      { key: "settings", icon: "⚙" },
    ],
  },
];

export function Sidebar({
  active,
  collapsed,
  onToggleCollapse,
}: {
  active: NavKey;
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
  const t = useTranslations();
  const tNav = useTranslations("nav");
  const tSide = useTranslations("sidebar");

  return (
    <aside
      className={cn(
        "relative z-20 flex shrink-0 flex-col border-e border-white/[0.06] bg-ink-900/85 backdrop-blur-xl transition-[width] duration-300",
        collapsed ? "w-[62px]" : "w-[236px]",
      )}
    >
      <div className="flex h-13.5 items-center gap-2.5 border-b border-white/[0.06] px-3.5">
        <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-violet-600 shadow-[0_4px_14px_-4px_rgba(59,125,255,0.8)]">
          <span className="text-[13px] font-black tracking-tighter text-white">G</span>
          <span className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/25" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-bold tracking-tight text-white">{t("brand.name")}</p>
            <p className="truncate text-[9px] font-semibold uppercase tracking-[0.14em] text-white/35">
              {t("brand.tagline")}
            </p>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto scroll-slim py-3">
        {navStructure.map((g) => (
          <div key={g.group} className="mb-1.5">
            {!collapsed && (
              <p className="px-4 pb-1.5 pt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/25">
                {tNav(`groups.${g.group}`)}
              </p>
            )}
            {collapsed && <div className="mx-3 mb-1.5 h-px bg-white/[0.06]" />}
            <div className="space-y-0.5 px-2">
              {g.items.map((it) => {
                const on = active === it.key;
                const label = tNav(`items.${it.key}`);
                return (
                  <Link
                    key={it.key}
                    href={navHref[it.key]}
                    title={collapsed ? label : undefined}
                    className={cn(
                      "group relative flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-start transition-all duration-150",
                      on ? "bg-white/[0.075] text-white" : "text-white/48 hover:bg-white/[0.04] hover:text-white/85",
                      collapsed && "justify-center px-0",
                    )}
                  >
                    {on && (
                      <span className="absolute start-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-e-full bg-gradient-to-b from-accent-400 to-violet-500" />
                    )}
                    <span
                      className={cn(
                        "flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md text-[12px] transition-colors",
                        on ? "bg-accent-500/18 text-accent-300" : "text-white/40 group-hover:text-white/70",
                      )}
                    >
                      {it.icon}
                    </span>
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate text-[12.5px] font-medium tracking-tight">{label}</span>
                        {it.badge && (
                          <span className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-px text-[9.5px] font-semibold text-white/45 tnum">
                            {it.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-3">
        {!collapsed ? (
          <div className="rounded-lg border border-white/[0.07] bg-black/25 p-2.5">
            <div className="flex items-baseline justify-between">
              <span className="label-xs">{tSide("budgetLabel")}</span>
              <span className="text-[11px] font-semibold text-white/80 tnum">74.8%</span>
            </div>
            <Progress value={74.8} tone="amber" className="mt-2" height="h-1" />
            <div className="mt-2 flex items-center justify-between text-[10px] text-white/40 tnum">
              <span>{tSide("used", { amount: "$41,860" })}</span>
              <span>{tSide("left", { amount: "$14,140" })}</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <div className="h-1 w-8 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-3/4 rounded-full bg-amber-400" />
            </div>
            <span className="text-[9px] text-white/35 tnum">75%</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/[0.07] py-1.5 text-[10.5px] font-semibold text-white/40 transition hover:bg-white/[0.05] hover:text-white/75"
        >
          {collapsed ? "»" : `« ${tSide("collapse")}`}
        </button>
      </div>
    </aside>
  );
}
