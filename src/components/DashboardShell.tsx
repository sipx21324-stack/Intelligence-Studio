"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Sidebar, type NavKey } from "@/components/Sidebar";
import { Topbar, CommandPalette } from "@/components/Topbar";
import { usePathname } from "@/i18n/navigation";

const pathToNav = (pathname: string): NavKey => {
  const seg = pathname.replace(/^\//, "").split("/")[0] || "overview";
  const map: Record<string, NavKey> = {
    overview: "overview",
    employees: "employees",
    studio: "studio",
    workflows: "workflows",
    providers: "providers",
    benchmark: "benchmark",
    cost: "cost",
    quality: "quality",
    assets: "assets",
    reports: "reports",
    settings: "settings",
  };
  return map[seg] ?? "overview";
};

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("footer");
  const pathname = usePathname();
  const active = pathToNav(pathname);
  const [collapsed, setCollapsed] = React.useState(false);
  const [cmd, setCmd] = React.useState(false);

  React.useEffect(() => {
    const apply = () => setCollapsed(window.innerWidth < 1180);
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmd((v) => !v);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  React.useEffect(() => {
    document.getElementById("main-scroll")?.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-ink-950">
      <Sidebar
        active={active}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar active={active} onCommand={() => setCmd(true)} />
        <main id="main-scroll" className="relative flex-1 overflow-y-auto scroll-slim">
          <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-60" />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[380px]"
            style={{
              background:
                "radial-gradient(120% 80% at 20% -10%, rgba(59,125,255,0.10) 0%, transparent 60%), radial-gradient(90% 70% at 90% -20%, rgba(139,92,246,0.09) 0%, transparent 60%)",
            }}
          />
          <div key={pathname} className="anim-in relative z-10 px-5 py-5">
            {children}
          </div>
          <footer className="relative z-10 border-t border-white/[0.06] px-5 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[10.5px] text-white/28">
              <span>{t("build")}</span>
              <span className="flex items-center gap-3">
                <span>{t("region")}</span>
                <span className="flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="pulse-dot absolute inset-0 rounded-full bg-emerald-400" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {t("status")}
                </span>
              </span>
            </div>
          </footer>
        </main>
      </div>
      <CommandPalette open={cmd} onClose={() => setCmd(false)} />
    </div>
  );
}
