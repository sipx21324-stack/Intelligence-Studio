"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  Check,
  Clock,
  Filter,
  Gauge,
  MessageSquare,
  RotateCcw,
  ScanEye,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  X,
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
  SearchInput,
  Select,
  StatusPill,
  TextArea,
  Th,
  Td,
  TableShell,
} from "@/components/ui";
import { Grid, PageHeader } from "@/components/Page";
import { RadarX, Lines } from "@/components/charts";
import { money, qcReviews, qcDimensions, revisionTimeline, monthlyTrend } from "@/data/mock";
import { cn } from "@/utils/cn";

const verdictTone: Record<string, string> = { approve: "emerald", revision: "amber", pending: "slate", reject: "rose" };

function ScoreRow({ label, value, tone }: { label: string; value: number; tone?: string }) {
  const t = tone ?? (value >= 90 ? "emerald" : value >= 80 ? "blue" : value >= 70 ? "amber" : value > 0 ? "rose" : "slate");
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <span className="text-[11.5px] text-white/55">{label}</span>
        <span className="text-[12px] font-bold text-white/85 tnum">{value > 0 ? value.toFixed(1) : "n/a"}</span>
      </div>
      <Progress value={value} tone={t as never} height="h-1.5" />
    </div>
  );
}

function composite(r: typeof qcReviews[number]) {
  const v = Object.values(r.ai);
  const sum = v.reduce((a, b) => a + b, 0);
  const n = v.filter((x) => x > 0).length || 1;
  return sum / n;
}

function ReviewModal({
  r,
  onClose,
  onDecide,
}: {
  r: typeof qcReviews[number] | null;
  onClose: () => void;
  onDecide: (v: "approve" | "reject" | "revision", c: string) => void;
}) {
  const [verdict, setVerdict] = React.useState<"approve" | "reject" | "revision">("approve");
  const [comment, setComment] = React.useState("");
  const [checks, setChecks] = React.useState<Record<string, boolean>>({
    "Brand palette compliance": true,
    "Claims substantiation": true,
    "Subtitle timing ±120ms": true,
    "Audio loudness −14 LUFS": true,
    "No generative artefacts": true,
    "Platform safe-area respected": true,
  });
  React.useEffect(() => {
    if (r) {
      setVerdict("approve");
      setComment(r.human.comment);
    }
  }, [r]);
  if (!r) return null;

  const radarData = qcDimensions.map((d, i) => {
    const key = ["script", "visual", "consistency", "audio", "editing", "brand"][i];
    return { dim: d.replace(" quality", "").replace(" compliance", "").replace("Scene ", "Scene "), score: r.ai[key as keyof typeof r.ai] };
  });

  return (
    <Modal
      open
      onClose={onClose}
      title={r.title}
      subtitle={`${r.id} · ${r.tier} tier · reviewed by ${r.agent} · submitted ${r.submitted}`}
      icon={<ScanEye className="h-4 w-4" />}
      width="max-w-4xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="danger" icon={<X className="h-3.5 w-3.5" />} onClick={() => { onDecide("reject", comment || "Rejected"); onClose(); }}>
            Reject
          </Button>
          <Button variant="outline" icon={<RotateCcw className="h-3.5 w-3.5" />} onClick={() => { onDecide("revision", comment || "Revision requested"); onClose(); }}>
            Request revision
          </Button>
          <Button variant="primary" icon={<Check className="h-3.5 w-3.5" />} onClick={() => { onDecide("approve", comment || "Approved"); onClose(); }}>
            Approve & release
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-white/[0.09]">
            <div className="relative aspect-video" style={{ background: r.thumb }}>
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="rounded-lg bg-black/55 px-3 py-1.5 text-[11.5px] font-semibold text-white/85 backdrop-blur">
                  Deliverable preview · v4
                </span>
              </div>
              <div className="absolute bottom-2 left-2 flex gap-1.5">
                <Badge tone="blue">{r.tier}</Badge>
                <Badge tone="slate">1080×1920</Badge>
                <Badge tone="emerald">QC {composite(r).toFixed(1)}</Badge>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2.5">AI review · automated checks</p>
            <div className="space-y-2.5">
              {Object.entries(r.ai).map(([k, v], i) => (
                <ScoreRow key={k} label={qcDimensions[i]} value={v} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Human gate checklist</p>
            <div className="space-y-1.5">
              {Object.entries(checks).map(([k, v]) => (
                <button
                  key={k}
                  onClick={() => setChecks({ ...checks, [k]: !v })}
                  className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition hover:bg-white/[0.05]"
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 items-center justify-center rounded border transition",
                      v ? "border-emerald-400/60 bg-emerald-500/25 text-emerald-400" : "border-white/20 text-transparent",
                    )}
                  >
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-[11.5px] text-white/65">{k}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-1">Dimension radar</p>
            <RadarX data={radarData} series={[{ key: "score", color: "#5a93ff" }]} height={230} />
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2.5">QC agent notes</p>
            <p className="text-[11.5px] leading-relaxed text-white/55">
              {composite(r) >= 90
                ? "All six automated checks passed. Palette delta within brand tolerance (ΔE 2.1). Subtitle timing verified against Deepgram word-level timestamps. No generative artefacts detected across 6 scenes."
                : composite(r) >= 82
                ? "Minor deviations: scene 3 palette delta ΔE 6.8 exceeds tolerance of 4.0. Audio loudness within spec. Recommend regenerating scene 3 with locked brand LoRA before release."
                : "Blocked. Palette drift exceeds tolerance on scene 3 (ΔE 8.4). Two UGC inserts contain inconsistent brand typography. Audio transcription confidence 92% below the 96% gate."}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <Badge tone="blue">Auto-scored</Badge>
              <Badge tone="slate">Model: Claude 4.5 Opus (router)</Badge>
              <Badge tone="slate">Cost {money(0.14, 2)}</Badge>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2.5">Revision timeline</p>
            <div className="space-y-2.5">
              {revisionTimeline.map((t, i) => (
                <div key={t.v} className="flex gap-2.5">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full text-[8.5px] font-bold",
                        t.tone === "rose" ? "bg-rose-500/18 text-rose-400" : t.tone === "amber" ? "bg-amber-500/18 text-amber-400" : t.tone === "blue" ? "bg-accent-500/18 text-accent-300" : "bg-violet-500/18 text-violet-400",
                      )}
                    >
                      {i + 1}
                    </span>
                    {i < revisionTimeline.length - 1 && <span className="mt-1 w-px flex-1 bg-white/[0.09]" />}
                  </div>
                  <div className="min-w-0 pb-0.5">
                    <p className="text-[11.5px] font-semibold text-white/80">{t.what}</p>
                    <p className="text-[10px] text-white/40">{t.who} · {t.when}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <div className="flex items-center justify-between">
              <p className="label-xs">Human review decision</p>
              <Badge tone={verdictTone[verdict]} dot>Reviewer: Amara Reyes</Badge>
            </div>
            <Segmented
              value={verdict}
              onChange={setVerdict}
              options={[
                { value: "approve", label: "Approve", icon: <ThumbsUp className="h-3 w-3" /> },
                { value: "revision", label: "Revise", icon: <RotateCcw className="h-3 w-3" /> },
                { value: "reject", label: "Reject", icon: <ThumbsDown className="h-3 w-3" /> },
              ]}
            />
            <Field label="Review comment" hint="appended to the revision record">
              <TextArea rows={4} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Describe what must change, or why it is approved…" />
            </Field>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function Quality() {
  const t = useTranslations("pages.quality");
  const [reviews, setReviews] = React.useState(qcReviews);
  const [sel, setSel] = React.useState<null | typeof qcReviews[number]>(null);
  const [q, setQ] = React.useState("");
  const [filter, setFilter] = React.useState("all");

  const list = reviews.filter(
    (r) => (filter === "all" || r.human.verdict === filter) && r.title.toLowerCase().includes(q.toLowerCase()),
  );

  const decide = (id: string, verdict: "approve" | "reject" | "revision", comment: string) => {
    setReviews((rs) => rs.map((r) => (r.id === id ? { ...r, human: { ...r.human, verdict: verdict as never, comment } } : r)));
  };

  const approved = reviews.filter((r) => r.human.verdict === "approve").length;
  const pending = reviews.filter((r) => r.human.verdict === "pending").length;
  const revisions = reviews.filter((r) => r.human.verdict === "revision").length;
  const avg = reviews.filter((r) => composite(r) > 0).reduce((a, r) => a + composite(r), 0) / reviews.filter((r) => composite(r) > 0).length;

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="emerald">{approved} approved</Badge>
            <Badge tone="amber">{revisions} revisions</Badge>
            <Badge tone="slate">{pending} awaiting human</Badge>
            <Badge tone="blue" dot>Mean composite {avg.toFixed(1)}</Badge>
          </>
        }
        actions={
          <>
            <Select
              className="w-40"
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: "All verdicts" },
                { value: "pending", label: "Pending" },
                { value: "approve", label: "Approved" },
                { value: "revision", label: "Revision" },
                { value: "reject", label: "Rejected" },
              ]}
            />
            <Button variant="outline" icon={<Filter className="h-3.5 w-3.5" />}>Bulk actions</Button>
          </>
        }
      />

      <Grid cols={5} className="mb-3">
        {[
          { l: "Mean composite", v: avg.toFixed(1), s: "Target ≥ 88.0", t: "blue" as const },
          { l: "First-pass approval", v: "81.4%", s: "+4.2% vs Jan", t: "emerald" as const },
          { l: "Revision rate", v: "11.6%", s: "−2.3 pts", t: "violet" as const },
          { l: "Reject rate", v: "1.9%", s: "Target ≤ 3%", t: "rose" as const },
          { l: "Mean review time", v: "14m 22s", s: "Human gate", t: "amber" as const },
        ].map((k) => (
          <Panel key={k.l} className="overflow-hidden">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
              style={{ background: "linear-gradient(90deg,transparent,#5a93ff,transparent)" }}
            />
            <p className="label-xs">{k.l}</p>
            <p className="mt-2.5 text-[22px] font-bold leading-none tracking-tight text-white tnum">{k.v}</p>
            <p className="mt-1.5 text-[10px] text-white/35">{k.s}</p>
          </Panel>
        ))}
      </Grid>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search deliverables…" className="w-56" />
        <Badge tone="slate">{list.length} deliverables in queue</Badge>
        <Badge tone="blue" className="ml-auto" dot>Auto-scoring active</Badge>
      </div>

      {/* review cards */}
      <div className="mb-3 grid grid-cols-1 gap-3 lg:grid-cols-2 2xl:grid-cols-3">
        {list.map((r, i) => (
          <Panel key={r.id} className="anim-in overflow-hidden" style={{ animationDelay: `${i * 35}ms` }}>
            <div className="flex items-start gap-3">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg" style={{ background: r.thumb }}>
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <ShieldCheck className="h-4 w-4 text-white/60" />
                </div>
                <span className="absolute bottom-1 left-1.5 rounded bg-black/65 px-1 font-mono text-[8px] text-white/80">
                  {r.id}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-[12.5px] font-semibold tracking-tight text-white/90">{r.title}</h3>
                    <p className="mt-0.5 truncate font-mono text-[9.5px] text-white/32">{r.agent} · {r.submitted}</p>
                  </div>
                  <StatusPill status={r.human.verdict} />
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <span className="text-[16px] font-bold text-white tnum">{composite(r).toFixed(1)}</span>
                  <div className="flex-1"><Progress value={composite(r)} tone={composite(r) >= 90 ? "emerald" : composite(r) >= 80 ? "blue" : "amber"} height="h-1" /></div>
                  <Badge tone={r.tier === "Cinematic" ? "amber" : r.tier === "Premium" ? "violet" : r.tier === "Professional" ? "blue" : "emerald"}>
                    {r.tier}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {Object.entries(r.ai).map(([k, v], idx) => (
                <div key={k} className="rounded-md border border-white/[0.06] bg-black/20 px-2 py-1.5">
                  <p className="truncate text-[9px] text-white/35">{qcDimensions[idx]}</p>
                  <p className={cn("mt-0.5 text-[11.5px] font-bold tnum", v >= 90 ? "text-emerald-400" : v >= 80 ? "text-white/80" : v > 0 ? "text-amber-400" : "text-white/25")}>
                    {v > 0 ? v : "—"}
                  </p>
                </div>
              ))}
            </div>

            {r.human.comment && (
              <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-white/[0.07] bg-black/25 px-2.5 py-2">
                <MessageSquare className="mt-0.5 h-3 w-3 shrink-0 text-white/30" />
                <p className="text-[10.5px] leading-relaxed text-white/50">{r.human.comment}</p>
              </div>
            )}

            <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.06] pt-2.5">
              <Button size="sm" variant="primary" className="flex-1" icon={<Check className="h-3 w-3" />} onClick={() => decide(r.id, "approve", "Approved after review.")}>
                Approve
              </Button>
              <Button size="sm" variant="outline" className="flex-1" icon={<RotateCcw className="h-3 w-3" />} onClick={() => decide(r.id, "revision", "Revision requested on palette compliance.")}>
                Revise
              </Button>
              <Button size="sm" variant="subtle" className="flex-1" icon={<ScanEye className="h-3 w-3" />} onClick={() => setSel(r)}>
                Open
              </Button>
            </div>
          </Panel>
        ))}
      </div>

      {/* trend + policy */}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <PanelHeader
            icon={<Gauge className="h-4 w-4" />}
            title="Quality composite vs. revision rate"
            subtitle="As agent quality scores rose, the human revision rate collapsed — cost per approved deliverable follows"
          />
          <Lines
            data={monthlyTrend.map((m) => ({ label: m.label, Composite: m.quality, Revision: 28 - m.quality * 0.12 }))}
            keys={["Composite", "Revision"]}
            colors={["#2dd4bf", "#fb7185"]}
            height={250}
          />
        </Panel>

        <Panel padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader icon={<ShieldCheck className="h-4 w-4" />} title="Release gate policy" subtitle="Enforced by Quality Control Agent" />
          </div>
          <div className="space-y-2 px-4 pb-4">
            {[
              { l: "Composite score threshold", v: "≥ 88.0", ok: true },
              { l: "Brand palette ΔE tolerance", v: "≤ 4.0", ok: true },
              { l: "Subtitle sync", v: "±120ms", ok: true },
              { l: "Audio loudness", v: "−14 LUFS", ok: true },
              { l: "Transcription confidence", v: "≥ 96%", ok: true },
              { l: "Human gate (Premium+)", v: "Required", ok: true },
              { l: "Human gate (Economy)", v: "Skipped", ok: false },
            ].map((p) => (
              <div key={p.l} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/20 px-2.5 py-2">
                <span className="text-[11.5px] text-white/60">{p.l}</span>
                <Badge tone={p.ok ? "emerald" : "slate"}>{p.v}</Badge>
              </div>
            ))}
            <div className="mt-2 rounded-lg border border-white/[0.07] bg-black/25 p-3">
              <p className="label-xs mb-1.5">Escalation path</p>
              <p className="text-[11px] leading-relaxed text-white/50">
                Deliverables below 88.0 composite are auto-routed to regeneration with a single retry. A second failure escalates to human review with the full agent audit trail attached.
              </p>
            </div>
          </div>
        </Panel>
      </div>

      {/* queue table */}
      <Panel padded={false} className="mt-3">
        <div className="p-4 pb-3">
          <PanelHeader icon={<Clock className="h-4 w-4" />} title="Review queue" subtitle="All deliverables with AI and human verdicts" />
        </div>
        <TableShell className="rounded-t-none border-0 border-t border-b-0">
          <thead>
            <tr>
              <Th>Deliverable</Th>
              <Th>Tier</Th>
              <Th align="right">Script</Th>
              <Th align="right">Visual</Th>
              <Th align="right">Consistency</Th>
              <Th align="right">Audio</Th>
              <Th align="right">Editing</Th>
              <Th align="right">Brand</Th>
              <Th align="right">Composite</Th>
              <Th>AI verdict</Th>
              <Th>Human</Th>
              <Th align="right">Action</Th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                <Td>
                  <p className="font-semibold text-white/85">{r.title}</p>
                  <p className="font-mono text-[9.5px] text-white/32">{r.id} · {r.submitted}</p>
                </Td>
                <Td><Badge tone="slate">{r.tier}</Badge></Td>
                {Object.entries(r.ai).map(([k, v]) => (
                  <Td key={k} className={cn("text-right tnum", v >= 90 ? "text-emerald-400" : v >= 80 ? "text-white/75" : v > 0 ? "text-amber-400" : "text-white/25")}>
                    {v > 0 ? v : "—"}
                  </Td>
                ))}
                <Td className="text-right font-bold text-white tnum">{composite(r).toFixed(1)}</Td>
                <Td><Badge tone={composite(r) >= 88 ? "emerald" : composite(r) >= 80 ? "amber" : "rose"}>{composite(r) >= 88 ? "Pass" : composite(r) >= 80 ? "Review" : "Fail"}</Badge></Td>
                <Td><StatusPill status={r.human.verdict} /></Td>
                <Td className="text-right">
                  <Button size="xs" variant="subtle" onClick={() => setSel(r)}>Open</Button>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>

      <ReviewModal r={sel} onClose={() => setSel(null)} onDecide={(v, c) => sel && decide(sel.id, v, c)} />
    </>
  );
}
