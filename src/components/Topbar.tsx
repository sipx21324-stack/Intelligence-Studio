"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Bell, ChevronDown, Command, Search, Sparkles, Check } from "lucide-react";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { BackendStatus } from "@/components/BackendStatus";
import { localizedNotifications, localizedUser, localizedWorkspaces } from "@/data/localize";
import type { NavKey } from "@/components/Sidebar";
import { useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export function Topbar({
  active,
  onCommand,
}: {
  active: NavKey;
  onCommand: () => void;
}) {
  const t = useTranslations();
  const tTop = useTranslations("topbar");
  const locale = useLocale();
  const currentUser = localizedUser(locale);
  const notifications = localizedNotifications(locale);
  const workspaces = localizedWorkspaces(locale);
  const router = useRouter();
  const [notifOpen, setNotifOpen] = useState(false);
  const [wsOpen, setWsOpen] = useState(false);
  const [ws, setWs] = useState(workspaces[0]);
  const [profileOpen, setProfileOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const title = t(`pages.${active}.title`);
  const subtitle = t(`pages.${active}.subtitle`);

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  const profileItems = [
    { label: tTop("profile.account") },
    { label: tTop("profile.apiVault") },
    { label: tTop("profile.audit") },
    { label: tTop("profile.billing") },
    { label: tTop("profile.signOut"), onClick: signOut },
  ];

  return (
    <header className="relative z-30 flex h-13.5 shrink-0 items-center gap-3 border-b border-white/[0.06] bg-ink-900/70 px-4 backdrop-blur-xl">
      <div className="min-w-0">
        <h1 className="truncate text-[13.5px] font-semibold tracking-tight text-white">{title}</h1>
        <p className="hidden truncate text-[10.5px] text-white/35 sm:block">{subtitle}</p>
      </div>

      <button
        onClick={onCommand}
        className="ms-auto flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-black/25 text-white/55 transition hover:text-white lg:hidden"
      >
        <Search className="h-3.5 w-3.5" />
      </button>

      <button
        onClick={onCommand}
        className="ms-auto hidden h-8 w-[300px] items-center gap-2 rounded-lg border border-white/[0.08] bg-black/25 px-2.5 text-start transition hover:border-white/[0.16] hover:bg-black/40 lg:flex xl:w-[380px]"
      >
        <Search className="h-3.5 w-3.5 text-white/30" />
        <span className="flex-1 text-[12px] text-white/30">{tTop("search")}</span>
        <span className="flex items-center gap-0.5 rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[9.5px] font-semibold text-white/40">
          <Command className="h-2.5 w-2.5" />K
        </span>
      </button>

      <BackendStatus />
      <LocaleSwitcher className="hidden sm:inline-flex" />

      <div className="relative hidden md:block">
        <button
          onClick={() => {
            setWsOpen(!wsOpen);
            setProfileOpen(false);
            setNotifOpen(false);
          }}
          className="flex h-8 items-center gap-2 rounded-lg border border-white/[0.08] bg-black/25 px-2.5 transition hover:bg-black/40"
        >
          <span className="h-2 w-2 rounded-full" style={{ background: ws.color }} />
          <span className="max-w-[150px] truncate text-[12px] font-medium text-white/80">{ws.name}</span>
          <ChevronDown className="h-3 w-3 text-white/30" />
        </button>
        {wsOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setWsOpen(false)} />
            <div className="anim-in absolute end-0 top-9 z-20 w-64 rounded-xl border border-white/10 bg-ink-850/98 p-1.5 shadow-2xl backdrop-blur-xl">
              <p className="px-2 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/30">
                {tTop("workspaces")}
              </p>
              {workspaces.map((w) => (
                <button
                  key={w.id}
                  onClick={() => {
                    setWs(w);
                    setWsOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-start transition hover:bg-white/[0.06]"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: w.color }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-medium text-white/85">{w.name}</span>
                    <span className="block text-[10px] text-white/35">
                      {w.plan} · {tTop("seats", { count: w.seats })}
                    </span>
                  </span>
                  {ws.id === w.id && <Check className="h-3.5 w-3.5 text-accent-400" />}
                </button>
              ))}
              <div className="mt-1 border-t border-white/[0.07] px-2 pt-2">
                <button className="flex w-full items-center gap-2 rounded-lg px-1 py-1.5 text-[11.5px] text-white/50 transition hover:text-white">
                  <Sparkles className="h-3.5 w-3.5" /> {tTop("createWorkspace")}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="hidden h-8 items-center gap-2.5 rounded-lg border border-white/[0.08] bg-black/25 px-2.5 xl:flex">
        <span className="label-xs">{tTop("usage")}</span>
        <div className="h-1 w-16 overflow-hidden rounded-full bg-white/[0.09]">
          <div className="h-full w-[74.8%] rounded-full bg-gradient-to-r from-amber-600 to-amber-400" />
        </div>
        <span className="text-[11px] font-semibold text-white/70 tnum">$41.9k / $56k</span>
      </div>

      <div className="relative">
        <button
          onClick={() => {
            setNotifOpen(!notifOpen);
            setWsOpen(false);
            setProfileOpen(false);
          }}
          className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-black/25 text-white/55 transition hover:bg-black/40 hover:text-white"
        >
          <Bell className="h-3.5 w-3.5" />
          {unread > 0 && (
            <span className="absolute -end-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[8.5px] font-bold text-white">
              {unread}
            </span>
          )}
        </button>
        {notifOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
            <div className="anim-in absolute end-0 top-9 z-20 w-[330px] rounded-xl border border-white/10 bg-ink-850/98 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2.5">
                <p className="text-[12px] font-semibold text-white">{tTop("notifications")}</p>
                <span className="text-[10px] font-semibold text-accent-300">{tTop("markAllRead")}</span>
              </div>
              <div className="max-h-[300px] overflow-y-auto scroll-slim">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      "flex gap-2.5 border-b border-white/[0.04] px-3 py-2.5 transition hover:bg-white/[0.03]",
                      !n.read && "bg-accent-500/[0.05]",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-1 h-1.5 w-1.5 shrink-0 rounded-full",
                        n.tone === "rose"
                          ? "bg-rose-400"
                          : n.tone === "amber"
                            ? "bg-amber-400"
                            : n.tone === "violet"
                              ? "bg-violet-400"
                              : "bg-accent-400",
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-semibold text-white/85">{n.title}</p>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-white/40">{n.body}</p>
                    </div>
                    <span className="ms-auto shrink-0 text-[9.5px] text-white/25 tnum">{n.when}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => {
            setProfileOpen(!profileOpen);
            setNotifOpen(false);
            setWsOpen(false);
          }}
          className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-black/25 p-1 pe-2 transition hover:bg-black/40"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-accent-600 text-[10px] font-bold text-white">
            {currentUser.initials}
          </span>
          <span className="hidden text-start xl:block">
            <span className="block text-[11px] font-semibold leading-tight text-white/85">{currentUser.name}</span>
            <span className="block text-[9px] leading-tight text-white/35">{currentUser.role}</span>
          </span>
          <ChevronDown className="hidden h-3 w-3 text-white/30 xl:block" />
        </button>
        {profileOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
            <div className="anim-in absolute end-0 top-9 z-20 w-56 rounded-xl border border-white/10 bg-ink-850/98 p-1.5 shadow-2xl backdrop-blur-xl">
              <div className="px-2 py-2">
                <p className="text-[12px] font-semibold text-white">{currentUser.name}</p>
                <p className="text-[10.5px] text-white/40">{currentUser.email}</p>
                <Badge tone="violet" className="mt-2">
                  {tTop("profile.plan")}
                </Badge>
              </div>
              <div className="border-t border-white/[0.07] pt-1.5">
                {profileItems.map((i) => (
                  <button
                    key={i.label}
                    onClick={i.onClick}
                    className="block w-full rounded-lg px-2 py-1.5 text-start text-[11.5px] text-white/55 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    {i.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("command");
  const router = useRouter();
  const [q, setQ] = useState("");

  React.useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  if (!open) return null;

  const commandItems = [
    {
      group: t("groups.navigate"),
      items: [
        { label: t("items.navOverview"), href: "/overview" },
        { label: t("items.navEmployees"), href: "/employees" },
        { label: t("items.navStudio"), href: "/studio" },
        { label: t("items.navProviders"), href: "/providers" },
        { label: t("items.navBenchmark"), href: "/benchmark" },
        { label: t("items.navCost"), href: "/cost" },
        { label: t("items.navQuality"), href: "/quality" },
        { label: t("items.navReports"), href: "/reports" },
      ],
    },
    {
      group: t("groups.actions"),
      items: [
        { label: t("items.actNew") },
        { label: t("items.actBenchmark") },
        { label: t("items.actReroute") },
        { label: t("items.actApprove") },
        { label: t("items.actExport") },
      ],
    },
    {
      group: t("groups.recent"),
      items: [
        { label: t("items.recent1") },
        { label: t("items.recent2") },
        { label: t("items.recent3") },
        { label: t("items.recent4") },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh]">
      <div className="fixed inset-0 bg-ink-950/85 backdrop-blur-sm" onClick={onClose} />
      <div className="anim-in relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-850/98 shadow-[0_40px_120px_-30px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2.5 border-b border-white/[0.07] px-4 py-3.5">
          <Search className="h-4 w-4 text-white/30" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("placeholder")}
            className="flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/25"
          />
          <span className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[9.5px] font-semibold text-white/40">
            ESC
          </span>
        </div>
        <div className="max-h-[46vh] overflow-y-auto scroll-slim p-2">
          {commandItems.map((g) => {
            const items = g.items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
            if (!items.length) return null;
            return (
              <div key={g.group} className="mb-2">
                <p className="px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/25">{g.group}</p>
                {items.map((i) => (
                  <button
                    key={i.label}
                    onClick={() => {
                      if (i.href) router.push(i.href);
                      onClose();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-[12.5px] text-white/70 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    {i.label}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
