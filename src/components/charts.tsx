"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { Tooltip } from "@/components/ui";

const axis = { tickLine: false, axisLine: false, tick: { fontSize: 10.5 } } as const;

export function ChartTooltip({ money }: { money?: boolean }) {
  return (
    <Tooltip
      content={({ active, payload, label }: any) => {
        if (!active || !payload?.length) return null;
        return (
          <div className="rounded-lg border border-white/12 bg-ink-850/95 px-2.5 py-2 shadow-2xl backdrop-blur-md">
            {label !== undefined && (
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">{label}</p>
            )}
            <div className="space-y-1">
              {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center justify-between gap-5 text-[11px]">
                  <span className="flex items-center gap-1.5 text-white/55">
                    <span className="h-1.5 w-1.5 rounded-sm" style={{ background: p.color || p.fill }} />
                    {p.name}
                  </span>
                  <span className="font-semibold text-white/90 tnum">
                    {money ? `$${Number(p.value).toLocaleString("en-US")}` : Number(p.value).toLocaleString("en-US")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}

/* ─────────── Area (stacked) ─────────── */
export function StackedArea({
  data,
  keys,
  colors,
  height = 240,
  stacked = true,
  money = false,
  xKey = "label",
}: {
  data: any[];
  keys: string[];
  colors: string[];
  height?: number;
  stacked?: boolean;
  money?: boolean;
  xKey?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 6, right: 6, left: -14, bottom: 0 }}>
        <defs>
          {keys.map((k, i) => (
            <linearGradient key={k} id={`g-${k.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors[i]} stopOpacity={0.42} />
              <stop offset="100%" stopColor={colors[i]} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} {...axis} interval="preserveStartEnd" minTickGap={26} />
        <YAxis {...axis} width={46} tickFormatter={(v) => (money ? `$${(v / 1000).toFixed(v >= 1000 ? 0 : 1)}k` : v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`)} />
        {ChartTooltip({ money })}
        {keys.map((k, i) => (
          <Area
            key={k}
            type="monotone"
            dataKey={k}
            name={k}
            stackId={stacked ? "1" : undefined}
            stroke={colors[i]}
            strokeWidth={1.6}
            fill={`url(#g-${k.replace(/\s/g, "")})`}
            activeDot={{ r: 3, strokeWidth: 0 }}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* ─────────── Bars (grouped) ─────────── */
export function GroupedBars({
  data,
  keys,
  colors,
  height = 240,
  money = false,
  xKey = "label",
}: {
  data: any[];
  keys: string[];
  colors: string[];
  height?: number;
  money?: boolean;
  xKey?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 6, right: 6, left: -14, bottom: 0 }} barGap={2}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} {...axis} interval="preserveStartEnd" minTickGap={26} />
        <YAxis {...axis} width={46} tickFormatter={(v) => (money ? `$${(v / 1000).toFixed(0)}k` : v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`)} />
        {ChartTooltip({ money })}
        {keys.map((k, i) => (
          <Bar key={k} dataKey={k} name={k} fill={colors[i]} radius={[3, 3, 0, 0]} maxBarSize={22} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ─────────── Composed ─────────── */
export function ComposedChartX({
  data,
  bars,
  lines,
  colors,
  height = 240,
  moneyBar = false,
  xKey = "label",
}: {
  data: any[];
  bars: string[];
  lines: string[];
  colors: string[];
  height?: number;
  moneyBar?: boolean;
  xKey?: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 6, right: 6, left: -14, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis yAxisId="l" {...axis} width={46} tickFormatter={(v) => (moneyBar ? `$${(v / 1000).toFixed(0)}k` : `${v}`)} />
        <YAxis yAxisId="r" orientation="right" {...axis} width={40} />
        {ChartTooltip({ money: moneyBar })}
        {bars.map((k, i) => (
          <Bar key={k} yAxisId="l" dataKey={k} name={k} fill={colors[i]} radius={[3, 3, 0, 0]} maxBarSize={26} />
        ))}
        {lines.map((k, i) => (
          <Line
            key={k}
            yAxisId="r"
            type="monotone"
            dataKey={k}
            name={k}
            stroke={colors[bars.length + i]}
            strokeWidth={1.8}
            dot={false}
            activeDot={{ r: 3, strokeWidth: 0 }}
          />
        ))}
      </ComposedChart>
    </ResponsiveContainer>
  );
}

/* ─────────── Line ─────────── */
export function Lines({
  data,
  keys,
  colors,
  height = 200,
  xKey = "label",
  formatter,
}: {
  data: any[];
  keys: string[];
  colors: string[];
  height?: number;
  xKey?: string;
  formatter?: (v: number) => string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} width={42} tickFormatter={formatter ?? ((v: number) => `${v}`)} />
        {ChartTooltip({})}
        {keys.map((k, i) => (
          <Line key={k} type="monotone" dataKey={k} name={k} stroke={colors[i]} strokeWidth={1.8} dot={false} activeDot={{ r: 3, strokeWidth: 0 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

/* ─────────── Donut ─────────── */
export function Donut({
  data,
  height = 210,
  inner = 58,
  outer = 84,
  centerLabel,
  centerValue,
}: {
  data: { name: string; value: number; color: string }[];
  height?: number;
  inner?: number;
  outer?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          {ChartTooltip({})}
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={inner}
            outerRadius={outer}
            paddingAngle={2}
            stroke="none"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {centerValue && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[18px] font-bold tracking-tight text-white tnum">{centerValue}</span>
          {centerLabel && <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/35">{centerLabel}</span>}
        </div>
      )}
    </div>
  );
}

/* ─────────── Radar ─────────── */
export function RadarX({
  data,
  series,
  height = 260,
}: {
  data: { dim: string; [k: string]: string | number }[];
  series: { key: string; color: string }[];
  height?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="dim" tick={{ fontSize: 9.5, fill: "rgba(230,234,242,0.45)" }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        {ChartTooltip({})}
        {series.map((s) => (
          <Radar key={s.key} name={s.key} dataKey={s.key} stroke={s.color} fill={s.color} fillOpacity={0.14} strokeWidth={1.7} />
        ))}
      </RadarChart>
    </ResponsiveContainer>
  );
}

/* ─────────── Radial gauge ─────────── */
export function Gauge({ value, color = "#3b7dff", height = 130, label }: { value: number; color?: string; height?: number; label?: string }) {
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <RadialBarChart
          data={[{ name: label ?? "score", value, fill: color }]}
          innerRadius="72%"
          outerRadius="100%"
          startAngle={210}
          endAngle={-30}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar background={{ fill: "rgba(255,255,255,0.06)" }} dataKey="value" cornerRadius={8} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-2">
        <span className="text-[20px] font-bold tracking-tight text-white tnum">{value.toFixed(1)}</span>
        {label && <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/35">{label}</span>}
      </div>
    </div>
  );
}

/* ─────────── Horizontal bars ─────────── */
export function HBars({
  data,
  height = 200,
  money = false,
}: {
  data: { name: string; value: number; color: string }[];
  height?: number;
  money?: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 2, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" {...axis} hide />
        <YAxis type="category" dataKey="name" {...axis} width={104} tick={{ fontSize: 10.5, fill: "rgba(230,234,242,0.6)" }} />
        {ChartTooltip({ money })}
        <Bar dataKey="value" name="Spend" radius={[3, 3, 3, 3]} maxBarSize={16} label={{ position: "right", fontSize: 10, fill: "rgba(255,255,255,0.5)", formatter: (v: any) => (money ? `$${(Number(v) / 1000).toFixed(1)}k` : `${v}`) }}>
          {data.map((d) => (
            <Cell key={d.name} fill={d.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export const chartLegend = (items: { name: string; color: string; value?: string }[]) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
    {items.map((i) => (
      <span key={i.name} className="inline-flex items-center gap-1.5 text-[10.5px] text-white/50">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: i.color }} />
        {i.name}
        {i.value && <span className="text-white/35 tnum">{i.value}</span>}
      </span>
    ))}
  </div>
);

export { Legend };
