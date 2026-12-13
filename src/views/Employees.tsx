"use client";

import { useLocale, useTranslations } from "next-intl";

import React from "react";
import {
  Activity,
  Bot,
  CircleDot,
  Clock,
  Coins,
  Cpu,
  Gauge,
  Play,
  Settings2,
  ShieldCheck,
  Sliders,
  Terminal,
  TrendingUp,
} from "lucide-react";
import {
  Badge,
  Button,
  Field,
  Modal,
  Panel,
  PanelHeader,
  Progress,
  Select,
  Slider,
  StatusPill,
  TextArea,
  TextInput,
  Toggle,
} from "@/components/ui";
import { Grid, PageHeader, DemoNotice } from "@/components/Page";
import { money, type Employee } from "@/data/mock";
import { localizedEmployees } from "@/data/localize";
import { Gauge as GaugeChart, Lines } from "@/components/charts";
import { cn } from "@/utils/cn";
import { api } from "@/lib/api";

function Avatar({ e, size = 40 }: { e: Employee; size?: number }) {
  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-xl border"
      style={{
        width: size,
        height: size,
        borderColor: `${e.hue}44`,
        background: `radial-gradient(120% 120% at 30% 20%, ${e.hue}2e 0%, ${e.hue}0a 55%, transparent 100%)`,
        boxShadow: `inset 0 1px 0 0 ${e.hue}33, 0 6px 18px -10px ${e.hue}88`,
      }}
    >
      <span className="font-mono text-[15px]" style={{ color: e.hue }}>
        {e.glyph}
      </span>
      <span
        className="absolute inset-0 rounded-xl ring-1 ring-inset"
        style={{ boxShadow: `inset 0 0 22px -6px ${e.hue}55` }}
      />
      <span
        className={cn(
          "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink-850",
          e.status === "processing" && "bg-accent-400",
          e.status === "active" && "bg-emerald-400",
          e.status === "idle" && "bg-white/35",
        )}
      />
    </div>
  );
}

function MetricMini({ label, value, max = 100, suffix = "" }: { label: string; value: number; max?: number; suffix?: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between">
        <span className="text-[10px] text-white/40">{label}</span>
        <span className="text-[10.5px] font-semibold text-white/75 tnum">{value}{suffix}</span>
      </div>
      <Progress value={(value / max) * 100} tone="blue" height="h-[3px]" />
    </div>
  );
}

function EmployeeCard({ e, onOpen, onTest }: { e: Employee; onOpen: () => void; onTest: () => void }) {
  const [logs, setLogs] = React.useState(false);
  return (
    <Panel className="group flex flex-col overflow-hidden transition-all duration-200 hover:border-white/[0.14]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
        style={{ background: `linear-gradient(90deg, transparent, ${e.hue}, transparent)` }}
      />
      <div className="flex items-start gap-3">
        <Avatar e={e} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[13.5px] font-semibold tracking-tight text-white">{e.name}</h3>
              <p className="mt-0.5 truncate text-[10.5px] text-white/38">{e.role}</p>
            </div>
            <StatusPill status={e.status} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/25 px-2 py-1.5">
        <Cpu className="h-3 w-3 shrink-0" style={{ color: e.hue }} />
        <span className="truncate text-[10.5px] font-medium text-white/70">{e.provider}</span>
        <span className="text-white/20">/</span>
        <span className="truncate font-mono text-[10px] text-white/45">{e.model}</span>
      </div>

      <ul className="mt-3 space-y-1">
        {e.responsibilities.map((r) => (
          <li key={r} className="flex items-start gap-1.5 text-[11px] text-white/50">
            <CircleDot className="mt-0.5 h-2.5 w-2.5 shrink-0" style={{ color: `${e.hue}aa` }} />
            {r}
          </li>
        ))}
      </ul>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/[0.06] bg-black/20 p-2">
          <p className="label-xs">Tasks today</p>
          <p className="mt-1 text-[15px] font-bold text-white tnum">{e.tasksToday}</p>
          <p className="text-[9.5px] text-white/30">{e.queue} queued</p>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-black/20 p-2">
          <p className="label-xs">Cost today</p>
          <p className="mt-1 text-[15px] font-bold text-white tnum">{money(e.costToday, 2)}</p>
          <p className="text-[9.5px] text-white/30">{money(e.costMonth, 0)} / mo</p>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-white/35">Workload</span>
          <span className="font-semibold text-white/70 tnum">{e.load}%</span>
        </div>
        <Progress
          value={e.load}
          tone={e.load > 85 ? "rose" : e.load > 65 ? "amber" : "blue"}
          height="h-1"
        />
        <div className="grid grid-cols-3 gap-2 pt-0.5">
          <MetricMini label="Success" value={e.success} suffix="%" />
          <MetricMini label="Quality" value={e.avgQuality} />
          <MetricMini label="Latency" value={parseFloat(e.avgLatency)} max={150} />
        </div>
      </div>

      {logs && (
        <div className="mt-3 max-h-28 overflow-y-auto scroll-slim rounded-lg border border-white/[0.07] bg-black/35 p-2 font-mono text-[9.5px] leading-relaxed text-white/45">
          {e.history.map((h) => (
            <p key={h.t}>
              <span className="text-white/25">{h.t}</span>{" "}
              <span className={h.status === "error" ? "text-rose-400" : "text-accent-300"}>{h.status}</span>{" "}
              {h.label}
            </p>
          ))}
        </div>
      )}

      <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.06] pt-2.5">
        <Button size="sm" variant="subtle" icon={<Sliders className="h-3 w-3" />} onClick={onOpen}>
          Configure
        </Button>
        <Button size="sm" variant="outline" icon={<Play className="h-3 w-3" />} onClick={onTest}>
          Test
        </Button>
        <Button size="sm" variant="ghost" icon={<Terminal className="h-3 w-3" />} onClick={() => setLogs((v) => !v)}>
          Logs
        </Button>
      </div>
    </Panel>
  );
}

function ConfigureModal({ e, onClose }: { e: Employee | null; onClose: () => void }) {
  const [temp, setTemp] = React.useState(0.6);
  const [tokens, setTokens] = React.useState(8000);
  const [model, setModel] = React.useState("");
  const [autonomy, setAutonomy] = React.useState("Supervised");
  const [cache, setCache] = React.useState(true);
  const [fallback, setFallback] = React.useState(true);
  const [humanGate, setHumanGate] = React.useState(false);
  const [sys, setSys] = React.useState(
    "You are a production agent inside the GANET AI workforce. Optimise for brand compliance, cost efficiency and creative clarity. Never exceed the allocated provider budget.",
  );

  React.useEffect(() => {
    if (e) {
      setTemp(e.temperature);
      setTokens(e.maxTokens);
      setModel(e.model);
      setAutonomy(e.autonomy);
    }
  }, [e]);

  if (!e) return null;

  return (
    <Modal
      open
      onClose={onClose}
      title={`Configure ${e.name}`}
      subtitle="Runtime parameters, model routing and governance controls"
      icon={<Settings2 className="h-4 w-4" />}
      width="max-w-3xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="outline">Revert to default</Button>
          <Button variant="primary" onClick={onClose}>Save configuration</Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <Avatar e={e} size={44} />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-white">{e.name}</p>
              <p className="text-[10.5px] text-white/40">{e.role}</p>
              <div className="mt-1.5 flex gap-1.5">
                <Badge tone="blue">{e.autonomy}</Badge>
                <Badge tone="slate">emp · {e.id.replace("emp_", "")}</Badge>
              </div>
            </div>
          </div>

          <Field label="Assigned provider model" hint="routed per request">
            <Select
              value={model}
              onChange={setModel}
              options={[
                { value: e.model, label: `${e.provider} · ${e.model}` },
                { value: `${e.model} (fallback)`, label: `${e.provider} · ${e.model} (fallback)` },
                { value: "OpenRouter · Claude 4.5 Opus (router)", label: "OpenRouter · Claude 4.5 Opus (router)" },
                { value: "OpenAI · GPT-5.1", label: "OpenAI · GPT-5.1" },
                { value: "Google Gemini · Gemini 2.5 Pro", label: "Google Gemini · Gemini 2.5 Pro" },
              ]}
            />
          </Field>

          <Field label="System instruction" hint={`${sys.length} chars`}>
            <TextArea rows={5} value={sys} onChange={(ev) => setSys(ev.target.value)} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Temperature" hint={temp.toFixed(2)}>
              <div className="pt-1.5">
                <Slider value={temp} onChange={setTemp} min={0} max={1.5} step={0.05} />
              </div>
            </Field>
            <Field label="Max tokens" hint={tokens.toLocaleString()}>
              <div className="pt-1.5">
                <Slider value={tokens} onChange={setTokens} min={1000} max={32000} step={500} />
              </div>
            </Field>
          </div>

          <Field label="Autonomy level">
            <Select
              value={autonomy}
              onChange={setAutonomy}
              options={[
                { value: "Supervised", label: "Supervised — human approval on every deliverable" },
                { value: "Semi-autonomous", label: "Semi-autonomous — approve on rejection only" },
                { value: "Autonomous", label: "Autonomous — fully unattended" },
              ]}
            />
          </Field>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2.5">Performance · trailing 30 days</p>
            <GaugeChart value={e.avgQuality} height={122} label="Quality" color={e.hue} />
            <div className="mt-1 space-y-2">
              {e.metrics.map((m) => (
                <MetricMini key={m.label} label={m.label} value={m.value} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Cost consumption</p>
            <Lines
              data={Array.from({ length: 12 }, (_, i) => ({
                label: ["Jan", "Jan", "Feb", "Feb", "Feb", "Feb", "Feb", "Feb", "Feb", "Feb", "Feb", "Feb"][i],
                cost: Math.max(1, e.costMonth / 12 + Math.sin(i) * 6),
              }))}
              keys={["cost"]}
              colors={[e.hue]}
              height={110}
            />
            <div className="mt-2 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[10px] text-white/35">Today</p>
                <p className="text-[12px] font-bold text-white tnum">{money(e.costToday, 2)}</p>
              </div>
              <div>
                <p className="text-[10px] text-white/35">Month</p>
                <p className="text-[12px] font-bold text-white tnum">{money(e.costMonth, 0)}</p>
              </div>
              <div>
                <p className="text-[10px] text-white/35">Per task</p>
                <p className="text-[12px] font-bold text-white tnum">{money(e.costMonth / e.tasksTotal, 3)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs">Governance</p>
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] text-white/60">Prompt caching</span>
              <Toggle on={cache} onChange={setCache} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] text-white/60">Fallback provider routing</span>
              <Toggle on={fallback} onChange={setFallback} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] text-white/60">Human gate before export</span>
              <Toggle on={humanGate} onChange={setHumanGate} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] text-white/60">Cost cap per task</span>
              <TextInput className="h-7 w-24 text-right" defaultValue={money(e.costMonth / e.tasksTotal * 3, 2)} />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function TestModal({ e, onClose }: { e: Employee | null; onClose: () => void }) {
  const [running, setRunning] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [excerpt, setExcerpt] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [latency, setLatency] = React.useState<number | null>(null);
  const steps = [
    "Resolving provider route…",
    "Authenticating via vault reference…",
    "Sending standardised test prompt…",
    "Streaming response…",
    "Scoring output (quality / adherence / latency)…",
    "Writing benchmark record…",
  ];

  const runProbe = async () => {
    if (!e) return;
    setRunning(true);
    setStep(0);
    setExcerpt(null);
    setError(null);
    setLatency(null);
    const tick = window.setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 400);
    try {
      const out = await api.runEmployee(e.id);
      setExcerpt(out.result.text);
      setLatency(out.result.latencyMs);
      setStep(steps.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : "probe failed");
      setStep(steps.length);
    } finally {
      window.clearInterval(tick);
      setRunning(false);
    }
  };

  if (!e) return null;
  const done = !running && step >= steps.length;

  return (
    <Modal
      open
      onClose={onClose}
      title={`Test ${e.name}`}
      subtitle="Executes a standardised single-run probe against the assigned provider"
      icon={<Play className="h-4 w-4" />}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Close</Button>
          <Button variant="primary" onClick={runProbe} disabled={running}>
            {running ? "Running…" : "Re-run probe"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3 font-mono text-[11px] leading-relaxed">
          {steps.map((s, i) => (
            <div key={s} className={cn("flex items-center gap-2 py-0.5", i > step && "opacity-25")}>
              <span className={i < step ? "text-emerald-400" : i === step && running ? "text-accent-300" : "text-white/25"}>
                {i < step ? "✓" : i === step && running ? "▸" : "·"}
              </span>
              <span className={i < step || done ? "text-white/65" : "text-white/40"}>{s}</span>
            </div>
          ))}
        </div>

        {done && (
          <div className="anim-in space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { l: "Quality", v: e.avgQuality.toFixed(1) },
                { l: "Latency", v: latency != null ? `${(latency / 1000).toFixed(2)}s` : e.avgLatency },
                { l: "Cost / run", v: money(e.costMonth / e.tasksTotal * 2, 3) },
                { l: "Success", v: error ? "fail" : `${e.success}%` },
              ].map((m) => (
                <div key={m.l} className="rounded-lg border border-white/[0.07] bg-black/25 p-2.5 text-center">
                  <p className="label-xs">{m.l}</p>
                  <p className="mt-1 text-[15px] font-bold text-white tnum">{m.v}</p>
                </div>
              ))}
            </div>
            <div className={cn("rounded-lg border px-3 py-2", error ? "border-rose-500/20 bg-rose-500/[0.06]" : "border-emerald-500/20 bg-emerald-500/[0.06]")}>
              <p className={cn("text-[11.5px]", error ? "text-rose-300/80" : "text-emerald-300/80")}>
                {error
                  ? error
                  : <>Probe passed via backend <span className="font-mono">/api/employees/run</span> · {e.id}</>}
              </p>
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-black/25 p-3">
              <p className="label-xs mb-1.5">Raw response excerpt</p>
              <p className="font-mono text-[10.5px] leading-relaxed text-white/45">
                {excerpt || `{ "agent": "${e.id}", "route": "${e.provider}/${e.model}" }`}
              </p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function Employees() {
  const t = useTranslations("pages.employees");
  const tUi = useTranslations("ui");
  const locale = useLocale();
  const employees = localizedEmployees(locale);
  const [cfg, setCfg] = React.useState<Employee | null>(null);
  const [test, setTest] = React.useState<Employee | null>(null);
  const [filter, setFilter] = React.useState("all");
  const [view, setView] = React.useState<"grid" | "table">("grid");

  const list = employees.filter((e) =>
    filter === "all" ? true : filter === "processing" ? e.status === "processing" : filter === "active" ? e.status === "active" : e.status === "idle",
  );

  const totals = employees.reduce(
    (a, e) => ({
      tasks: a.tasks + e.tasksToday,
      cost: a.cost + e.costToday,
      queue: a.queue + e.queue,
      load: a.load + e.load,
    }),
    { tasks: 0, cost: 0, queue: 0, load: 0 },
  );

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="emerald" dot>6 active</Badge>
            <Badge tone="blue">2 processing</Badge>
            <Badge tone="slate">8 total</Badge>
            <Badge tone="amber">33 jobs queued</Badge>
          </>
        }
        actions={
          <>
            <Select
              className="w-40"
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: tUi("allStatuses") },
                { value: "active", label: tUi("active") },
                { value: "processing", label: tUi("processing") },
                { value: "idle", label: tUi("idle") },
              ]}
            />
            <Button
              variant="outline"
              onClick={() => setView(view === "grid" ? "table" : "grid")}
              icon={<Activity className="h-3.5 w-3.5" />}
            >
              {view === "grid" ? tUi("tableView") : tUi("cardView")}
            </Button>
            <Button variant="primary" icon={<Bot className="h-3.5 w-3.5" />}>{tUi("deployAgent")}</Button>
          </>
        }
      />

      <DemoNotice>
        Prototype only — provider credentials are never surfaced in the UI. Routing, scoring and cost values are simulated.
      </DemoNotice>

      {/* workforce summary strip */}
      <div className="mb-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { l: "Tasks today", v: totals.tasks.toString(), i: Activity, t: "blue" as const },
          { l: "Aggregate spend", v: money(totals.cost, 2), i: Coins, t: "amber" as const },
          { l: "Queued jobs", v: totals.queue.toString(), i: Clock, t: "violet" as const },
          { l: "Mean workload", v: `${Math.round(totals.load / employees.length)}%`, i: Gauge, t: "rose" as const },
          { l: "Mean quality", v: (employees.reduce((a, e) => a + e.avgQuality, 0) / employees.length).toFixed(1), i: TrendingUp, t: "teal" as const },
        ].map((s) => (
          <Panel key={s.l} className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-accent-300">
              <s.i className="h-4 w-4" />
            </span>
            <div>
              <p className="label-xs">{s.l}</p>
              <p className="mt-1 text-[17px] font-bold leading-none tracking-tight text-white tnum">{s.v}</p>
            </div>
          </Panel>
        ))}
      </div>

      {view === "grid" ? (
        <Grid cols={4} className="2xl:grid-cols-4">
          {list.map((e, i) => (
            <div key={e.id} style={{ animationDelay: `${i * 40}ms` }} className="anim-in">
              <EmployeeCard e={e} onOpen={() => setCfg(e)} onTest={() => setTest(e)} />
            </div>
          ))}
        </Grid>
      ) : (
        <Panel padded={false}>
          <div className="overflow-x-auto scroll-slim">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Agent", "Status", "Route", "Tasks", "Success", "Quality", "Latency", "Cost today", "Load", ""].map((h) => (
                    <th key={h} className="border-b border-white/[0.07] px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {employees.map((e) => (
                  <tr key={e.id} className="border-b border-white/[0.045] transition hover:bg-white/[0.03]">
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <Avatar e={e} size={30} />
                        <div>
                          <p className="text-[12px] font-semibold text-white/85">{e.name}</p>
                          <p className="text-[10px] text-white/35">{e.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5"><StatusPill status={e.status} /></td>
                    <td className="px-3 py-2.5">
                      <p className="text-[11.5px] text-white/70">{e.provider}</p>
                      <p className="font-mono text-[10px] text-white/35">{e.model}</p>
                    </td>
                    <td className="px-3 py-2.5 text-[12px] text-white/75 tnum">{e.tasksToday}</td>
                    <td className="px-3 py-2.5 text-[12px] text-white/75 tnum">{e.success}%</td>
                    <td className="px-3 py-2.5 text-[12px] text-white/75 tnum">{e.avgQuality}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-white/55">{e.avgLatency}</td>
                    <td className="px-3 py-2.5 text-[12px] font-semibold text-white/80 tnum">{money(e.costToday, 2)}</td>
                    <td className="px-3 py-2.5">
                      <div className="w-20">
                        <Progress value={e.load} tone={e.load > 85 ? "rose" : e.load > 65 ? "amber" : "blue"} height="h-1" />
                        <p className="mt-1 text-[10px] text-white/40 tnum">{e.load}%</p>
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1">
                        <Button size="xs" variant="subtle" onClick={() => setCfg(e)}>Configure</Button>
                        <Button size="xs" variant="outline" onClick={() => setTest(e)}>Test</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <Panel className="lg:col-span-2" padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader
              icon={<ShieldCheck className="h-4 w-4" />}
              title="Agent task history"
              subtitle="Most recent operations per employee with attributed cost"
            />
          </div>
          <div className="grid grid-cols-1 gap-px bg-white/[0.05] md:grid-cols-2">
            {employees.slice(0, 6).map((e) => (
              <div key={e.id} className="bg-ink-850 p-3">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: e.hue }} />
                  <p className="text-[11.5px] font-semibold text-white/80">{e.name}</p>
                  <Badge tone="slate" className="ml-auto">{e.autonomy}</Badge>
                </div>
                <div className="mt-2 space-y-1.5">
                  {e.history.slice(0, 3).map((h) => (
                    <div key={h.t} className="flex items-center gap-2 text-[10.5px]">
                      <span className="font-mono text-white/28">{h.t}</span>
                      <span className="min-w-0 flex-1 truncate text-white/55">{h.label}</span>
                      <span className={cn("font-semibold", h.status === "error" ? "text-rose-400" : "text-white/35")}>{h.status}</span>
                      <span className="text-white/45 tnum">${h.cost.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader icon={<Coins className="h-4 w-4" />} title="Monthly cost by employee" subtitle="Attributed API spend" />
          </div>
          <div className="space-y-2.5 p-4 pt-0">
            {[...employees].sort((a, b) => b.costMonth - a.costMonth).map((e) => {
              const max = Math.max(...employees.map((x) => x.costMonth));
              return (
                <div key={e.id} className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11.5px] text-white/60">{e.name.replace(" Agent", "")}</span>
                    <span className="text-[11.5px] font-semibold text-white/85 tnum">{money(e.costMonth, 0)}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full" style={{ width: `${(e.costMonth / max) * 100}%`, background: e.hue }} />
                  </div>
                </div>
              );
            })}
            <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2">
              <span className="text-[11.5px] text-white/50">Workforce total</span>
              <span className="text-[13px] font-bold text-white tnum">
                {money(employees.reduce((a, e) => a + e.costMonth, 0), 0)}
              </span>
            </div>
          </div>
        </Panel>
      </div>

      <ConfigureModal e={cfg} onClose={() => setCfg(null)} />
      <TestModal e={test} onClose={() => setTest(null)} />
    </>
  );
}
