"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Clock,
  Film,
  Gauge,
  Layers,
  Maximize2,
  Music4,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  Type,
  Volume2,
  Wand2,
  Zap,
} from "lucide-react";
import {
  Badge,
  Button,
  Field,
  Modal,
  Panel,
  PanelHeader,
  Progress,
  Segmented,
  Select,
  StatusPill,
  TextArea,
  TextInput,
  Toggle,
} from "@/components/ui";
import { PageHeader } from "@/components/Page";
import {
  money,
  pipelineStages,
  productionLogs,
  revisions,
  scenes,
  scriptLines,
} from "@/data/mock";
import { cn } from "@/utils/cn";

/* ─────────────────── Wizard ─────────────────── */

const platforms = [
  { id: "instagram", label: "Instagram", ratio: "9:16", res: "1080×1920" },
  { id: "youtube", label: "YouTube", ratio: "16:9", res: "1920×1080" },
  { id: "tiktok", label: "TikTok", ratio: "9:16", res: "1080×1920" },
  { id: "website", label: "Website", ratio: "1:1", res: "1440×1440" },
];

const durations = ["15", "30", "60", "90"];
const tiers = ["Economy", "Professional", "Premium", "Cinematic"] as const;
const languages = ["English (US)", "English (UK)", "Spanish (MX)", "German", "Japanese", "French"];

const tierMultiplier: Record<string, number> = {
  Economy: 1,
  Professional: 3.4,
  Premium: 11.2,
  Cinematic: 28.6,
};

const workflows = [
  { id: "std", name: "Standard Ad Pipeline", agents: 8, desc: "Full pipeline with human gate before export", cost: 1 },
  { id: "fast", name: "Fast Draft Pipeline", agents: 5, desc: "Skips storyboard approval, single retry budget", cost: 0.62 },
  { id: "cine", name: "Cinematic Brand Film", agents: 8, desc: "Adds look-dev pass and unlimited QC loop", cost: 2.85 },
  { id: "ugc", name: "UGC Batch Factory", agents: 4, desc: "Parallel 20-variant generation, no QC gate", cost: 0.31 },
];

function Wizard({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = React.useState(0);
  const [project, setProject] = React.useState("Aurora Sneaker Launch");
  const [brief, setBrief] = React.useState(
    "Launch hero film for the Aurora running shoe. Position it as engineered proof-of-performance for urban runners aged 22–34. Cool, editorial grade. Hard rim light. No cheesy slow motion. End on a 3-second kinetic CTA.",
  );
  const [platform, setPlatform] = React.useState("instagram");
  const [duration, setDuration] = React.useState("30");
  const [tier, setTier] = React.useState<(typeof tiers)[number]>("Professional");
  const [language, setLanguage] = React.useState(languages[0]);
  const [flow, setFlow] = React.useState("std");
  const [scenesN, setScenesN] = React.useState(6);
  const [retries, setRetries] = React.useState(1);
  const [voice, setVoice] = React.useState(true);
  const [music, setMusic] = React.useState(true);
  const [subs, setSubs] = React.useState(true);
  void setSubs;
  const [complexity, setComplexity] = React.useState("Standard");

  const est =
    (0.42 + 0.68 + 0.24 + 0.55) * (1 + scenesN / 12) +
    4.32 * (scenesN / 6) +
    22.4 * (Number(duration) / 30) * (tierMultiplier[tier] / 3.4) * (1 + retries * 0.22) +
    (voice ? 2.6 : 0) +
    (music ? 0.9 : 0) +
    1.4 * (complexity === "Standard" ? 1 : complexity === "Advanced" ? 1.8 : 0.5) +
    (subs ? 0.18 : 0) +
    0.36 +
    0.85 * retries * (tierMultiplier[tier] / 3.4);

  const steps = ["Project", "Brief", "Format", "Quality", "Workflow", "Estimate"];
  const plat = platforms.find((p) => p.id === platform)!;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New production"
      subtitle="Nine-step creation flow — parameters drive the cost engine and agent routing"
      icon={<Sparkles className="h-4 w-4" />}
      width="max-w-4xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          {step > 0 && (
            <Button variant="outline" icon={<ChevronLeft className="h-3.5 w-3.5" />} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
          {step < steps.length - 1 ? (
            <Button variant="primary" icon={<ChevronRight className="h-3.5 w-3.5" />} onClick={() => setStep((s) => s + 1)}>
              Continue
            </Button>
          ) : (
            <Button variant="primary" icon={<Zap className="h-3.5 w-3.5" />} onClick={onClose}>
              Generate production plan
            </Button>
          )}
        </>
      }
    >
      {/* stepper */}
      <div className="mb-5 flex items-center gap-1">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <button
              onClick={() => setStep(i)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2 py-1 text-[10.5px] font-semibold transition",
                i === step ? "bg-accent-500/15 text-accent-300" : i < step ? "text-emerald-400" : "text-white/30 hover:text-white/60",
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border text-[8.5px] tnum",
                  i === step ? "border-accent-400/60 bg-accent-500/25" : i < step ? "border-emerald-400/50 bg-emerald-500/20" : "border-white/15",
                )}
              >
                {i < step ? <Check className="h-2.5 w-2.5" /> : i + 1}
              </span>
              {s}
            </button>
            {i < steps.length - 1 && <span className={cn("h-px flex-1", i < step ? "bg-emerald-500/40" : "bg-white/[0.09]")} />}
          </React.Fragment>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-3">
          <Field label="Select project" hint="4 active projects">
            <Select
              value={project}
              onChange={setProject}
              options={[
                { value: "Aurora Sneaker Launch", label: "PRJ-4821 · Aurora Sneaker Launch" },
                { value: "Holiday Bundle Blitz", label: "PRJ-4802 · Holiday Bundle Blitz" },
                { value: "Fintech Explainer Series", label: "PRJ-4799 · Fintech Explainer Series" },
                { value: "Q1 Wellness Series", label: "PRJ-4781 · Q1 Wellness Series" },
              ]}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Client workspace">
              <TextInput defaultValue="Northwind Retail Group" />
            </Field>
            <Field label="Cost centre">
              <TextInput defaultValue="CC-4402 · Q1 Brand" />
            </Field>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Project budget guardrails</p>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { l: "Remaining budget", v: "$6,180" },
                { l: "Avg. cost / video", v: "$14.72" },
                { l: "Approved this month", v: "128" },
              ].map((x) => (
                <div key={x.l}>
                  <p className="text-[15px] font-bold text-white tnum">{x.v}</p>
                  <p className="mt-0.5 text-[10px] text-white/35">{x.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-3">
          <Field label="Creative brief" hint={`${brief.length} chars · Strategy Agent will expand this`}>
            <TextArea rows={7} value={brief} onChange={(e) => setBrief(e.target.value)} />
          </Field>
          <div className="flex flex-wrap gap-1.5">
            {["Urban runner 22–34", "Proof of performance", "Cool editorial grade", "No slow motion", "3s CTA", "Brand navy lock"].map((t) => (
              <Badge key={t} tone="slate">{t}</Badge>
            ))}
          </div>
          <div className="rounded-lg border border-accent-500/20 bg-accent-500/[0.06] px-3 py-2">
            <p className="text-[11px] text-accent-200/80">
              Estimated Strategy Agent pre-flight: <span className="font-semibold">$0.42</span> · audience analysis, competitive scan, brief expansion into 6 scene beats.
            </p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <Field label="Target platform">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlatform(p.id)}
                  className={cn(
                    "rounded-lg border p-2.5 text-left transition",
                    platform === p.id ? "border-accent-500/55 bg-accent-500/10" : "border-white/[0.08] bg-black/20 hover:border-white/20",
                  )}
                >
                  <p className="text-[12px] font-semibold text-white/85">{p.label}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-white/40">{p.ratio} · {p.res}</p>
                </button>
              ))}
            </div>
          </Field>
          <Field label="Video duration">
            <div className="grid grid-cols-4 gap-2">
              {durations.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={cn(
                    "rounded-lg border py-2 text-center transition",
                    duration === d ? "border-accent-500/55 bg-accent-500/10" : "border-white/[0.08] bg-black/20 hover:border-white/20",
                  )}
                >
                  <p className="text-[14px] font-bold text-white tnum">{d}s</p>
                  <p className="text-[9.5px] text-white/35">{Math.round(Number(d) / 5)} clips</p>
                </button>
              ))}
            </div>
          </Field>
          <Field label="Language">
            <Select value={language} onChange={setLanguage} options={languages.map((l) => ({ value: l, label: l }))} />
          </Field>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <Field label="Quality tier" hint="drives model selection and cost">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {tiers.map((t) => (
                <button
                  key={t}
                  onClick={() => setTier(t)}
                  className={cn(
                    "rounded-lg border p-2.5 text-left transition",
                    tier === t ? "border-accent-500/55 bg-accent-500/10" : "border-white/[0.08] bg-black/20 hover:border-white/20",
                  )}
                >
                  <p className="text-[12.5px] font-semibold text-white/85">{t}</p>
                  <p className="mt-1 text-[10px] leading-snug text-white/40">
                    {t === "Economy" && "Seedance Lite · FLUX Pro"}
                    {t === "Professional" && "Kling 2.1 Pro · FLUX Ultra"}
                    {t === "Premium" && "Kling 2.1 Master · Veo 3.1"}
                    {t === "Cinematic" && "Veo 3.1 · unlimited retries"}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] text-accent-300 tnum">
                    {tier === t ? money(est, 0) : money((0.42 + 0.68 + 0.24 + 0.55) * (1 + scenesN / 12) + 4.32 * (scenesN / 6) + 22.4 * (Number(duration) / 30) * (tierMultiplier[t] / 3.4) + 2.6 + 0.9 + 1.4 + 0.18 + 0.36, 0)}
                  </p>
                </button>
              ))}
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Field label="Scenes" hint={`${scenesN}`}>
              <div className="pt-2"><SliderX value={scenesN} onChange={setScenesN} min={2} max={14} /></div>
            </Field>
            <Field label="Retry budget" hint={`${retries}×`}>
              <div className="pt-2"><SliderX value={retries} onChange={setRetries} min={0} max={4} /></div>
            </Field>
            <Field label="Voiceover">
              <div className="pt-2.5"><Toggle on={voice} onChange={setVoice} label={voice ? "Enabled" : "Silent"} /></div>
            </Field>
            <Field label="Music bed">
              <div className="pt-2.5"><Toggle on={music} onChange={setMusic} label={music ? "Licensed" : "None"} /></div>
            </Field>
          </div>
          <Field label="Editing complexity">
            <Select
              value={complexity}
              onChange={setComplexity}
              options={[
                { value: "Simple", label: "Simple — cuts + end card" },
                { value: "Standard", label: "Standard — transitions + subtitles" },
                { value: "Advanced", label: "Advanced — motion graphics + callouts" },
              ]}
            />
          </Field>
        </div>
      )}

      {step === 4 && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {workflows.map((w) => (
            <button
              key={w.id}
              onClick={() => setFlow(w.id)}
              className={cn(
                "rounded-xl border p-3 text-left transition",
                flow === w.id ? "border-accent-500/55 bg-accent-500/[0.09]" : "border-white/[0.08] bg-black/20 hover:border-white/20",
              )}
            >
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold text-white/85">{w.name}</p>
                <Badge tone={flow === w.id ? "blue" : "slate"}>{w.agents} agents</Badge>
              </div>
              <p className="mt-1 text-[10.5px] leading-snug text-white/40">{w.desc}</p>
              <p className="mt-2 font-mono text-[10px] text-white/35">cost factor ×{w.cost}</p>
            </button>
          ))}
        </div>
      )}

      {step === 5 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-white/[0.09] bg-black/30 p-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="label-xs">Estimated production cost</p>
                <p className="mt-1.5 text-[30px] font-bold leading-none tracking-tight text-white tnum">
                  {money(est, 2)}
                </p>
                <p className="mt-1.5 text-[10.5px] text-white/40">
                  Range {money(est * 0.72, 0)} – {money(est * 1.45, 0)} based on retry variance
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-right sm:grid-cols-4">
                {[
                  { l: "Duration", v: `${duration}s` },
                  { l: "Scenes", v: `${scenesN}` },
                  { l: "Platform", v: plat.label },
                  { l: "Tier", v: tier },
                ].map((x) => (
                  <div key={x.l}>
                    <p className="text-[13px] font-semibold text-white/85 tnum">{x.v}</p>
                    <p className="text-[9.5px] text-white/35">{x.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3">
              {[
                { l: "Strategy & analysis", v: 0.42 * (1 + scenesN / 12) },
                { l: "Script + revisions", v: 0.92 * (1 + scenesN / 12) },
                { l: "Storyboard", v: 0.55 * (1 + scenesN / 12) },
                { l: "Image generation", v: 4.32 * (scenesN / 6) },
                { l: "Video generation", v: 22.4 * (Number(duration) / 30) * (tierMultiplier[tier] / 3.4) * (1 + retries * 0.22) },
                { l: "Voiceover", v: voice ? 2.6 : 0 },
                { l: "Music", v: music ? 0.9 : 0 },
                { l: "Editing", v: 1.4 * (complexity === "Advanced" ? 1.8 : complexity === "Simple" ? 0.5 : 1) },
                { l: "Subtitles", v: subs ? 0.18 : 0 },
                { l: "Quality evaluation", v: 0.36 },
                { l: "Regeneration buffer", v: 0.85 * retries * (tierMultiplier[tier] / 3.4) },
              ].map((r) => (
                <div key={r.l} className="flex items-center gap-3">
                  <span className="w-40 shrink-0 text-[11px] text-white/55">{r.l}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400" style={{ width: `${(r.v / est) * 100}%` }} />
                  </div>
                  <span className="w-16 text-right font-mono text-[10.5px] text-white/60 tnum">{money(r.v, 2)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Planned agent chain</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {["Strategy", "Scriptwriter", "Creative Director", "Image Production", "Video Production", voice ? "Voice" : null, "Editing", "Quality Control"].filter(Boolean).map((a, i, arr) => (
                <React.Fragment key={a as string}>
                  <Badge tone="blue">{a}</Badge>
                  {i < arr.length - 1 && <span className="text-white/20">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

function SliderX({ value, onChange, min, max }: { value: number; onChange: (v: number) => void; min: number; max: number }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="relative flex h-4 items-center">
      <div className="absolute h-1.5 w-full rounded-full bg-white/[0.08]" />
      <div className="absolute h-1.5 rounded-full bg-gradient-to-r from-accent-600 to-accent-400" style={{ width: `${pct}%` }} />
      <div className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-accent-400 bg-ink-900" style={{ left: `${pct}%` }} />
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="relative z-10 h-4 w-full cursor-pointer opacity-0" />
    </div>
  );
}

/* ─────────────────── Pipeline ─────────────────── */

function Pipeline({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div className="flex items-stretch gap-1.5 overflow-x-auto scroll-slim pb-1">
      {pipelineStages.map((s, i) => {
        const on = selected === s.id;
        return (
          <React.Fragment key={s.id}>
            <button
              onClick={() => onSelect(s.id)}
              className={cn(
                "group relative min-w-[132px] flex-1 rounded-lg border p-2.5 text-left transition-all duration-200",
                on ? "border-accent-500/60 bg-accent-500/[0.09]" : "border-white/[0.07] bg-black/25 hover:border-white/[0.16]",
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11.5px] font-semibold text-white/85">{s.label}</span>
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-full text-[8px]",
                    s.status === "done" ? "bg-emerald-500/20 text-emerald-400" : s.status === "processing" ? "bg-accent-500/20 text-accent-300" : "bg-white/[0.07] text-white/25",
                  )}
                >
                  {s.status === "done" ? <Check className="h-2.5 w-2.5" /> : s.status === "processing" ? <RefreshCw className="h-2.5 w-2.5 animate-spin" /> : i + 1}
                </span>
              </div>
              <p className="mt-1 truncate font-mono text-[9px] text-white/32">{s.agent.replace(" Agent", "")}</p>
              {s.status === "processing" && <Progress value={s.pct} className="mt-1.5" height="h-1" tone="blue" />}
              {s.status === "done" && (
                <div className="mt-1.5 flex items-center justify-between text-[9px] text-white/35 tnum">
                  <span>{s.duration}</span>
                  <span>${s.cost.toFixed(2)}</span>
                </div>
              )}
              {s.status === "pending" && <p className="mt-1.5 text-[9px] text-white/22">Awaiting upstream</p>}
            </button>
            {i < pipelineStages.length - 1 && (
              <div className="flex items-center">
                <span
                  className={cn(
                    "block h-px w-3",
                    s.status === "done" ? "bg-emerald-500/45" : "bg-white/[0.12]",
                  )}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ─────────────────── Page ─────────────────── */

export default function Studio() {
  const t = useTranslations("pages.studio");
  const [wizard, setWizard] = React.useState(false);
  const [stage, setStage] = React.useState("video");
  const [tab, setTab] = React.useState<"timeline" | "script" | "storyboard" | "assets" | "logs">("timeline");
  const [scene, setScene] = React.useState(1);
  const [playing, setPlaying] = React.useState(false);
  const [script, setScript] = React.useState(scriptLines.map((l) => l.vo).join("\n"));

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue" dot>PRJ-4821 · Aurora Sneaker Launch</Badge>
            <Badge tone="violet">Professional tier</Badge>
            <Badge tone="slate">Instagram · 9:16 · 30s</Badge>
            <Badge tone="emerald">Scene 4 rendering · 62%</Badge>
          </>
        }
        actions={
          <>
            <Button variant="outline" icon={<RefreshCw className="h-3.5 w-3.5" />}>Re-run stage</Button>
            <Button variant="outline" icon={<Maximize2 className="h-3.5 w-3.5" />}>Full preview</Button>
            <Button variant="primary" icon={<Sparkles className="h-3.5 w-3.5" />} onClick={() => setWizard(true)}>
              New production
            </Button>
          </>
        }
      />

      <div className="space-y-3">
        {/* pipeline */}
        <Panel padded={false}>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4">
            <PanelHeader
              icon={<Layers className="h-4 w-4" />}
              title="Production pipeline"
              subtitle="Brief → Strategy → Script → Storyboard → Image → Video → Voiceover → Editing → Quality Control → Export"
            />
            <div className="flex items-center gap-2">
              <Badge tone="emerald">5 stages complete</Badge>
              <Badge tone="blue" dot>Stage 6 running</Badge>
            </div>
          </div>
          <div className="p-4 pt-3">
            <Pipeline selected={stage} onSelect={setStage} />
          </div>
        </Panel>

        {/* main split */}
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
          {/* preview */}
          <Panel className="xl:col-span-2" padded={false}>
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3">
              <PanelHeader icon={<Film className="h-4 w-4" />} title="Final preview" subtitle="Aurora Sneaker Launch · Hero cut v4 · 1080×1920" />
              <Badge tone="amber">Draft — not released</Badge>
            </div>
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 90% at 30% 20%, #1e3a8a 0%, #0b1020 55%, #050609 100%)",
                }}
              />
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur">
                  {playing ? (
                    <Pause className="h-6 w-6 text-white/80" />
                  ) : (
                    <Play className="h-6 w-6 text-white/80" />
                  )}
                </div>
                <p className="mt-3 text-[12.5px] font-semibold tracking-tight text-white/85">
                  {scenes.find((s) => s.id === scene)?.label}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-white/40">
                  {scenes.find((s) => s.id === scene)?.note}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0">
                <div className="flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8">
                  <button
                    onClick={() => setPlaying(!playing)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
                  >
                    {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                    <div className={cn("h-full rounded-full bg-accent-400", playing && "shimmer relative overflow-hidden")} style={{ width: `${scene / scenes.length * 100}%` }} />
                  </div>
                  <span className="font-mono text-[10.5px] text-white/55 tnum">0:{(scene * 5).toString().padStart(2, "0")} / 0:30</span>
                  <Volume2 className="h-3.5 w-3.5 text-white/40" />
                </div>
              </div>
            </div>
            {/* scene timeline */}
            <div className="border-t border-white/[0.06] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="label-xs">Scene timeline</p>
                <span className="text-[10px] text-white/35 tnum">6 scenes · 30s · ${scenes.reduce((a, s) => a + s.cost, 0).toFixed(2)}</span>
              </div>
              <div className="flex gap-1">
                {scenes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setScene(s.id)}
                    className={cn(
                      "group relative h-14 flex-1 overflow-hidden rounded-md border transition-all",
                      scene === s.id ? "border-accent-500/70" : "border-white/[0.08] hover:border-white/25",
                    )}
                    style={{ background: s.thumb }}
                  >
                    <span className="absolute inset-0 bg-black/35 transition group-hover:bg-black/15" />
                    <span className="absolute left-1.5 top-1.5 rounded bg-black/55 px-1 py-0.5 font-mono text-[8.5px] text-white/80 tnum">
                      S{s.id} · {s.duration}
                    </span>
                    {s.status !== "done" && (
                      <span className="absolute right-1.5 top-1.5 rounded bg-black/60 px-1 py-0.5 text-[8px] font-semibold text-amber-300">
                        {s.status}
                      </span>
                    )}
                    <span className="absolute bottom-1 left-1.5 right-1 truncate text-[8.5px] font-medium text-white/85">
                      {s.label.split("—")[1]?.trim()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Panel>

          {/* right rail */}
          <div className="space-y-3">
            <Panel>
              <PanelHeader icon={<Gauge className="h-4 w-4" />} title="Production telemetry" />
              <div className="mt-3 space-y-2.5">
                {[
                  { l: "Estimated cost", v: "$38.42", t: "blue" },
                  { l: "Actual spend", v: "$26.15", t: "teal" },
                  { l: "Elapsed", v: "23m 08s", t: "violet" },
                  { l: "Retries used", v: "1 / 1", t: "amber" },
                  { l: "Scenes complete", v: "3 / 6", t: "blue" },
                  { l: "QC score (partial)", v: "91.2", t: "emerald" },
                ].map((r) => (
                  <div key={r.l} className="flex items-center justify-between">
                    <span className="text-[11.5px] text-white/50">{r.l}</span>
                    <span className="text-[12.5px] font-semibold text-white/85 tnum">{r.v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 border-t border-white/[0.06] pt-3">
                <p className="label-xs mb-2">Stage progress</p>
                <Progress value={52} tone="blue" />
                <p className="mt-1.5 text-[10px] text-white/35">52% of pipeline complete · 2 stages queued</p>
              </div>
            </Panel>

            <Panel>
              <PanelHeader icon={<Clock className="h-4 w-4" />} title="Revision history" />
              <div className="mt-3 space-y-2.5">
                {revisions.map((r) => (
                  <div key={r.id} className="flex gap-2.5">
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full text-[8.5px] font-bold",
                          r.type === "reject" ? "bg-rose-500/18 text-rose-400" : r.type === "approve" ? "bg-emerald-500/18 text-emerald-400" : "bg-amber-500/18 text-amber-400",
                        )}
                      >
                        {r.id.slice(1)}
                      </span>
                      <span className="mt-1 w-px flex-1 bg-white/[0.09]" />
                    </div>
                    <div className="min-w-0 pb-1">
                      <p className="text-[11px] font-semibold text-white/80">{r.author}</p>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-white/45">{r.change}</p>
                      <p className="mt-0.5 font-mono text-[9px] text-white/28">{r.when}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>

        {/* tabs */}
        <Panel padded={false}>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-3">
            <Segmented
              value={tab}
              onChange={setTab}
              options={[
                { value: "timeline", label: "Scene detail", icon: <Film className="h-3 w-3" /> },
                { value: "script", label: "Script editor", icon: <Type className="h-3 w-3" /> },
                { value: "storyboard", label: "Storyboard", icon: <Layers className="h-3 w-3" /> },
                { value: "assets", label: "Video assets", icon: <Music4 className="h-3 w-3" /> },
                { value: "logs", label: "Production logs", icon: <CircleDot className="h-3 w-3" /> },
              ]}
            />
            <div className="flex items-center gap-2">
              <Badge tone="blue">Scene {scene} of 6</Badge>
              <Button size="sm" variant="outline">Export column</Button>
            </div>
          </div>

          <div className="p-4">
            {tab === "timeline" && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-3">
                  {scenes.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => setScene(s.id)}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition",
                        scene === s.id ? "border-accent-500/50 bg-accent-500/[0.06]" : "border-white/[0.07] bg-black/20 hover:border-white/[0.15]",
                      )}
                    >
                      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg" style={{ background: s.thumb }}>
                        <div className="flex h-full items-center justify-center">
                          {s.status === "done" ? <Play className="h-4 w-4 text-white/70" /> : s.status === "processing" ? <RefreshCw className="h-4 w-4 animate-spin text-accent-300" /> : <Clock className="h-4 w-4 text-white/40" />}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-semibold text-white/85">{s.label}</p>
                            <p className="mt-0.5 text-[11px] text-white/45">{s.note}</p>
                          </div>
                          <StatusPill status={s.status} />
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-white/40">
                          <span>{s.model}</span>
                          <span>{s.duration}</span>
                          <span>{s.cost ? `$${s.cost.toFixed(2)}` : "—"}</span>
                          <span>1080×1920</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                    <p className="label-xs mb-2">Selected scene · render params</p>
                    <div className="space-y-2">
                      {[
                        ["Model", scenes[scene - 1].model],
                        ["Duration", scenes[scene - 1].duration],
                        ["Resolution", "1080 × 1920"],
                        ["Motion preset", "Orbit dolly 15°"],
                        ["Grade", "Cool editorial / navy lock"],
                        ["Retry budget", "2"],
                      ].map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between">
                          <span className="text-[11px] text-white/45">{k}</span>
                          <span className="font-mono text-[10.5px] text-white/70">{v}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex gap-1.5">
                      <Button size="sm" variant="subtle" className="flex-1">Regenerate</Button>
                      <Button size="sm" variant="outline" className="flex-1">Re-route</Button>
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                    <p className="label-xs mb-2">Scene cost attribution</p>
                    <div className="space-y-1.5">
                      {scenes.map((s) => (
                        <div key={s.id} className="flex items-center gap-2">
                          <span className="w-6 font-mono text-[10px] text-white/35">S{s.id}</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                            <div className="h-full rounded-full bg-gradient-to-r from-accent-600 to-accent-400" style={{ width: `${(s.cost / 3.4) * 100}%` }} />
                          </div>
                          <span className="w-11 text-right font-mono text-[10px] text-white/55 tnum">{s.cost ? `$${s.cost.toFixed(2)}` : "—"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "script" && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <Field label="Script editor" hint="Scriptwriter Agent · GPT-5.1 · 5 variants generated">
                    <TextArea rows={12} value={script} onChange={(e) => setScript(e.target.value)} className="font-mono text-[11.5px]" />
                  </Field>
                  <div className="mt-2 flex items-center gap-1.5">
                    <Button size="sm" variant="primary" icon={<Wand2 className="h-3 w-3" />}>Request variant</Button>
                    <Button size="sm" variant="outline">Tighten hook</Button>
                    <Button size="sm" variant="outline">Check claims</Button>
                    <Badge tone="slate" className="ml-auto">Word count {script.split(/\s+/).length}</Badge>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                    <p className="label-xs mb-2">Scene table</p>
                    {scriptLines.map((l, i) => (
                      <div key={i} className="border-b border-white/[0.05] py-2 last:border-0">
                        <p className="font-mono text-[9.5px] text-accent-300">S{i + 1} · {l.visual}</p>
                        <p className="mt-1 text-[11.5px] leading-snug text-white/70">{l.vo}</p>
                        <p className="mt-1 font-mono text-[9px] text-white/30">SFX: {l.sfx}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                    <p className="label-xs mb-2">Script variants</p>
                    {[
                      { n: "V1 · Direct proof", s: 91.4, sel: true },
                      { n: "V2 · Provocative question", s: 88.2, sel: false },
                      { n: "V3 · Founder voice", s: 84.6, sel: false },
                      { n: "V4 · Social proof first", s: 86.1, sel: false },
                      { n: "V5 · Problem/agitate", s: 82.9, sel: false },
                    ].map((v) => (
                      <div key={v.n} className={cn("flex items-center justify-between rounded-md px-2 py-1.5", v.sel && "bg-accent-500/10")}>
                        <span className="text-[11px] text-white/65">{v.n}</span>
                        <span className="text-[10.5px] font-semibold text-white/75 tnum">{v.s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "storyboard" && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {scenes.map((s) => (
                  <div key={s.id} className="group overflow-hidden rounded-xl border border-white/[0.08] bg-black/25">
                    <div className="relative aspect-[3/4]" style={{ background: s.thumb }}>
                      <div className="absolute inset-0 grid-bg opacity-40" />
                      <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[9px] text-white/80">S{s.id}</span>
                      {s.status === "processing" && <span className="absolute right-2 top-2 rounded bg-accent-500/80 px-1.5 py-0.5 text-[8.5px] font-bold text-white">RENDER</span>}
                      <div className="absolute inset-x-2 bottom-2 rounded-md bg-black/55 px-2 py-1.5 backdrop-blur-sm">
                        <p className="truncate text-[9.5px] font-semibold text-white/90">{s.label.split("—")[1]?.trim()}</p>
                        <p className="mt-0.5 truncate font-mono text-[8.5px] text-white/50">{s.model}</p>
                      </div>
                    </div>
                    <div className="p-2">
                      <p className="line-clamp-2 text-[10px] leading-snug text-white/45">{s.note}</p>
                    </div>
                  </div>
                ))}
                <div className="col-span-2 mt-1 sm:col-span-3 lg:col-span-6">
                  <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2">
                    <Badge tone="emerald">Creative Director approved 6/6 frames</Badge>
                    <span className="text-[11px] text-white/40">Style locked: editorial minimal · cool grade · navy palette lock ΔE ≤ 4</span>
                    <Button size="xs" variant="ghost" className="ml-auto">Open in board view</Button>
                  </div>
                </div>
              </div>
            )}

            {tab === "assets" && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {scenes.map((s) => (
                  <div key={s.id} className="overflow-hidden rounded-xl border border-white/[0.08]">
                    <div className="relative aspect-video" style={{ background: s.thumb }}>
                      <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <Play className="h-5 w-5 text-white/70" />
                      </div>
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1 py-0.5 font-mono text-[8.5px] text-white/80">{s.duration}</span>
                    </div>
                    <div className="p-2">
                      <p className="truncate font-mono text-[9.5px] text-white/65">scene_0{s.id}_master.mp4</p>
                      <p className="mt-0.5 text-[9px] text-white/35">{s.cost ? `${(s.cost * 4.8).toFixed(1)} MB · 1080p` : "not rendered"}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "logs" && (
              <div className="rounded-xl border border-white/[0.07] bg-black/40 p-3 font-mono text-[11px] leading-relaxed">
                {productionLogs.map((l, i) => (
                  <div key={i} className="flex gap-2.5 py-0.5">
                    <span className="shrink-0 text-white/25">{l.t}</span>
                    <span
                      className={cn(
                        "w-11 shrink-0 font-semibold uppercase",
                        l.level === "error" ? "text-rose-400" : l.level === "warn" ? "text-amber-400" : "text-accent-300",
                      )}
                    >
                      {l.level}
                    </span>
                    <span className="text-white/55">{l.msg}</span>
                  </div>
                ))}
                <div className="mt-2 border-t border-white/[0.07] pt-2 text-white/30">
                  8,412 lines retained · streaming live · retention 30 days
                </div>
              </div>
            )}
          </div>
        </Panel>
      </div>

      {wizard && <Wizard open onClose={() => setWizard(false)} />}
    </>
  );
}
