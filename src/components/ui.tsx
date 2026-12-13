"use client";

import React from "react";
import { cn } from "@/utils/cn";
import { X, ChevronDown, Search } from "lucide-react";

/* ─────────────────────────────── Card ─────────────────────────────── */

export function Panel({
  className,
  children,
  padded = true,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { padded?: boolean }) {
  return (
    <div
      className={cn(
        "panel relative rounded-xl",
        padded && "p-4",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function PanelHeader({
  title,
  subtitle,
  right,
  icon,
  className,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex items-start gap-2.5 min-w-0">
        {icon && <div className="mt-0.5 text-accent-400">{icon}</div>}
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold tracking-tight text-white/92">{title}</h3>
          {subtitle && <p className="mt-1 text-[11px] leading-snug text-white/40">{subtitle}</p>}
        </div>
      </div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
}

/* ─────────────────────────────── Badge ─────────────────────────────── */

const toneMap: Record<string, string> = {
  blue: "text-accent-300 bg-accent-500/10 border-accent-500/25",
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/25",
  teal: "text-teal-400 bg-teal-500/10 border-teal-500/25",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/25",
  rose: "text-rose-400 bg-rose-500/10 border-rose-500/25",
  slate: "text-slate-300 bg-white/[0.05] border-white/10",
};

export function Badge({
  children,
  tone = "slate",
  className,
  dot,
}: {
  children: React.ReactNode;
  tone?: keyof typeof toneMap | string;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-[3px] text-[10.5px] font-semibold tracking-tight whitespace-nowrap",
        toneMap[tone] ?? toneMap.slate,
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export const statusTone = (s: string) =>
  ({
    active: "emerald",
    done: "emerald",
    processing: "blue",
    idle: "slate",
    pending: "slate",
    degraded: "amber",
    offline: "slate",
    error: "rose",
    reject: "rose",
    revision: "amber",
    approve: "emerald",
  }[s] ?? "slate");

export function StatusPill({ status, className }: { status: string; className?: string }) {
  const tone = statusTone(status);
  const animated = status === "processing" || status === "active";
  return (
    <Badge tone={tone} className={cn("capitalize", className)} dot={animated}>
      <span className="relative flex h-1.5 w-1.5">
        {animated && <span className="pulse-dot absolute inset-0 rounded-full bg-current" />}
        <span className={cn("h-1.5 w-1.5 rounded-full bg-current", animated && "relative")} />
      </span>
      <span className="capitalize">{status}</span>
    </Badge>
  );
}

/* ─────────────────────────────── Button ─────────────────────────────── */

export function Button({
  children,
  variant = "ghost",
  size = "md",
  className,
  icon,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline" | "danger" | "subtle";
  size?: "sm" | "md" | "xs";
  icon?: React.ReactNode;
}) {
  const sizes = {
    xs: "h-6 px-2 text-[10.5px] gap-1 rounded-md",
    sm: "h-7 px-2.5 text-[11px] gap-1.5 rounded-md",
    md: "h-8.5 px-3 text-[12px] gap-2 rounded-lg",
  };
  const variants = {
    primary:
      "bg-accent-500 text-white hover:bg-accent-400 shadow-[0_1px_0_0_rgba(255,255,255,0.18)_inset,0_6px_16px_-8px_rgba(59,125,255,0.9)] border border-accent-400/40",
    outline: "border border-white/12 text-white/80 hover:bg-white/[0.06] hover:text-white",
    ghost: "text-white/55 hover:text-white hover:bg-white/[0.06]",
    subtle: "bg-white/[0.06] text-white/75 hover:bg-white/[0.11] border border-white/8",
    danger: "border border-rose-500/30 text-rose-400 hover:bg-rose-500/12",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 active:scale-[0.985] disabled:opacity-40 disabled:pointer-events-none",
        sizes[size],
        variants[variant],
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

/* ─────────────────────────────── Inputs ─────────────────────────────── */

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-baseline justify-between">
        <label className="label-xs">{label}</label>
        {hint && <span className="text-[10px] text-white/35">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function TextInput({ className, ...rest }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-8.5 w-full rounded-lg border border-white/10 bg-black/25 px-2.5 text-[12px] text-white/90 placeholder:text-white/25 outline-none transition focus:border-accent-500/55 focus:bg-black/40",
        className,
      )}
      {...rest}
    />
  );
}

export function TextArea({ className, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full resize-none rounded-lg border border-white/10 bg-black/25 p-2.5 text-[12px] leading-relaxed text-white/90 placeholder:text-white/25 outline-none transition focus:border-accent-500/55 focus:bg-black/40 scroll-slim",
        className,
      )}
      {...rest}
    />
  );
}

export function Select({
  value,
  onChange,
  options,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8.5 w-full appearance-none rounded-lg border border-white/10 bg-black/25 pl-2.5 pr-7 text-[12px] text-white/90 outline-none transition focus:border-accent-500/55"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-ink-800 text-white">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute end-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
    </div>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
  size = "md",
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: React.ReactNode }[];
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-white/8 bg-black/30 p-0.5",
        className,
      )}
    >
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md font-semibold tracking-tight transition-all duration-150",
            size === "sm" ? "h-6 px-2 text-[10.5px]" : "h-7 px-2.5 text-[11.5px]",
            value === o.value
              ? "bg-white/[0.10] text-white shadow-[0_1px_0_0_rgba(255,255,255,0.1)_inset]"
              : "text-white/45 hover:text-white/80",
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className="inline-flex items-center gap-2.5 group"
    >
      <span
        className={cn(
          "relative h-4.5 w-8 rounded-full border transition-colors duration-200",
          on ? "border-accent-400/50 bg-accent-500/85" : "border-white/12 bg-white/[0.07]",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all duration-200",
            on ? "left-4.5" : "left-0.5 bg-white/60",
          )}
        />
      </span>
      {label && <span className="text-[12px] text-white/65 group-hover:text-white/90">{label}</span>}
    </button>
  );
}

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="relative flex h-4 items-center">
      <div className="absolute h-1.5 w-full rounded-full bg-white/[0.08]" />
      <div
        className="absolute h-1.5 rounded-full bg-gradient-to-r from-accent-600 to-accent-400"
        style={{ width: `${pct}%` }}
      />
      <div
        className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-accent-400 bg-ink-900 shadow-[0_0_0_3px_rgba(59,125,255,0.14)]"
        style={{ left: `${pct}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="relative z-10 h-4 w-full cursor-pointer opacity-0"
      />
    </div>
  );
}

/* ─────────────────────────────── Tabs ─────────────────────────────── */

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: { key: T; label: string; count?: number; icon?: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1 border-b border-white/[0.07]", className)}>
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={cn(
            "relative inline-flex items-center gap-2 px-3 pb-2.5 pt-1.5 text-[12px] font-semibold tracking-tight transition-colors",
            value === t.key ? "text-white" : "text-white/40 hover:text-white/70",
          )}
        >
          {t.icon}
          {t.label}
          {t.count !== undefined && (
            <span className="rounded bg-white/[0.08] px-1.5 py-px text-[10px] text-white/50 tnum">{t.count}</span>
          )}
          {value === t.key && (
            <span className="absolute inset-x-2 -bottom-px h-px rounded-full bg-gradient-to-r from-transparent via-accent-400 to-transparent" />
          )}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────── Modal ─────────────────────────────── */

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = "max-w-2xl",
  icon,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string;
  icon?: React.ReactNode;
}) {
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto scroll-slim p-4 sm:p-8">
      <div className="fixed inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cn(
          "anim-in relative my-auto w-full rounded-2xl border border-white/10 bg-ink-850 shadow-[0_40px_120px_-30px_rgba(0,0,0,1)]",
          width,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-5 py-4">
          <div className="flex items-start gap-3 min-w-0">
            {icon && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-accent-400">
                {icon}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="text-[14px] font-semibold tracking-tight text-white">{title}</h2>
              {subtitle && <p className="mt-0.5 text-[11.5px] text-white/40">{subtitle}</p>}
            </div>
          </div>
          <button onClick={onClose} className="rounded-md p-1 text-white/35 transition hover:bg-white/[0.07] hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[68vh] overflow-y-auto scroll-slim px-5 py-4">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 border-t border-white/[0.07] bg-black/20 px-5 py-3 rounded-b-2xl">{footer}</div>}
      </div>
    </div>
  );
}

/* ─────────────────────────────── Progress ─────────────────────────────── */

export function Progress({
  value,
  className,
  tone = "blue",
  height = "h-1.5",
}: {
  value: number;
  className?: string;
  tone?: "blue" | "violet" | "teal" | "amber" | "rose" | "emerald";
  height?: string;
}) {
  const grad = {
    blue: "from-accent-600 to-accent-400",
    violet: "from-violet-600 to-violet-400",
    teal: "from-teal-500 to-teal-400",
    amber: "from-amber-600 to-amber-400",
    rose: "from-rose-600 to-rose-400",
    emerald: "from-emerald-600 to-emerald-400",
  }[tone];
  return (
    <div className={cn("relative w-full overflow-hidden rounded-full bg-white/[0.07]", height, className)}>
      <div
        className={cn("h-full rounded-full bg-gradient-to-r transition-[width] duration-500", grad)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

/* ─────────────────────────────── Table ─────────────────────────────── */

export function Th({
  children,
  className,
  sortable,
  active,
  dir,
  onSort,
  align = "left",
}: {
  children?: React.ReactNode;
  className?: string;
  sortable?: boolean;
  active?: boolean;
  dir?: "asc" | "desc";
  onSort?: () => void;
  align?: "left" | "right" | "center";
}) {
  return (
    <th
      className={cn(
        "sticky top-0 z-10 whitespace-nowrap border-b border-white/[0.07] bg-ink-800/95 px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40 backdrop-blur",
        align === "right" && "text-right",
        align === "center" && "text-center",
        sortable && "cursor-pointer select-none hover:text-white/75",
        active && "text-accent-300",
        className,
      )}
      onClick={onSort}
    >
      <span className={cn("inline-flex items-center gap-1", align === "right" && "flex-row-reverse")}>
        {children}
        {sortable && (
          <span className={cn("inline-flex flex-col leading-none", active ? "text-accent-400" : "text-white/25")}>
            <span className={cn("text-[7px]", dir === "asc" && "opacity-100")}>▲</span>
            <span className={cn("text-[7px]", dir === "desc" && "opacity-100")}>▼</span>
          </span>
        )}
      </span>
    </th>
  );
}

export function Td({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cn("px-3 py-2.5 text-[12px] text-white/70", className)}>{children}</td>;
}

export function TableShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto scroll-slim rounded-xl border border-white/[0.07] bg-ink-850/60", className)}>
      <table className="w-full border-collapse">{children}</table>
    </div>
  );
}

/* ─────────────────────────────── Misc ─────────────────────────────── */

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/[0.09] bg-black/15 px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/35">
        {icon}
      </div>
      <div className="space-y-1">
        <p className="text-[13px] font-semibold text-white/80">{title}</p>
        <p className="max-w-sm text-[11.5px] leading-relaxed text-white/40">{body}</p>
      </div>
      {action}
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-8 w-full rounded-lg border border-white/10 bg-black/25 pl-8 pr-7 text-[12px] text-white/85 placeholder:text-white/25 outline-none transition focus:border-accent-500/55"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export function StatBar({ label, value, max, tone = "blue", suffix }: { label: string; value: number; max: number; tone?: string; suffix?: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between text-[11px]">
        <span className="text-white/50">{label}</span>
        <span className="font-semibold text-white/85 tnum">
          {value}
          {suffix}
        </span>
      </div>
      <Progress value={(value / max) * 100} tone={tone as never} height="h-1" />
    </div>
  );
}

export function Mono({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[11px] tracking-tight text-white/55", className)}>{children}</span>;
}

export function Tooltip({ active, payload, label, formatter }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/12 bg-ink-850/95 px-2.5 py-2 shadow-xl backdrop-blur">
      {label !== undefined && <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">{label}</p>}
      <div className="space-y-1">
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-white/55">
              <span className="h-1.5 w-1.5 rounded-sm" style={{ background: p.color || p.fill }} />
              {p.name}
            </span>
            <span className="font-semibold text-white/90 tnum">
              {formatter ? formatter(p.value, p.name) : p.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
