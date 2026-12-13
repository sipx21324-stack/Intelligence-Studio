"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  Award,
  Beaker,
  Check,
  Clock3,
  Coins,
  Cpu,
  Download,
  FlaskConical,
  Layers3,
  Play,
  Plus,
  RefreshCw,
  Save,
  Trophy,
} from "lucide-react";
import {
  Badge,
  Button,
  Modal,
  Panel,
  PanelHeader,
  Progress,
  SearchInput,
  Select,
  Th,
  Td,
  TableShell,
  Segmented,
} from "@/components/ui";
import { Grid, PageHeader, DemoNotice } from "@/components/Page";
import { RadarX, GroupedBars } from "@/components/charts";
import { benchScenarios, benchTabs, benchmarkModels, money, type BenchModel } from "@/data/mock";
import { cn } from "@/utils/cn";

type SortKey = "name" | "provider" | "tier" | "score" | "cost" | "time" | "reliability";

function weighted(m: BenchModel, weights: Record<string, number>) {
  const total = Object.entries(weights).reduce((a, [k, w]) => a + (m.scores[k] ?? 0) * w, 0);
  const wsum = Object.values(weights).reduce((a, b) => a + b, 0);
  return total / wsum;
}

function costScore(cost: number, min: number, max: number) {
  const norm = (cost - min) / (max - min || 1);
  return 100 - Math.pow(norm, 0.45) * 90;
}

export default function Benchmark() {
  const t = useTranslations("pages.benchmark");
  const [tab, setTab] = React.useState(0);
  const [sort, setSort] = React.useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "score", dir: "desc" });
  const [q, setQ] = React.useState("");
  const [selected, setSelected] = React.useState<string[]>([]);
  const [running, setRunning] = React.useState(false);
  const [runStep, setRunStep] = React.useState(0);
  const [runLog, setRunLog] = React.useState<string[]>([]);
  const [saved, setSaved] = React.useState(false);
  const [scenario, setScenario] = React.useState("S-03");
  const [detail, setDetail] = React.useState<BenchModel | null>(null);

  const cfg = benchTabs[tab];
  const dims = cfg.dims as unknown as string[];
  const all = benchmarkModels[cfg.key];

  const minCost = Math.min(...all.map((m) => m.costPerRun));
  const maxCost = Math.max(...all.map((m) => m.costPerRun));
  const minTime = Math.min(...all.map((m) => m.execTime));
  const maxTime = Math.max(...all.map((m) => m.execTime));

  const rows = React.useMemo(() => {
    const enriched = all
      .filter((m) => m.name.toLowerCase().includes(q.toLowerCase()) || m.provider.toLowerCase().includes(q.toLowerCase()))
      .map((m) => ({
        ...m,
        wScore: weighted(m, cfg.weights),
        costScore: costScore(m.costPerRun, minCost, maxCost),
        timeScore: costScore(m.execTime, minTime, maxTime),
      }));
    const dir = sort.dir === "asc" ? 1 : -1;
    return enriched.sort((a, b) => {
      const k = sort.key;
      if (k === "score") return (a.wScore - b.wScore) * dir;
      if (k === "cost") return (a.costPerRun - b.costPerRun) * dir;
      if (k === "time") return (a.execTime - b.execTime) * dir;
      return (String(a[k as keyof typeof a] ?? "").localeCompare(String(b[k as keyof typeof b] ?? ""))) * dir;
    });
  }, [all, q, sort, cfg, minCost, maxCost, minTime, maxTime]);

  const leaderboard = [...all].sort((a, b) => weighted(b, cfg.weights) - weighted(a, cfg.weights));

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < 4 ? [...s, id] : s));

  const radarData = dims.map((d) => {
    const row: { dim: string; [k: string]: string | number } = { dim: d };
    all.filter((m) => selected.includes(m.id)).forEach((m) => {
      row[m.name] = m.scores[d] ?? 0;
    });
    return row;
  });

  const runTest = () => {
    setRunning(true);
    setRunLog([]);
    setRunStep(0);
    setSaved(false);
    const lines = [
      `Initialising benchmark run · scenario ${scenario} · ${cfg.label}`,
      `Resolving ${all.length} candidate models across ${new Set(all.map((m) => m.provider)).size} providers`,
      `Allocating test budget $${(all.reduce((a, m) => a + m.costPerRun, 0) * 3).toFixed(2)} · 3 runs per model`,
      `Standardising inputs: prompt set v14 · seed 88241 · temperature 0.7`,
      ...all.flatMap((m, i) => [
        `→ run[${i + 1}] ${m.provider}/${m.version} attempt 1… ok · ${m.execTime}s · $${m.costPerRun.toFixed(4)}`,
        `→ run[${i + 1}] ${m.provider}/${m.version} attempt 2… ok`,
        `→ run[${i + 1}] ${m.provider}/${m.version} attempt 3… ${m.reliability > 95 ? "ok" : "retry ×1"}`,
      ]),
      `Scoring dimensions: ${dims.join(", ")}`,
      `Applying weights: ${Object.entries(cfg.weights).map(([k, v]) => `${k} ${v}%`).join(" · ")}`,
      `✓ Benchmark complete · 3 runs × ${all.length} models · results persisted as BENCH-121`,
    ];
    lines.forEach((l, i) =>
      setTimeout(() => {
        setRunLog((prev) => [...prev, l]);
        setRunStep(i + 1);
      }, 260 * (i + 1)),
    );
    setTimeout(() => {
      setRunning(false);
      setSaved(true);
    }, 260 * lines.length + 500);
  };

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue">{all.length} models in scope</Badge>
            <Badge tone="violet">6 test scenarios</Badge>
            <Badge tone="emerald">Last run: today 09:12</Badge>
            <Badge tone="amber">Demo dataset — illustrative scores</Badge>
          </>
        }
        actions={
          <>
            <Select
              className="w-44"
              value={scenario}
              onChange={setScenario}
              options={benchScenarios.map((s) => ({ value: s.id, label: `${s.id} · ${s.difficulty}` }))}
            />
            <Button variant="outline" icon={<Plus className="h-3.5 w-3.5" />}>New scenario</Button>
            <Button variant="primary" icon={<Play className="h-3.5 w-3.5" />} onClick={runTest} disabled={running}>
              {running ? "Running…" : "Run benchmark"}
            </Button>
          </>
        }
      />

      <DemoNotice>
        All benchmark scores, execution times and per-run costs in this module are fictional demonstration values generated for prototype purposes. They are not measured from live provider traffic.
      </DemoNotice>

      {/* tabs */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Segmented
          value={String(tab)}
          onChange={(v) => {
            setTab(Number(v));
            setSelected([]);
          }}
          options={benchTabs.map((t, i) => ({ value: String(i), label: t.label }))}
        />
        <SearchInput value={q} onChange={setQ} placeholder="Filter models…" className="w-48" />
        <Badge tone="slate" className="ml-auto">{selected.length}/4 selected for comparison</Badge>
      </div>

      {/* weights */}
      <Panel className="mb-3">
        <PanelHeader
          icon={<Layers3 className="h-4 w-4" />}
          title="Scoring weights"
          subtitle="Weighted composite = Σ(dimension score × weight) / Σ(weight). Adjust to reflect your production priorities."
          right={<Button size="xs" variant="ghost">Reset</Button>}
        />
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {dims.map((d) => (
            <div key={d} className="rounded-lg border border-white/[0.07] bg-black/25 p-2.5">
              <p className="text-[10.5px] font-semibold leading-tight text-white/70">{d}</p>
              <p className="mt-1.5 text-[17px] font-bold text-accent-300 tnum">{cfg.weights[d]}%</p>
              <Progress value={cfg.weights[d] * 2.6} tone="blue" height="h-1" className="mt-1.5" />
            </div>
          ))}
        </div>
      </Panel>

      {/* radar + leaderboard */}
      <div className="mb-3 grid grid-cols-1 gap-3 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <PanelHeader
            icon={<Beaker className="h-4 w-4" />}
            title="Dimension comparison"
            subtitle="Select up to four models below to overlay their dimension profiles"
            right={
              selected.length ? (
                <Button size="xs" variant="ghost" onClick={() => setSelected([])}>Clear</Button>
              ) : (
                <Badge tone="slate">No models selected</Badge>
              )
            }
          />
          {selected.length ? (
            <>
              <RadarX
                data={radarData}
                series={all.filter((m) => selected.includes(m.id)).map((m) => ({ key: m.name, color: m.color }))}
                height={280}
              />
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-2.5">
                {all.filter((m) => selected.includes(m.id)).map((m) => (
                  <span key={m.id} className="inline-flex items-center gap-1.5 text-[10.5px] text-white/55">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.color }} />
                    {m.name}
                    <span className="text-white/30 tnum">{weighted(m, cfg.weights).toFixed(1)}</span>
                  </span>
                ))}
              </div>
            </>
          ) : (
            <RadarX
              data={dims.map((d) => ({
                dim: d,
                ...Object.fromEntries(leaderboard.slice(0, 3).map((m) => [m.name, m.scores[d] ?? 0])),
              }))}
              series={leaderboard.slice(0, 3).map((m) => ({ key: m.name, color: m.color }))}
              height={280}
            />
          )}
        </Panel>

        <Panel padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader icon={<Trophy className="h-4 w-4" />} title="Leaderboard" subtitle={cfg.label} />
          </div>
          <div className="max-h-[330px] overflow-y-auto scroll-slim px-2 pb-2">
            {leaderboard.map((m, i) => (
              <button
                key={m.id}
                onClick={() => toggle(m.id)}
                className={cn(
                  "mb-1 w-full rounded-lg px-2.5 py-2 text-left transition",
                  selected.includes(m.id) ? "bg-accent-500/[0.12] ring-1 ring-accent-500/35" : "hover:bg-white/[0.045]",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold tnum",
                      i === 0 ? "bg-amber-500/20 text-amber-400" : i === 1 ? "bg-white/10 text-white/70" : i === 2 ? "bg-orange-500/15 text-orange-400" : "bg-white/[0.06] text-white/45",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-semibold text-white/85">{m.name}</span>
                    <span className="block truncate text-[10px] text-white/35">{m.provider} · {m.tier}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-[13px] font-bold text-white tnum">{weighted(m, cfg.weights).toFixed(1)}</span>
                    <span className="block font-mono text-[9px] text-white/35">
                      {m.costPerRun < 1 ? `$${m.costPerRun.toFixed(3)}` : money(m.costPerRun, 2)}
                    </span>
                  </span>
                  {selected.includes(m.id) && <Check className="h-3.5 w-3.5 shrink-0 text-accent-400" />}
                </div>
                <div className="mt-1.5 pl-8.5">
                  <Progress value={weighted(m, cfg.weights)} tone="blue" height="h-1" />
                </div>
              </button>
            ))}
          </div>
          <div className="border-t border-white/[0.06] px-3 py-2.5">
            <p className="text-[10px] text-white/35">
              Composite score blends quality, adherence, cost efficiency, latency and reliability using the current weight profile.
            </p>
          </div>
        </Panel>
      </div>

      {/* comparison table */}
      <Panel padded={false} className="mb-3">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 pb-3">
          <PanelHeader
            icon={<FlaskConical className="h-4 w-4" />}
            title="Comparison matrix"
            subtitle="Sortable across every dimension — click a row to inspect run detail"
          />
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" icon={<Download className="h-3 w-3" />}>Export CSV</Button>
            <Button size="sm" variant="subtle" icon={<Save className="h-3 w-3" />} onClick={() => setSaved(true)}>
              {saved ? "Saved ✓" : "Save result set"}
            </Button>
          </div>
        </div>
        <TableShell>
          <thead>
            <tr>
              <Th className="w-8" />
              <Th sortable active={sort.key === "name"} dir={sort.dir} onSort={() => setSort({ key: "name", dir: sort.dir === "asc" ? "desc" : "asc" })}>Model</Th>
              <Th sortable active={sort.key === "provider"} dir={sort.dir} onSort={() => setSort({ key: "provider", dir: sort.dir === "asc" ? "desc" : "asc" })}>Provider</Th>
              <Th>Version</Th>
              <Th sortable active={sort.key === "tier"} dir={sort.dir} onSort={() => setSort({ key: "tier", dir: sort.dir === "asc" ? "desc" : "asc" })}>Tier</Th>
              {dims.map((d) => (
                <Th key={d} align="right">{d.replace("Instruction adherence", "Adherence").replace("Visual consistency", "Consistency")}</Th>
              ))}
              <Th sortable active={sort.key === "score"} dir={sort.dir} onSort={() => setSort({ key: "score", dir: sort.dir === "asc" ? "desc" : "asc" })} align="right">Weighted</Th>
              <Th sortable active={sort.key === "cost"} dir={sort.dir} onSort={() => setSort({ key: "cost", dir: sort.dir === "asc" ? "desc" : "asc" })} align="right">Cost / run</Th>
              <Th sortable active={sort.key === "time"} dir={sort.dir} onSort={() => setSort({ key: "time", dir: sort.dir === "asc" ? "desc" : "asc" })} align="right">Exec time</Th>
              <Th sortable active={sort.key === "reliability"} dir={sort.dir} onSort={() => setSort({ key: "reliability", dir: sort.dir === "asc" ? "desc" : "asc" })} align="right">Reliab.</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={r.id}
                onClick={() => setDetail(r)}
                className={cn(
                  "cursor-pointer border-b border-white/[0.045] transition hover:bg-white/[0.035]",
                  selected.includes(r.id) && "bg-accent-500/[0.06]",
                )}
              >
                <Td>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggle(r.id); }}
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded border transition",
                      selected.includes(r.id) ? "border-accent-400 bg-accent-500/80 text-white" : "border-white/20 hover:border-white/50",
                    )}
                  >
                    {selected.includes(r.id) && <Check className="h-2.5 w-2.5" />}
                  </button>
                </Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.color }} />
                    <span className="font-semibold text-white/90">{r.name}</span>
                    {i === 0 && <Badge tone="amber">Best</Badge>}
                  </div>
                </Td>
                <Td className="text-white/60">{r.provider}</Td>
                <Td><span className="font-mono text-[10.5px] text-white/45">{r.version}</span></Td>
                <Td><Badge tone={r.tier === "Cinematic" ? "amber" : r.tier === "Frontier" ? "violet" : r.tier === "Studio" ? "blue" : "slate"}>{r.tier}</Badge></Td>
                {dims.map((d) => (
                  <Td key={d} className="text-right">
                    <span className={cn("tnum", (r.scores[d] ?? 0) >= 90 ? "text-emerald-400" : (r.scores[d] ?? 0) >= 80 ? "text-white/75" : (r.scores[d] ?? 0) >= 70 ? "text-amber-400" : "text-rose-400")}>
                      {r.scores[d] ?? "—"}
                    </span>
                  </Td>
                ))}
                <Td className="text-right">
                  <div className="inline-flex items-center gap-2">
                    <span className="font-bold text-white tnum">{r.wScore.toFixed(1)}</span>
                    <div className="w-12"><Progress value={r.wScore} tone="blue" height="h-1" /></div>
                  </div>
                </Td>
                <Td className="text-right font-mono text-[11px] text-white/70">
                  {r.costPerRun < 1 ? `$${r.costPerRun.toFixed(3)}` : money(r.costPerRun, 2)}
                </Td>
                <Td className="text-right font-mono text-[11px] text-white/70">
                  {r.execTime < 10 ? `${r.execTime}s` : `${Math.floor(r.execTime / 60)}m ${r.execTime % 60}s`}
                </Td>
                <Td className="text-right text-white/75 tnum">{r.reliability}%</Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>

      {/* scenarios + cost quality scatter */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <PanelHeader
            icon={<Coins className="h-4 w-4" />}
            title="Cost vs. weighted score"
            subtitle="Diminishing returns above the professional tier — the knee point is highlighted"
          />
          <GroupedBars
            data={leaderboard.map((m) => ({ label: m.name.split(" ")[0], costScore: costScore(m.costPerRun, minCost, maxCost), score: weighted(m, cfg.weights) }))}
            keys={["score", "costScore"]}
            colors={["#5a93ff", "#2dd4bf"]}
            height={250}
          />
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-2.5">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" /> Weighted composite
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10.5px] text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" /> Cost efficiency score
            </span>
          </div>
        </Panel>

        <Panel padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader icon={<Cpu className="h-4 w-4" />} title="Test scenarios" subtitle="Standardised, versioned and repeatable" />
          </div>
          <div className="max-h-[290px] space-y-1 overflow-y-auto scroll-slim px-2 pb-2">
            {benchScenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => setScenario(s.id)}
                className={cn(
                  "w-full rounded-lg border px-2.5 py-2 text-left transition",
                  scenario === s.id ? "border-accent-500/50 bg-accent-500/[0.09]" : "border-white/[0.07] hover:border-white/[0.16]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] text-accent-300">{s.id}</span>
                  <Badge tone={s.difficulty === "Hard" ? "rose" : s.difficulty === "Medium" ? "amber" : "emerald"}>{s.difficulty}</Badge>
                </div>
                <p className="mt-1 text-[11.5px] font-medium text-white/80">{s.name}</p>
                <p className="mt-0.5 text-[10px] text-white/35 tnum">{s.runs} runs · last {s.lastRun}</p>
              </button>
            ))}
          </div>
        </Panel>
      </div>

      {(running || runLog.length > 0) && (
        <Panel className="mt-3" padded={false}>
          <div className="flex items-center justify-between px-4 py-3">
            <PanelHeader
              icon={<RefreshCw className={cn("h-4 w-4", running && "animate-spin")} />}
              title={running ? `Benchmark running · ${runStep} steps` : "Benchmark complete"}
              subtitle={saved ? "Results persisted as BENCH-121 · visible in leaderboard" : "Streaming execution log"}
            />
            {!running && <Badge tone="emerald" dot>Persisted</Badge>}
          </div>
          <div className="max-h-56 overflow-y-auto scroll-slim border-t border-white/[0.06] bg-black/40 px-4 py-3 font-mono text-[11px] leading-relaxed">
            {runLog.map((l, i) => (
              <p key={i} className={cn(l.startsWith("✓") ? "text-emerald-400" : l.startsWith("→") ? "text-accent-300" : "text-white/50")}>{l}</p>
            ))}
            {running && <p className="text-white/30">…</p>}
          </div>
        </Panel>
      )}

      {/* detail modal */}
      {detail && (
        <Modal
          open
          onClose={() => setDetail(null)}
          title={detail.name}
          subtitle={`${detail.provider} · ${detail.version} · ${detail.tier}`}
          icon={<Award className="h-4 w-4" />}
          footer={
            <>
              <Button variant="ghost" onClick={() => setDetail(null)}>Close</Button>
              <Button variant="outline" icon={<Download className="h-3.5 w-3.5" />}>Export run</Button>
              <Button variant="primary">Route production to this model</Button>
            </>
          }
        >
          <Grid cols={4} className="mb-4">
            {[
              { l: "Weighted score", v: weighted(detail, cfg.weights).toFixed(1) },
              { l: "Cost / run", v: detail.costPerRun < 1 ? `$${detail.costPerRun.toFixed(3)}` : money(detail.costPerRun, 2) },
              { l: "Exec time", v: `${detail.execTime}s` },
              { l: "Reliability", v: `${detail.reliability}%` },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                <p className="label-xs">{s.l}</p>
                <p className="mt-1.5 text-[19px] font-bold text-white tnum">{s.v}</p>
              </div>
            ))}
          </Grid>

          <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
              <p className="label-xs mb-1">Dimension profile</p>
              <RadarX
                data={dims.map((d) => ({ dim: d, score: detail.scores[d] ?? 0 }))}
                series={[{ key: "score", color: detail.color }]}
                height={230}
              />
            </div>
            <div className="space-y-3">
              <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                <p className="label-xs mb-2">Dimension breakdown</p>
                {dims.map((d) => (
                  <div key={d} className="mb-2 last:mb-0">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] text-white/55">{d}</span>
                      <span className="text-[11px] font-semibold text-white/80 tnum">{detail.scores[d] ?? "—"}</span>
                    </div>
                    <Progress value={detail.scores[d] ?? 0} tone={(detail.scores[d] ?? 0) >= 90 ? "emerald" : (detail.scores[d] ?? 0) >= 80 ? "blue" : "amber"} height="h-1" className="mt-1" />
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                <p className="label-xs mb-1.5">Release notes</p>
                <p className="text-[11.5px] leading-relaxed text-white/60">{detail.releaseNote}</p>
                <p className="mt-2 font-mono text-[10px] text-white/35">version pin: {detail.version}</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
                <p className="label-xs mb-2">Run history</p>
                {[
                  { s: "Feb 25", r: 3, c: money(detail.costPerRun * 3, 3) },
                  { s: "Feb 24", r: 3, c: money(detail.costPerRun * 3 * 1.02, 3) },
                  { s: "Feb 21", r: 3, c: money(detail.costPerRun * 3 * 0.97, 3) },
                ].map((h) => (
                  <div key={h.s} className="flex items-center justify-between py-1 text-[11px]">
                    <span className="flex items-center gap-1.5 text-white/55">
                      <Clock3 className="h-2.5 w-2.5 text-white/25" /> {h.s}
                    </span>
                    <span className="text-white/45 tnum">{h.r} runs</span>
                    <span className="font-mono text-white/65">{h.c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Sample output comparison</p>
            <div className="grid grid-cols-3 gap-2">
              {["Attempt 1", "Attempt 2", "Attempt 3"].map((a, i) => (
                <div key={a} className="overflow-hidden rounded-lg border border-white/[0.08]">
                  <div className="relative aspect-video" style={{ background: `linear-gradient(135deg, ${detail.color}44, #0b1020)` }}>
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <span className="absolute bottom-1 left-1.5 font-mono text-[9px] text-white/70">{a}</span>
                    <span className="absolute right-1.5 top-1.5 rounded bg-black/60 px-1 text-[9px] text-white/75 tnum">{(detail.scores[dims[0]] ?? 90) - i * 1.4}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
