"use client";

import React from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  DollarSign,
  Film,
  Gauge as GaugeIcon,
  Layers,
  PlayCircle,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import { Panel, PanelHeader, Badge, Button, Progress, StatusPill, Segmented } from "@/components/ui";
import { Grid, PageHeader } from "@/components/Page";
import { Donut, StackedArea, chartLegend, HBars, Lines, ComposedChartX } from "@/components/charts";
import {
  activitySeries,
  efficientModels,
  monthlyTrend,
  providerDistribution,
  spendSeries,
  statusOverview,
} from "@/data/mock";
import { money } from "@/data/mock";
import { cn } from "@/utils/cn";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { api } from "@/lib/api";
import { localizedActivity, localizedKpis } from "@/data/localize";

const toneColor: Record<string, string> = {
  blue: "#5a93ff",
  violet: "#a78bfa",
  teal: "#2dd4bf",
  amber: "#fbbf24",
  rose: "#fb7185",
};

function Spark({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 24 - 2}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-7 w-full">
      <defs>
        <linearGradient id={`sp-${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <polygon points={`0,28 ${pts} 100,28`} fill={`url(#sp-${color.slice(1)})`} />
    </svg>
  );
}

function KpiCard({ k, i }: { k: typeof kpis[number]; i: number }) {
  const up = k.delta > 0;
  const flat = k.delta === 0;
  const good = ["spend", "cost-video"].includes(k.id) ? !up : up;
  return (
    <Panel
      className="group overflow-hidden transition-all duration-200 hover:border-white/[0.13] hover:shadow-[0_20px_50px_-30px_rgba(59,125,255,0.6)]"
      style={{ animationDelay: `${i * 35}ms` }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${toneColor[k.tone]}, transparent)` }}
      />
      <div className="flex items-start justify-between gap-2">
        <p className="label-xs leading-relaxed">{k.label}</p>
        {!flat && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-bold tnum",
              good ? "bg-emerald-500/12 text-emerald-400" : "bg-rose-500/12 text-rose-400",
            )}
          >
            {up ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
            {Math.abs(k.delta).toFixed(1)}%
          </span>
        )}
        {flat && <Badge tone="slate">{k.deltaLabel}</Badge>}
      </div>
      <div className="mt-2.5 flex items-end justify-between gap-3">
        <span className="text-[24px] font-bold leading-none tracking-tight text-white tnum">{k.value}</span>
        <div className="w-24 opacity-80 transition-opacity group-hover:opacity-100">
          <Spark data={k.spark} color={toneColor[k.tone]} />
        </div>
      </div>
      <p className="mt-2 text-[10.5px] text-white/35">{k.hint}</p>
    </Panel>
  );
}

export default function Overview() {
  const t = useTranslations("pages.overview");
  const tUi = useTranslations("ui");
  const locale = useLocale();
  const kpis = localizedKpis(locale);
  const recentActivity = localizedActivity(locale);
  const router = useRouter();
  const [range, setRange] = React.useState<"7d" | "28d" | "q">("28d");
  const [backend, setBackend] = React.useState<{ mode: string; configured: number; total: number } | null>(null);
  const series = range === "7d" ? activitySeries.slice(-7) : range === "q" ? activitySeries : activitySeries;
  const spend = range === "7d" ? spendSeries.slice(-7) : spendSeries;

  React.useEffect(() => {
    api
      .overview()
      .then((d) => setBackend({ mode: d.mode, configured: d.configured, total: d.total }))
      .catch(() => setBackend({ mode: "offline", configured: 0, total: 0 }));
  }, []);

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone={backend?.mode === "offline" ? "rose" : backend?.configured ? "amber" : "emerald"} dot>
              {backend?.mode === "hybrid"
                ? tUi("backendHybrid", { n: backend.configured, total: backend.total })
                : backend?.mode === "offline"
                  ? tUi("backendOffline")
                  : backend?.mode === "demo"
                    ? tUi("backendDemo")
                    : tUi("systemsOk")}
            </Badge>
            <Badge tone="blue">{tUi("inFlight")}</Badge>
            <Badge tone="violet">{tUi("lastSync")}</Badge>
            <Segmented
              value={range}
              onChange={setRange}
              size="sm"
              options={[
                { value: "7d", label: tUi("d7") },
                { value: "28d", label: tUi("d28") },
                { value: "q", label: tUi("quarter") },
              ]}
            />
          </>
        }
        actions={
          <>
            <Button variant="outline" icon={<DollarSign className="h-3.5 w-3.5" />} onClick={() => router.push("/cost")}>
              {tUi("costReport")}
            </Button>
            <Button variant="primary" icon={<PlayCircle className="h-3.5 w-3.5" />} onClick={() => router.push("/studio")}>
              {tUi("newProduction")}
            </Button>
          </>
        }
      />

      <div className="space-y-3">
        {/* KPI ROW */}
        <Grid cols={4} className="2xl:grid-cols-4">
          {kpis.map((k, i) => (
            <KpiCard key={k.id} k={k} i={i} />
          ))}
        </Grid>

        {/* ACTIVITY + STATUS */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
          <Panel className="xl:col-span-2" padded={false}>
            <div className="p-4">
              <PanelHeader
                icon={<Layers className="h-4 w-4" />}
                title="Production activity"
                subtitle="Daily asset generation volume by capability layer"
                right={
                  <div className="hidden md:block">
                    {chartLegend([
                      { name: "Videos", color: "#5a93ff" },
                      { name: "Images", color: "#a78bfa" },
                      { name: "Voice", color: "#2dd4bf" },
                    ])}
                  </div>
                }
              />
            </div>
            <div className="px-2 pb-2">
              <StackedArea
                data={series}
                keys={["videos", "images", "voice"]}
                colors={["#5a93ff", "#a78bfa", "#2dd4bf"]}
                height={244}
              />
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              icon={<GaugeIcon className="h-4 w-4" />}
              title="Production status"
              subtitle="1,284 projects this cycle"
            />
            <Donut data={statusOverview} height={186} inner={52} outer={78} centerValue="1,284" centerLabel="Projects" />
            <div className="mt-1 space-y-1.5">
              {statusOverview.map((s) => (
                <div key={s.name} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                  <span className="flex-1 text-[11.5px] text-white/55">{s.name}</span>
                  <span className="text-[11.5px] font-semibold text-white/85 tnum">{s.value}</span>
                  <span className="w-9 text-right text-[10px] text-white/30 tnum">
                    {((s.value / 1284) * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* SPEND + PROVIDER DIST + EFFICIENCY */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
          <Panel className="xl:col-span-2" padded={false}>
            <div className="flex items-start justify-between gap-4 p-4 pb-2">
              <PanelHeader
                icon={<DollarSign className="h-4 w-4" />}
                title="Monthly spending"
                subtitle="Spend attributed by capability layer"
              />
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-[17px] font-bold tracking-tight text-white tnum">$41,860</span>
                <Badge tone="emerald">−6.2% vs prior</Badge>
              </div>
            </div>
            <div className="px-2 pb-3">
              <StackedArea
                data={spend}
                keys={["video", "image", "llm", "audio", "editing"]}
                colors={["#5a93ff", "#a78bfa", "#fbbf24", "#2dd4bf", "#fb7185"]}
                height={230}
                money
              />
            </div>
            <div className="border-t border-white/[0.06] px-4 py-2.5">
              {chartLegend([
                { name: "Video generation", color: "#5a93ff", value: "$26.6k" },
                { name: "Image", color: "#a78bfa", value: "$11.2k" },
                { name: "LLM", color: "#fbbf24", value: "$8.1k" },
                { name: "Audio", color: "#2dd4bf", value: "$6.5k" },
                { name: "Editing", color: "#fb7185", value: "$0.5k" },
              ])}
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              icon={<Zap className="h-4 w-4" />}
              title="Provider usage distribution"
              subtitle="Share of total API spend"
              right={<Button size="xs" variant="ghost" onClick={() => router.push("/providers")}>{tUi("viewAll")}</Button>}
            />
            <Donut
              data={providerDistribution}
              height={196}
              inner={54}
              outer={80}
              centerValue="$41.9k"
              centerLabel="30-day spend"
            />
            <div className="mt-1 grid grid-cols-2 gap-x-3 gap-y-1.5">
              {providerDistribution.map((p) => (
                <div key={p.name} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
                  <span className="flex-1 truncate text-[11px] text-white/55">{p.name}</span>
                  <span className="text-[10.5px] font-semibold text-white/70 tnum">{p.value}%</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* RECENT ACTIVITY + EFFICIENT MODELS */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-5">
          <Panel className="xl:col-span-3" padded={false}>
            <div className="p-4 pb-3">
              <PanelHeader
                icon={<Bot className="h-4 w-4" />}
                title="Recent activity"
                subtitle="Streaming agent events across the workspace"
                right={<Badge tone="blue" dot>Live</Badge>}
              />
            </div>
            <div className="max-h-[352px] overflow-y-auto scroll-slim">
              {recentActivity.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-3 border-t border-white/[0.045] px-4 py-2.5 transition hover:bg-white/[0.025]"
                >
                  <StatusPill status={a.status} className="w-[92px] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-medium text-white/85">
                      <span className="text-accent-300">{a.agent}</span>
                      <span className="text-white/25"> · </span>
                      {a.action}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-white/32">{a.project}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-white/70 tnum">{money(a.cost, 2)}</span>
                  <span className="w-16 shrink-0 text-right text-[10px] text-white/28">{a.time}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="xl:col-span-2" padded={false}>
            <div className="p-4 pb-3">
              <PanelHeader
                icon={<Sparkles className="h-4 w-4" />}
                title="Most efficient AI models"
                subtitle="Composite score vs. cost per run"
                right={<Button size="xs" variant="ghost" onClick={() => router.push("/benchmark")}>{tUi("benchmark")}</Button>}
              />
            </div>
            <div className="px-2 pb-2">
              {efficientModels.map((m, i) => (
                <div key={m.model} className="rounded-lg px-2 py-2 transition hover:bg-white/[0.035]">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-white/[0.06] text-[10px] font-bold text-white/55 tnum">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold text-white/85">{m.model}</p>
                      <p className="truncate text-[10px] text-white/35">{m.provider} · {m.quality}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[12px] font-bold text-white/90 tnum">{m.score}</p>
                      <p className={cn("text-[9.5px] font-semibold tnum", m.trend > 0 ? "text-emerald-400" : "text-rose-400")}>
                        {m.trend > 0 ? "+" : ""}{m.trend}
                      </p>
                    </div>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 pl-7.5">
                    <Progress value={m.score} tone="blue" height="h-1" className="flex-1" />
                    <span className="w-16 text-right font-mono text-[9.5px] text-white/35">{m.latency}</span>
                    <span className="w-14 text-right font-mono text-[9.5px] text-white/35">
                      {m.cost < 1 ? `$${m.cost.toFixed(3)}` : money(m.cost, 2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* TREND STRIP */}
        <Panel padded={false}>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 pb-2">
            <PanelHeader
              icon={<Timer className="h-4 w-4" />}
              title="Six-month trajectory"
              subtitle="Spend vs. volume vs. composite quality — efficiency is trending up while unit cost falls"
            />
            {chartLegend([
              { name: "Total spend", color: "#5a93ff" },
              { name: "Productions", color: "#a78bfa" },
              { name: "Quality", color: "#2dd4bf" },
              { name: "Cost / video", color: "#fbbf24" },
            ])}
          </div>
          <div className="px-2 pb-2">
            <ComposedChartX
              data={monthlyTrend}
              bars={["cost"]}
              lines={["volume", "quality"]}
              colors={["#5a93ff", "#a78bfa", "#2dd4bf"]}
              height={220}
              moneyBar
            />
          </div>
        </Panel>

        {/* SECONDARY STRIP */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <Panel>
            <PanelHeader title="Cost per approved video" subtitle="USD, trailing 6 months" />
            <Lines data={monthlyTrend} keys={["costPer"]} colors={["#fbbf24"]} height={170} />
          </Panel>
          <Panel>
            <PanelHeader title="Provider spend leaders" subtitle="30-day attributed spend" />
            <HBars
              data={providerDistribution.map((p) => ({ name: p.name, value: p.spend, color: p.color }))}
              height={170}
              money
            />
          </Panel>
          <Panel>
            <PanelHeader title="Quality composite" subtitle="Weighted QC score vs. revision rate" />
            <Lines
              data={monthlyTrend.map((m) => ({ label: m.label, quality: m.quality, revisions: 28 - m.quality * 0.12 }))}
              keys={["quality", "revisions"]}
              colors={["#2dd4bf", "#fb7185"]}
              height={170}
            />
          </Panel>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2.5">
          <Film className="h-3.5 w-3.5 text-white/30" />
          <p className="text-[11px] text-white/40">
            Demonstration dataset. Provider names, model versions, pricing and benchmark scores are illustrative and not verified against live vendor tariffs.
          </p>
        </div>
      </div>
    </>
  );
}
