"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  AlertTriangle,
  Banknote,
  Calculator,
  Coins,
  Download,
  Gauge,
  Percent,
  PiggyBank,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  Badge,
  Button,
  Field,
  Panel,
  PanelHeader,
  Progress,
  Select,
  Slider,
  Th,
  Td,
  TableShell,
  Toggle,
} from "@/components/ui";
import { Grid, PageHeader, DemoNotice } from "@/components/Page";
import { Donut, StackedArea, Lines, chartLegend } from "@/components/charts";
import {
  costCategories,
  estimatedVsActual,
  money,
  monthlyTrend,
  projectProfitability,
  tierCostTable,
  budgetUtilisation,
} from "@/data/mock";
import { cn } from "@/utils/cn";

/* ─────────── Interactive estimator ─────────── */

const tiers = ["Economy", "Professional", "Premium", "Cinematic"] as const;
const tierFactor: Record<string, { video: number; image: number; retry: number }> = {
  Economy: { video: 0.24, image: 0.55, retry: 0.6 },
  Professional: { video: 1, image: 1, retry: 1 },
  Premium: { video: 3.2, image: 1.8, retry: 2.1 },
  Cinematic: { video: 8.4, image: 2.6, retry: 3.6 },
};
const editFactor: Record<string, number> = { Simple: 0.5, Standard: 1, Advanced: 1.9 };

function Estimator({ onCalc }: { onCalc: (v: number) => void }) {
  const [duration, setDuration] = React.useState(30);
  const [tier, setTier] = React.useState<(typeof tiers)[number]>("Professional");
  const [scenes, setScenes] = React.useState(6);
  const [retries, setRetries] = React.useState(1);
  const [voice, setVoice] = React.useState(true);
  const [music, setMusic] = React.useState(true);
  const [subs, setSubs] = React.useState(true);
  const [editing, setEditing] = React.useState("Standard");
  const [language, setLanguage] = React.useState("English (US)");
  const [platform, setPlatform] = React.useState("Instagram 9:16");

  const lines = React.useMemo(() => {
    const tf = tierFactor[tier];
    const clipSec = 5;
    const clips = Math.ceil(duration / clipSec);
    const perClip = { Economy: 0.09, Professional: 0.28, Premium: 0.42, Cinematic: 0.75 }[tier];
    return [
      { key: "strategy", label: "Strategy & analysis", provider: "Anthropic", value: 0.42 + scenes * 0.02, note: "1 brief expansion" },
      { key: "script", label: "Script generation", provider: "OpenAI", value: 0.68 + scenes * 0.03, note: "5 variants" },
      { key: "scriptrev", label: "Script revisions", provider: "OpenAI", value: (0.24 + scenes * 0.01) * retries, note: `${retries} round(s)` },
      { key: "storyboard", label: "Storyboard generation", provider: "Google Gemini", value: 0.55 + scenes * 0.04, note: `${scenes} frames` },
      { key: "image", label: "Image generation", provider: "FLUX", value: scenes * 2 * 0.06 * tf.image, note: `${scenes * 2} frames` },
      { key: "video", label: "Video generation", provider: tier === "Cinematic" ? "Google Veo" : "Kling", value: clips * perClip * tf.video, note: `${clips} clips × ${clipSec}s` },
      { key: "voice", label: "Voiceover", provider: "ElevenLabs", value: voice ? duration * 0.014 * (language.startsWith("English") ? 1 : 1.18) : 0, note: voice ? `${language}` : "disabled" },
      { key: "music", label: "Music", provider: "ElevenLabs", value: music ? 0.9 : 0, note: music ? "licensed bed" : "disabled" },
      { key: "editing", label: "Editing", provider: "Remotion", value: 1.4 * (editFactor[editing] ?? 1) * (duration / 30), note: editing },
      { key: "subs", label: "Subtitles", provider: "Deepgram", value: subs ? duration * 0.0059 : 0, note: subs ? "word-aligned" : "disabled" },
      { key: "qc", label: "Quality evaluation", provider: "OpenRouter", value: 0.36 + scenes * 0.012, note: "6 checks" },
      { key: "retry", label: "Regeneration & retries", provider: "Mixed", value: (clips * perClip * tf.video) * 0.34 * retries + scenes * 2 * 0.06 * tf.image * 0.2 * retries, note: `${retries} attempt(s)` },
    ];
  }, [duration, tier, scenes, retries, voice, music, subs, editing, language]);

  const total = lines.reduce((a, l) => a + l.value, 0);
  const perScene = total / scenes;
  const perSecond = total / duration;

  React.useEffect(() => onCalc(total), [total, onCalc]);

  const tone = tier === "Economy" ? "emerald" : tier === "Professional" ? "blue" : tier === "Premium" ? "violet" : "amber";

  return (
    <Panel className="2xl:col-span-2" padded={false}>
      <div className="flex flex-wrap items-start justify-between gap-4 p-4 pb-3">
        <PanelHeader
          icon={<Calculator className="h-4 w-4" />}
          title="Interactive production cost estimator"
          subtitle="Every parameter feeds the same cost model used by the Production Studio wizard"
        />
        <div className="flex items-center gap-2">
          <Badge tone={tone as never}>{tier} tier</Badge>
          <Button size="sm" variant="outline" icon={<Download className="h-3 w-3" />}>Export quote</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 px-4 pb-4 lg:grid-cols-5">
        {/* controls */}
        <div className="space-y-3 lg:col-span-3">
          <Field label="Video duration" hint={`${duration}s`}>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 60, 90].map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={cn(
                    "rounded-lg border py-2 text-center transition",
                    duration === d ? "border-accent-500/55 bg-accent-500/10" : "border-white/[0.08] bg-black/20 hover:border-white/20",
                  )}
                >
                  <span className="block text-[14px] font-bold text-white tnum">{d}s</span>
                  <span className="block text-[9px] text-white/35">{Math.ceil(d / 5)} clips</span>
                </button>
              ))}
            </div>
          </Field>

          <Field label="Quality tier" hint="drives video model routing">
            <div className="grid grid-cols-4 gap-2">
              {tiers.map((t) => (
                <button
                  key={t}
                  onClick={() => setTier(t)}
                  className={cn(
                    "rounded-lg border p-2 text-center transition",
                    tier === t ? "border-accent-500/55 bg-accent-500/10" : "border-white/[0.08] bg-black/20 hover:border-white/20",
                  )}
                >
                  <span className="block text-[11.5px] font-semibold text-white/85">{t}</span>
                  <span className="mt-0.5 block font-mono text-[9px] text-white/35">
                    ×{tierFactor[t].video.toFixed(2)}
                  </span>
                </button>
              ))}
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Number of scenes" hint={`${scenes}`}>
              <div className="pt-2"><Slider value={scenes} onChange={setScenes} min={2} max={16} /></div>
            </Field>
            <Field label="Regeneration attempts" hint={`${retries}×`}>
              <div className="pt-2"><Slider value={retries} onChange={setRetries} min={0} max={5} /></div>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Editing complexity">
              <Select
                value={editing}
                onChange={setEditing}
                options={[
                  { value: "Simple", label: "Simple — cuts + end card" },
                  { value: "Standard", label: "Standard — transitions + subs" },
                  { value: "Advanced", label: "Advanced — motion graphics" },
                ]}
              />
            </Field>
            <Field label="Language">
              <Select
                value={language}
                onChange={setLanguage}
                options={["English (US)", "English (UK)", "Spanish (MX)", "German", "Japanese", "French"].map((l) => ({ value: l, label: l }))}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-lg border border-white/[0.07] bg-black/25 p-3 sm:grid-cols-3">
            <Toggle on={voice} onChange={setVoice} label="Voiceover" />
            <Toggle on={music} onChange={setMusic} label="Licensed music" />
            <Toggle on={subs} onChange={setSubs} label="Burned-in subtitles" />
          </div>

          <Field label="Target platform">
            <Select
              value={platform}
              onChange={setPlatform}
              options={["Instagram 9:16", "TikTok 9:16", "YouTube 16:9", "Website 1:1"].map((p) => ({ value: p, label: p }))}
            />
          </Field>
        </div>

        {/* output */}
        <div className="space-y-3 lg:col-span-2">
          <div className="rounded-xl border border-accent-500/25 bg-gradient-to-b from-accent-500/[0.10] to-transparent p-4">
            <p className="label-xs">Estimated total cost</p>
            <p className="mt-1.5 text-[34px] font-bold leading-none tracking-tight text-white tnum">{money(total, 2)}</p>
            <p className="mt-2 text-[11px] text-white/45">
              Range {money(total * 0.68, 0)} – {money(total * 1.52, 0)} across retry variance
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.09] pt-3 text-center">
              {[
                { l: "Per scene", v: money(perScene, 2) },
                { l: "Per second", v: money(perSecond, 3) },
                { l: "Clips", v: `${Math.ceil(duration / 5)}` },
              ].map((x) => (
                <div key={x.l}>
                  <p className="text-[13px] font-bold text-white tnum">{x.v}</p>
                  <p className="mt-0.5 text-[9.5px] text-white/40">{x.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2.5">Cost composition</p>
            <div className="space-y-2">
              {lines.map((l) => (
                <div key={l.key} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 flex-1 truncate text-[11px] text-white/55">{l.label}</span>
                    <span className="font-mono text-[10.5px] font-semibold text-white/80 tnum">{money(l.value, 2)}</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400 transition-[width] duration-300"
                      style={{ width: `${(l.value / total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-1.5">Recommended model route</p>
            <div className="space-y-1.5">
              {[
                { l: "Video", v: tier === "Economy" ? "Seedance 1.0 Lite" : tier === "Professional" ? "Kling 2.1 Pro" : tier === "Premium" ? "Kling 2.1 Master" : "Veo 3.1" },
                { l: "Image", v: tier === "Economy" ? "FLUX 1.1 Pro" : "FLUX 1.1 Pro Ultra" },
                { l: "Voice", v: voice ? (tier === "Premium" ? "Multilingual v2" : "Turbo v3") : "—" },
                { l: "Edit", v: editing === "Advanced" ? "Remotion 4.0 Lambda" : "FFmpeg 7.1" },
              ].map((r) => (
                <div key={r.l} className="flex items-center justify-between">
                  <span className="text-[11px] text-white/45">{r.l}</span>
                  <span className="font-mono text-[10.5px] text-white/70">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* detail table */}
      <TableShell className="mx-4 mb-4">
        <thead>
          <tr>
            <Th>Cost category</Th>
            <Th>Provider</Th>
            <Th>Detail</Th>
            <Th align="right">Amount</Th>
            <Th align="right">Share</Th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l) => (
            <tr key={l.key} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
              <Td className="font-medium text-white/80">{l.label}</Td>
              <Td className="text-white/55">{l.provider}</Td>
              <Td className="font-mono text-[10.5px] text-white/40">{l.note}</Td>
              <Td className="text-right font-mono text-[11px] font-semibold text-white/85 tnum">{money(l.value, 2)}</Td>
              <Td className="text-right text-white/55 tnum">{((l.value / total) * 100).toFixed(1)}%</Td>
            </tr>
          ))}
          <tr className="bg-white/[0.04]">
            <Td className="font-bold text-white">Total</Td>
            <Td /><Td />
            <Td className="text-right font-bold text-white tnum">{money(total, 2)}</Td>
            <Td className="text-right font-bold text-white tnum">100%</Td>
          </tr>
        </tbody>
      </TableShell>
    </Panel>
  );
}

/* ─────────── Page ─────────── */

export default function CostIntelligence() {
  const t = useTranslations("pages.cost");
  const [calc, setCalc] = React.useState(38.42);

  const donutData = [
    { name: "Video generation", value: 26616, color: "#5a93ff" },
    { name: "Image generation", value: 11160, color: "#a78bfa" },
    { name: "Speech & audio", value: 6475, color: "#2dd4bf" },
    { name: "Language models", value: 8138, color: "#fbbf24" },
    { name: "Editing & render", value: 456, color: "#fb7185" },
  ];

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue">Feb budget $56,000</Badge>
            <Badge tone="amber" dot>74.8% consumed</Badge>
            <Badge tone="emerald">−11.3% cost / approved video</Badge>
            <Badge tone="rose">3 budgets over 80%</Badge>
          </>
        }
        actions={
          <>
            <Button variant="outline" icon={<Download className="h-3.5 w-3.5" />}>Export ledger</Button>
            <Button variant="primary" icon={<PiggyBank className="h-3.5 w-3.5" />}>Set budget</Button>
          </>
        }
      />

      <DemoNotice>
        The tier table below contains illustrative budget ranges, not verified provider tariffs. All cost figures in this module are demonstration data.
      </DemoNotice>

      {/* KPI strip */}
      <Grid cols={6} className="mb-3">
        {[
          { l: "Total API spend", v: money(41860, 0), d: -6.2, i: Wallet },
          { l: "Cost / approved video", v: "$14.72", d: -11.3, i: Target },
          { l: "Cost / scene", v: "$4.86", d: -8.4, i: Gauge },
          { l: "Cost / second", v: "$0.49", d: -9.1, i: Percent },
          { l: "Est. vs actual variance", v: "+3.8%", d: 3.8, i: AlertTriangle },
          { l: "Gross margin", v: "74.6%", d: 2.9, i: Banknote },
        ].map((k) => (
          <Panel key={k.l} className="overflow-hidden">
            <div className="flex items-center justify-between">
              <p className="label-xs">{k.l}</p>
              <k.i className="h-3.5 w-3.5 text-white/25" />
            </div>
            <p className="mt-2.5 text-[21px] font-bold leading-none tracking-tight text-white tnum">{k.v}</p>
            <div className="mt-2 flex items-center gap-1">
              {k.d > 0 ? <TrendingUp className="h-3 w-3 text-rose-400" /> : <TrendingDown className="h-3 w-3 text-emerald-400" />}
              <span className={cn("text-[10.5px] font-semibold tnum", k.d > 0 ? "text-rose-400" : "text-emerald-400")}>
                {k.d > 0 ? "+" : ""}{k.d}%
              </span>
              <span className="text-[10px] text-white/30">vs prior 30d</span>
            </div>
          </Panel>
        ))}
      </Grid>

      {/* estimator + tier table */}
      <div className="mb-3 grid grid-cols-1 gap-3 2xl:grid-cols-5">
        <Estimator onCalc={setCalc} />

        <div className="space-y-3 2xl:col-span-3">
          <Panel padded={false}>
            <div className="p-4 pb-3">
              <PanelHeader
                icon={<Coins className="h-4 w-4" />}
                title="Production cost reference table"
                subtitle="Illustrative budget estimates by tier and duration — not verified API prices"
                right={<Badge tone="amber">Illustrative</Badge>}
              />
            </div>
            <TableShell className="mx-0 rounded-t-none border-0 border-t border-b-0">
              <thead>
                <tr>
                  <Th>Production tier</Th>
                  <Th>30 seconds</Th>
                  <Th>60 seconds</Th>
                  <Th>Typical configuration</Th>
                </tr>
              </thead>
              <tbody>
                {tierCostTable.map((t, i) => (
                  <tr key={t.tier} className={cn("border-b border-white/[0.045]", calc > [3, 12, 60, 150][i] && calc <= [12, 60, 150, 400][i] && "bg-accent-500/[0.07]")}>
                    <Td>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: t.color }} />
                        <span className="font-semibold text-white/85">{t.tier}</span>
                      </div>
                    </Td>
                    <Td className="font-mono text-[12px] font-semibold text-white/85 tnum">{t.s30}</Td>
                    <Td className="font-mono text-[12px] font-semibold text-white/85 tnum">{t.s60}</Td>
                    <Td className="text-[11px] text-white/45">{t.desc}</Td>
                  </tr>
                ))}
              </tbody>
            </TableShell>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-black/25 px-4 py-3">
              <p className="text-[11px] text-white/45">
                Current estimator output <span className="font-semibold text-white/80 tnum">{money(calc, 2)}</span> falls into the{" "}
                <span className="font-semibold text-accent-300">
                  {calc < 12 ? "Professional" : calc < 60 ? "Premium" : "Cinematic"}
                </span>{" "}
                band for a 30-second production.
              </p>
              <Button size="sm" variant="subtle">Open as production plan</Button>
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              icon={<Wallet className="h-4 w-4" />}
              title="Monthly budget utilisation"
              subtitle="Per capability layer caps and consumption"
            />
            <div className="mt-3.5 space-y-3">
              {budgetUtilisation.map((b) => {
                const pct = (b.used / b.cap) * 100;
                return (
                  <div key={b.label}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11.5px] text-white/60">{b.label}</span>
                      <span className="text-[11.5px] font-semibold text-white/80 tnum">
                        {money(b.used, 0)} <span className="text-white/30">/ {money(b.cap, 0)}</span>
                      </span>
                    </div>
                    <Progress value={pct} tone={pct > 85 ? "rose" : pct > 70 ? "amber" : "blue"} className="mt-1.5" height="h-1.5" />
                    <div className="mt-1 flex justify-between text-[9.5px] text-white/30 tnum">
                      <span>{pct.toFixed(1)}% consumed</span>
                      <span>{money(b.cap - b.used, 0)} remaining</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>

      {/* detailed cost categories */}
      <div className="mb-3 grid grid-cols-1 gap-3 xl:grid-cols-3">
        <Panel className="xl:col-span-2" padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader
              icon={<Calculator className="h-4 w-4" />}
              title="Baseline cost breakdown"
              subtitle="Reference 30-second Professional production — six scenes, one retry budget"
            />
          </div>
          <TableShell className="rounded-t-none border-0 border-t border-b-0">
            <thead>
              <tr>
                <Th>Category</Th>
                <Th>Provider</Th>
                <Th align="right">Estimate</Th>
                <Th align="right">Actual (30d avg)</Th>
                <Th align="right">Variance</Th>
                <Th align="right">Share</Th>
              </tr>
            </thead>
            <tbody>
              {costCategories.map((c, i) => {
                const actual = c.est * [1.02, 0.96, 1.18, 1.04, 0.94, 1.03, 1.09, 1.0, 0.98, 1.02, 1.11, 1.24][i];
                const v = ((actual - c.est) / c.est) * 100;
                const total = costCategories.reduce((a, x) => a + x.est, 0);
                return (
                  <tr key={c.key} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                    <Td className="font-medium text-white/80">{c.label}</Td>
                    <Td className="text-white/55">{c.provider}</Td>
                    <Td className="text-right font-mono text-[11px] text-white/70 tnum">{money(c.est, 2)}</Td>
                    <Td className="text-right font-mono text-[11px] text-white/85 tnum">{money(actual, 2)}</Td>
                    <Td className={cn("text-right tnum", v > 5 ? "text-rose-400" : v < 0 ? "text-emerald-400" : "text-white/50")}>
                      {v > 0 ? "+" : ""}{v.toFixed(1)}%
                    </Td>
                    <Td className="text-right text-white/50 tnum">{((c.est / total) * 100).toFixed(1)}%</Td>
                  </tr>
                );
              })}
              <tr className="bg-white/[0.04]">
                <Td className="font-bold text-white">Total per production</Td>
                <Td /><Td className="text-right font-bold text-white tnum">{money(costCategories.reduce((a, x) => a + x.est, 0), 2)}</Td>
                <Td className="text-right font-bold text-white tnum">{money(costCategories.reduce((a, x) => a + x.est * [1.02, 0.96, 1.18, 1.04, 0.94, 1.03, 1.09, 1.0, 0.98, 1.02, 1.11, 1.24][costCategories.indexOf(x)], 0), 2)}</Td>
                <Td className="text-right font-bold text-rose-400 tnum">+8.2%</Td>
                <Td className="text-right font-bold text-white tnum">100%</Td>
              </tr>
            </tbody>
          </TableShell>
        </Panel>

        <Panel>
          <PanelHeader icon={<Coins className="h-4 w-4" />} title="Spend by capability layer" subtitle="30-day attributed" />
          <Donut data={donutData} height={200} inner={54} outer={80} centerValue="$52.8k" centerLabel="30 days" />
          <div className="mt-1 space-y-1.5">
            {donutData.map((d) => (
              <div key={d.name} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: d.color }} />
                <span className="flex-1 text-[11.5px] text-white/55">{d.name}</span>
                <span className="text-[11.5px] font-semibold text-white/80 tnum">{money(d.value, 0)}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* estimated vs actual + trend */}
      <div className="mb-3 grid grid-cols-1 gap-3 xl:grid-cols-3">
        <Panel className="xl:col-span-2" padded={false}>
          <div className="flex flex-wrap items-start justify-between gap-3 p-4 pb-2">
            <PanelHeader
              icon={<Target className="h-4 w-4" />}
              title="Estimated vs. actual weekly spend"
              subtitle="Variance driven by regeneration loops and provider latency retries"
            />
            {chartLegend([
              { name: "Estimated", color: "#5a93ff" },
              { name: "Actual", color: "#fbbf24" },
            ])}
          </div>
          <div className="px-2 pb-3">
            <GroupedBarsX data={estimatedVsActual} />
          </div>
        </Panel>

        <Panel>
          <PanelHeader icon={<TrendingDown className="h-4 w-4" />} title="Unit cost trajectory" subtitle="Cost per approved video, 6 months" />
          <Lines data={monthlyTrend} keys={["costPer"]} colors={["#fbbf24"]} height={230} formatter={(v) => `$${v}`} />
          <div className="mt-2 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2">
            <p className="text-[11px] leading-relaxed text-emerald-300/80">
              Unit cost fell 19.7% across six months while output volume rose 110%. Driver: model routing to Seedance for B-roll scenes and prompt caching on LLM tiers.
            </p>
          </div>
        </Panel>
      </div>

      {/* profitability */}
      <Panel padded={false}>
        <div className="flex flex-wrap items-start justify-between gap-3 p-4 pb-3">
          <PanelHeader
            icon={<Banknote className="h-4 w-4" />}
            title="Project profitability"
            subtitle="Revenue attribution, production cost and gross margin per client engagement"
          />
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline">Filter</Button>
            <Button size="sm" variant="outline">Export</Button>
          </div>
        </div>
        <TableShell className="rounded-t-none border-0 border-t border-b-0">
          <thead>
            <tr>
              <Th sortable>Project</Th>
              <Th>Client</Th>
              <Th>Tier</Th>
              <Th align="right">Videos</Th>
              <Th align="right">Revenue</Th>
              <Th align="right">Production cost</Th>
              <Th align="right">Cost / video</Th>
              <Th align="right">Gross margin</Th>
              <Th>Margin</Th>
            </tr>
          </thead>
          <tbody>
            {projectProfitability.map((p) => (
              <tr key={p.project} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                <Td className="font-semibold text-white/85">{p.project}</Td>
                <Td className="text-white/55">{p.client}</Td>
                <Td><Badge tone={p.tier === "Cinematic" ? "amber" : p.tier === "Premium" ? "violet" : p.tier === "Professional" ? "blue" : "emerald"}>{p.tier}</Badge></Td>
                <Td className="text-right text-white/70 tnum">{p.videos}</Td>
                <Td className="text-right font-semibold text-white/85 tnum">{money(p.revenue, 0)}</Td>
                <Td className="text-right font-mono text-[11px] text-white/70 tnum">{money(p.cost, 0)}</Td>
                <Td className="text-right font-mono text-[11px] text-white/70 tnum">{money(p.cost / p.videos, 2)}</Td>
                <Td className="text-right font-bold text-emerald-400 tnum">{p.margin}%</Td>
                <Td>
                  <div className="w-20"><Progress value={p.margin} tone={p.margin > 75 ? "emerald" : p.margin > 68 ? "blue" : "amber"} height="h-1" /></div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}

function GroupedBarsX({ data }: { data: { label: string; est: number; act: number }[] }) {
  return (
    <StackedArea
      data={data.map((d) => ({ label: d.label, Estimated: d.est, Actual: d.act }))}
      keys={["Estimated", "Actual"]}
      colors={["#5a93ff", "#fbbf24"]}
      height={248}
      stacked={false}
      money
    />
  );
}
