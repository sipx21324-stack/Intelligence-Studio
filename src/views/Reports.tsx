"use client";

import { useTranslations } from "next-intl";

import React from "react";
import { BarChart3, Calendar, Download, FileText, PieChart as PieIcon, Printer, Share2, TrendingUp } from "lucide-react";
import { Badge, Button, Panel, PanelHeader, Progress, Segmented, Select, Th, Td, TableShell } from "@/components/ui";
import { Grid, PageHeader } from "@/components/Page";
import { ComposedChartX, StackedArea, GroupedBars, HBars, Lines, chartLegend } from "@/components/charts";
import {
  activitySeries,
  agentPerf,
  money,
  monthlyTrend,
  providerPerf,
  revisionRates,
  reportQualityTrend,
  spendSeries,
  statusOverview,
} from "@/data/mock";
import { cn } from "@/utils/cn";

export default function Reports() {
  const t = useTranslations("pages.reports");
  const [range, setRange] = React.useState<"month" | "quarter" | "year">("month");
  const [project, setProject] = React.useState("All projects");
  const [section, setSection] = React.useState<"volume" | "providers" | "cost" | "quality" | "people">("volume");

  const reports = [
    { name: "February production & cost report", type: "Monthly", size: "2.4 MB", when: "Today 06:00", status: "Ready" },
    { name: "Q1 provider performance review", type: "Quarterly", size: "5.1 MB", when: "Feb 20", status: "Ready" },
    { name: "Model benchmark digest — video tier", type: "Ad-hoc", size: "1.8 MB", when: "Feb 18", status: "Ready" },
    { name: "Client profitability — Northwind", type: "Monthly", size: "3.2 MB", when: "Feb 15", status: "Ready" },
    { name: "Quality control audit trail", type: "Ad-hoc", size: "0.9 MB", when: "Feb 12", status: "Generating" },
  ];

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue">Feb 1 – Feb 28</Badge>
            <Badge tone="emerald">5 scheduled reports</Badge>
            <Badge tone="violet">Auto-delivered 06:00 UTC</Badge>
          </>
        }
        actions={
          <>
            <Select
              className="w-44"
              value={project}
              onChange={setProject}
              options={[
                { value: "All projects", label: "All projects" },
                { value: "PRJ-4821", label: "PRJ-4821 · Aurora" },
                { value: "PRJ-4802", label: "PRJ-4802 · Holiday" },
                { value: "PRJ-4799", label: "PRJ-4799 · Fintech" },
              ]}
            />
            <Button variant="outline" icon={<Share2 className="h-3.5 w-3.5" />}>Share</Button>
            <Button variant="primary" icon={<Download className="h-3.5 w-3.5" />}>Export PDF</Button>
          </>
        }
      />

      {/* filters */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Segmented
          value={range}
          onChange={setRange}
          options={[
            { value: "month", label: "This month" },
            { value: "quarter", label: "Quarter" },
            { value: "year", label: "Trailing year" },
          ]}
        />
        <Segmented
          value={section}
          onChange={setSection}
          options={[
            { value: "volume", label: "Volume" },
            { value: "providers", label: "Providers" },
            { value: "cost", label: "Cost" },
            { value: "quality", label: "Quality" },
            { value: "people", label: "Employees" },
          ]}
        />
        <Badge tone="slate" className="ml-auto">
          <Calendar className="mr-1 inline h-2.5 w-2.5" /> Reporting period: February 2026
        </Badge>
      </div>

      {/* summary */}
      <Grid cols={4} className="mb-3">
        {[
          { l: "Productions delivered", v: "842", d: "+8.9%" },
          { l: "Total asset outputs", v: "31,208", d: "+12.4%" },
          { l: "Total API spend", v: money(41860, 0), d: "−6.2%" },
          { l: "Quality composite", v: "91.4", d: "+3.1" },
        ].map((k) => (
          <Panel key={k.l} className="overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-400 to-transparent opacity-50" />
            <p className="label-xs">{k.l}</p>
            <div className="mt-2.5 flex items-end justify-between">
              <span className="text-[22px] font-bold leading-none tracking-tight text-white tnum">{k.v}</span>
              <span className={cn("text-[10.5px] font-semibold tnum", k.d.startsWith("+") ? "text-emerald-400" : "text-rose-400")}>{k.d}</span>
            </div>
          </Panel>
        ))}
      </Grid>

      {section === "volume" && (
        <div className="space-y-3">
          <Panel padded={false}>
            <div className="flex flex-wrap items-start justify-between gap-3 p-4 pb-2">
              <PanelHeader icon={<BarChart3 className="h-4 w-4" />} title="Production volume by asset type" subtitle="Daily generation across video, image and voice layers" />
              {chartLegend([
                { name: "Videos", color: "#5a93ff" },
                { name: "Images", color: "#a78bfa" },
                { name: "Voice", color: "#2dd4bf" },
                { name: "Failures", color: "#fb7185" },
              ])}
            </div>
            <div className="px-2 pb-3">
              <StackedArea data={activitySeries} keys={["videos", "images", "voice"]} colors={["#5a93ff", "#a78bfa", "#2dd4bf"]} height={260} />
            </div>
          </Panel>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <Panel>
              <PanelHeader icon={<PieIcon className="h-4 w-4" />} title="Status distribution" subtitle="All projects in the reporting period" />
              <div className="mt-3 space-y-2">
                {statusOverview.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-baseline justify-between">
                      <span className="flex items-center gap-2 text-[11.5px] text-white/60">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                        {s.name}
                      </span>
                      <span className="text-[11.5px] font-semibold text-white/80 tnum">{s.value}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full" style={{ width: `${(s.value / 1284) * 100}%`, background: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel>
              <PanelHeader icon={<TrendingUp className="h-4 w-4" />} title="Six-month volume & spend" subtitle="Output scales while unit cost declines" />
              <ComposedChartX data={monthlyTrend} bars={["cost"]} lines={["volume"]} colors={["#5a93ff", "#a78bfa"]} height={230} moneyBar />
            </Panel>
          </div>
        </div>
      )}

      {section === "providers" && (
        <div className="space-y-3">
          <Panel padded={false}>
            <div className="flex flex-wrap items-start justify-between gap-3 p-4 pb-2">
              <PanelHeader icon={<BarChart3 className="h-4 w-4" />} title="Provider performance" subtitle="Success rate vs. average latency across video and image routes" />
              {chartLegend([
                { name: "Success rate %", color: "#34d399" },
                { name: "Latency (s)", color: "#fbbf24" },
                { name: "Spend (k)", color: "#5a93ff" },
              ])}
            </div>
            <div className="px-2 pb-3">
              <GroupedBars
                data={providerPerf.map((p) => ({ label: p.name, Success: p.success, Latency: Math.min(100, p.latency), Spend: Math.min(100, p.spend / 300) }))}
                keys={["Success", "Latency", "Spend"]}
                colors={["#34d399", "#fbbf24", "#5a93ff"]}
                height={280}
              />
            </div>
          </Panel>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <Panel padded={false}>
              <div className="p-4 pb-2">
                <PanelHeader title="Provider scorecard" subtitle="Ranked by reliability index (success × speed / cost)" />
              </div>
              <TableShell className="rounded-t-none border-0 border-t border-b-0">
                <thead>
                  <tr>
                    <Th>Provider</Th>
                    <Th>Layer</Th>
                    <Th align="right">Success</Th>
                    <Th align="right">Latency</Th>
                    <Th align="right">Spend</Th>
                    <Th>Index</Th>
                  </tr>
                </thead>
                <tbody>
                  {[...providerPerf]
                    .map((p) => ({ ...p, idx: p.success * (1 / Math.max(1, p.latency / 10)) }))
                    .sort((a, b) => b.idx - a.idx)
                    .map((p) => (
                      <tr key={p.name} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                        <Td className="font-semibold text-white/85">{p.name}</Td>
                        <Td><Badge tone="slate">{p.category}</Badge></Td>
                        <Td className="text-right text-emerald-400 tnum">{p.success}%</Td>
                        <Td className="text-right font-mono text-[11px] text-white/65">{p.latency}s</Td>
                        <Td className="text-right font-mono text-[11px] text-white/75">{money(p.spend, 0)}</Td>
                        <Td>
                          <div className="flex items-center gap-2">
                            <span className="w-9 text-[11px] font-bold text-white tnum">{p.idx.toFixed(1)}</span>
                            <Progress value={Math.min(100, p.idx * 4)} tone="blue" height="h-1" className="flex-1" />
                          </div>
                        </Td>
                      </tr>
                    ))}
                </tbody>
              </TableShell>
            </Panel>
            <Panel>
              <PanelHeader icon={<BarChart3 className="h-4 w-4" />} title="Spend concentration" subtitle="Top 12 providers by 30-day attributed spend" />
              <HBars
                data={[...providerPerf].sort((a, b) => b.spend - a.spend).map((p) => ({ name: p.name, value: p.spend, color: p.category === "Video" ? "#5a93ff" : "#a78bfa" }))}
                height={300}
                money
              />
            </Panel>
          </div>
        </div>
      )}

      {section === "cost" && (
        <div className="space-y-3">
          <Panel padded={false}>
            <div className="flex flex-wrap items-start justify-between gap-3 p-4 pb-2">
              <PanelHeader icon={<TrendingUp className="h-4 w-4" />} title="Cost trend by layer" subtitle="28-day attributed spend" />
              {chartLegend([
                { name: "Video", color: "#5a93ff" },
                { name: "Image", color: "#a78bfa" },
                { name: "LLM", color: "#fbbf24" },
                { name: "Audio", color: "#2dd4bf" },
                { name: "Editing", color: "#fb7185" },
              ])}
            </div>
            <div className="px-2 pb-3">
              <StackedArea data={spendSeries} keys={["video", "image", "llm", "audio", "editing"]} colors={["#5a93ff", "#a78bfa", "#fbbf24", "#2dd4bf", "#fb7185"]} height={280} money />
            </div>
          </Panel>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <Panel>
              <PanelHeader title="Cost per approved video" subtitle="Falling unit cost with rising volume" />
              <Lines data={monthlyTrend} keys={["costPer"]} colors={["#fbbf24"]} height={230} formatter={(v) => `$${v}`} />
            </Panel>
            <Panel>
              <PanelHeader title="Volume vs. cost" subtitle="Efficiency frontier over six months" />
              <Lines data={monthlyTrend} keys={["cost", "volume"]} colors={["#5a93ff", "#a78bfa"]} height={230} />
            </Panel>
          </div>
        </div>
      )}

      {section === "quality" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <Panel>
              <PanelHeader icon={<TrendingUp className="h-4 w-4" />} title="Quality composite trend" subtitle="Weighted six-dimension QC score" />
              <Lines data={reportQualityTrend} keys={["score"]} colors={["#2dd4bf"]} height={240} />
            </Panel>
            <Panel>
              <PanelHeader icon={<TrendingUp className="h-4 w-4" />} title="Revision rate" subtitle="Human-requested revisions per month" />
              <GroupedBars data={revisionRates.map((r) => ({ label: r.label, Revision: r.rate }))} keys={["Revision"]} colors={["#fb7185"]} height={240} />
            </Panel>
          </div>
          <Panel padded={false}>
            <div className="p-4 pb-2">
              <PanelHeader title="Quality dimension breakdown" subtitle="Month-over-month movement by QC dimension" />
            </div>
            <div className="px-2 pb-3">
              <StackedArea
                data={monthlyTrend.map((m) => ({ label: m.label, Script: m.quality - 2, Visual: m.quality - 4, Consistency: m.quality - 6, Audio: m.quality + 2, Editing: m.quality - 1, Brand: m.quality - 3 }))}
                keys={["Script", "Visual", "Consistency", "Audio", "Editing", "Brand"]}
                colors={["#5a93ff", "#a78bfa", "#2dd4bf", "#fbbf24", "#fb7185", "#34d399"]}
                height={250}
                stacked={false}
              />
            </div>
          </Panel>
        </div>
      )}

      {section === "people" && (
        <div className="space-y-3">
          <Panel padded={false}>
            <div className="flex flex-wrap items-start justify-between gap-3 p-4 pb-2">
              <PanelHeader icon={<BarChart3 className="h-4 w-4" />} title="AI employee performance" subtitle="Lifetime tasks, quality composite and attributed cost" />
              {chartLegend([
                { name: "Tasks", color: "#5a93ff" },
                { name: "Quality", color: "#2dd4bf" },
                { name: "Monthly cost", color: "#fbbf24" },
              ])}
            </div>
            <div className="px-2 pb-3">
              <GroupedBars
                data={agentPerf.map((a) => ({ label: a.name, Tasks: Math.min(100, a.tasks / 40), Quality: a.quality, Cost: Math.min(100, a.cost / 100) }))}
                keys={["Tasks", "Quality", "Cost"]}
                colors={["#5a93ff", "#2dd4bf", "#fbbf24"]}
                height={280}
              />
            </div>
          </Panel>
          <TableShell>
            <thead>
              <tr>
                <Th>AI employee</Th>
                <Th align="right">Lifetime tasks</Th>
                <Th align="right">Quality</Th>
                <Th align="right">Success</Th>
                <Th align="right">Monthly cost</Th>
                <Th align="right">Cost / task</Th>
                <Th>Efficiency</Th>
              </tr>
            </thead>
            <tbody>
              {[...agentPerf]
                .map((a) => ({ ...a, eff: a.quality / Math.max(0.01, a.cost / a.tasks * 100) }))
                .sort((a, b) => b.eff - a.eff)
                .map((a) => (
                  <tr key={a.name} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                    <Td className="font-semibold text-white/85">{a.name}</Td>
                    <Td className="text-right text-white/70 tnum">{a.tasks.toLocaleString()}</Td>
                    <Td className="text-right text-white/80 tnum">{a.quality}</Td>
                    <Td className="text-right text-emerald-400 tnum">{a.success}%</Td>
                    <Td className="text-right font-mono text-[11px] text-white/75">{money(a.cost, 0)}</Td>
                    <Td className="text-right font-mono text-[11px] text-white/60">{money(a.cost / a.tasks, 3)}</Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <span className="w-10 text-[11px] font-bold text-white tnum">{a.eff.toFixed(2)}</span>
                        <Progress value={Math.min(100, a.eff * 12)} tone="emerald" height="h-1" className="flex-1" />
                      </div>
                    </Td>
                  </tr>
                ))}
            </tbody>
          </TableShell>
        </div>
      )}

      {/* scheduled reports */}
      <Panel padded={false} className="mt-3">
        <div className="flex items-start justify-between gap-3 p-4 pb-3">
          <PanelHeader icon={<FileText className="h-4 w-4" />} title="Scheduled & generated reports" subtitle="Delivered to workspace distribution list" />
          <Button size="sm" variant="outline" icon={<Printer className="h-3 w-3" />}>Schedule new</Button>
        </div>
        <TableShell className="rounded-t-none border-0 border-t border-b-0">
          <thead>
            <tr>
              <Th>Report</Th>
              <Th>Type</Th>
              <Th align="right">Size</Th>
              <Th>Generated</Th>
              <Th>Status</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.name} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                <Td className="font-semibold text-white/85">{r.name}</Td>
                <Td><Badge tone="slate">{r.type}</Badge></Td>
                <Td className="text-right text-white/60 tnum">{r.size}</Td>
                <Td className="text-[11px] text-white/45">{r.when}</Td>
                <Td><Badge tone={r.status === "Ready" ? "emerald" : "blue"} dot={r.status !== "Ready"}>{r.status}</Badge></Td>
                <Td className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="xs" variant="subtle"><Download className="h-2.5 w-2.5" /></Button>
                    <Button size="xs" variant="ghost"><Share2 className="h-2.5 w-2.5" /></Button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}
