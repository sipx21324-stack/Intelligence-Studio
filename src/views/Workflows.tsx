"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeProps,
  Handle,
  Position,
} from "@xyflow/react";
import {
  Bot,
  CircleDot,
  Cpu,
  GitBranch,
  GitCommitHorizontal,
  Plus,
  Save,
  Settings2,
  Share2,
  Sparkles,
  Split,
  Timer,
  Workflow as WorkflowIcon,
  Zap,
} from "lucide-react";
import { Badge, Button, Modal, Panel, PanelHeader, Progress, StatusPill, Th, Td, TableShell } from "@/components/ui";
import { PageHeader } from "@/components/Page";
import { money, workflowTemplates } from "@/data/mock";
import { cn } from "@/utils/cn";

type NodeKind = "trigger" | "agent" | "provider" | "condition" | "approval" | "output" | "tool";

const kindMeta: Record<NodeKind, { label: string; color: string; icon: string }> = {
  trigger: { label: "Trigger", color: "#2dd4bf", icon: "⚡" },
  agent: { label: "AI Employee", color: "#3b7dff", icon: "◈" },
  provider: { label: "Provider", color: "#a78bfa", icon: "⬡" },
  condition: { label: "Conditional", color: "#fbbf24", icon: "⇄" },
  approval: { label: "Approval", color: "#fb7185", icon: "✓" },
  output: { label: "Output", color: "#34d399", icon: "▣" },
  tool: { label: "Tool", color: "#7f8ca6", icon: "⚙" },
};

type WFData = {
  kind: NodeKind;
  title: string;
  subtitle: string;
  status?: string;
  meta?: string[];
  cost?: number;
  latency?: string;
};

function WFNode({ data, selected }: NodeProps) {
  const d = data as unknown as WFData;
  const m = kindMeta[d.kind];
  return (
    <div
      className={cn(
        "wf-node relative w-[196px] rounded-xl border bg-ink-850/95 px-2.5 py-2 backdrop-blur transition-all duration-200",
        selected ? "border-accent-500/60 shadow-[0_0_0_3px_rgba(59,125,255,0.14)]" : "border-white/[0.09] hover:border-white/[0.2]",
      )}
      style={{ boxShadow: `0 10px 30px -18px ${m.color}66` }}
    >
      <div className="flex items-center gap-2">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px]"
          style={{ background: `${m.color}22`, color: m.color }}
        >
          {m.icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11.5px] font-semibold leading-tight tracking-tight text-white/92">{d.title}</p>
          <p className="truncate text-[9px] font-semibold uppercase tracking-[0.1em]" style={{ color: `${m.color}bb` }}>
            {m.label}
          </p>
        </div>
        {d.status && (
          <span
            className={cn(
              "h-1.5 w-1.5 shrink-0 rounded-full",
              d.status === "done" ? "bg-emerald-400" : d.status === "processing" ? "bg-accent-400" : d.status === "error" ? "bg-rose-400" : "bg-white/30",
            )}
          />
        )}
      </div>
      <p className="mt-1.5 truncate text-[9.5px] leading-snug text-white/45">{d.subtitle}</p>
      {d.meta && d.meta.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {d.meta.map((x) => (
            <span key={x} className="rounded border border-white/[0.08] bg-white/[0.05] px-1 py-px font-mono text-[8px] text-white/45">
              {x}
            </span>
          ))}
        </div>
      )}
      {(d.cost !== undefined || d.latency) && (
        <div className="mt-1.5 flex items-center justify-between border-t border-white/[0.07] pt-1.5 font-mono text-[8.5px] text-white/35">
          {d.cost !== undefined && <span>${d.cost.toFixed(2)}</span>}
          {d.latency && <span>{d.latency}</span>}
        </div>
      )}
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { wf: WFNode };

const rawNodes: Node[] = [
  { id: "n1", type: "wf", position: { x: 0, y: 170 }, data: { kind: "trigger", title: "Production request", subtitle: "Manual · Webhook · Schedule", meta: ["POST /api/productions", "workspace: northwind"], status: "done" } },
  { id: "n2", type: "wf", position: { x: 218, y: 170 }, data: { kind: "condition", title: "Brief complete?", subtitle: "Validates brief fields + budget guardrail", meta: ["duration", "platform", "tier"], status: "done" } },
  { id: "n2b", type: "wf", position: { x: 218, y: 322 }, data: { kind: "tool", title: "Escalate to strategist", subtitle: "Requeues with expanded brief template", meta: ["retry ×2"], status: "idle" } },
  { id: "n3", type: "wf", position: { x: 436, y: 170 }, data: { kind: "agent", title: "Strategy Agent", subtitle: "Business goals · audience · brief expansion", meta: ["Anthropic", "Claude 4.5 Sonnet"], status: "done", cost: 0.42, latency: "4.1s" } },
  { id: "n4", type: "wf", position: { x: 654, y: 44 }, data: { kind: "agent", title: "Scriptwriter Agent", subtitle: "5 script variants + storyboard beats", meta: ["OpenAI", "GPT-5.1"], status: "done", cost: 0.68, latency: "6.8s" } },
  { id: "n5", type: "wf", position: { x: 654, y: 170 }, data: { kind: "approval", title: "Creative Director gate", subtitle: "Approves script direction & tone", meta: ["human gate", "optional"], status: "done" } },
  { id: "n6", type: "wf", position: { x: 654, y: 296 }, data: { kind: "condition", title: "≥ 3 usable variants?", subtitle: "Score > 85 on structure adherence", meta: ["score ≥ 85"], status: "done" } },
  { id: "n7", type: "wf", position: { x: 872, y: 44 }, data: { kind: "agent", title: "Creative Director", subtitle: "Visual direction · style lock · board approval", meta: ["Gemini 2.5 Pro"], status: "done", cost: 0.55, latency: "3.4s" } },
  { id: "n8", type: "wf", position: { x: 872, y: 170 }, data: { kind: "agent", title: "Image Production Agent", subtitle: "Product stills + frame references", meta: ["FLUX 1.1 Pro Ultra", "12 frames"], status: "done", cost: 4.32, latency: "6.2s" } },
  { id: "n9", type: "wf", position: { x: 872, y: 296 }, data: { kind: "condition", title: "Scene complexity > 6?", subtitle: "Motion + character count heuristic", meta: ["router"], status: "done" } },
  { id: "n10", type: "wf", position: { x: 1090, y: 96 }, data: { kind: "provider", title: "Kling 2.1 Master", subtitle: "Cinematic route · primary video engine", meta: ["$0.42 / 5s", "142s p50"], status: "processing", cost: 22.4 } },
  { id: "n11", type: "wf", position: { x: 1090, y: 224 }, data: { kind: "provider", title: "Seedance 1.0 Pro", subtitle: "Cost-save route · B-roll & backgrounds", meta: ["$0.18 / 5s", "98s p50"], status: "done", cost: 6.2 } },
  { id: "n12", type: "wf", position: { x: 1308, y: 170 }, data: { kind: "agent", title: "Video Production Agent", subtitle: "Scene rendering · render queue management", meta: ["6 scenes", "retry ×1"], status: "processing", cost: 28.6, latency: "8m 09s" } },
  { id: "n13", type: "wf", position: { x: 1526, y: 44 }, data: { kind: "agent", title: "Voice Agent", subtitle: "Narration + language handling", meta: ["ElevenLabs v2"], status: "pending", cost: 2.6 } },
  { id: "n14", type: "wf", position: { x: 1526, y: 170 }, data: { kind: "agent", title: "Editing Agent", subtitle: "Assembly · subtitles · transitions · music", meta: ["Remotion", "FFmpeg"], status: "pending", cost: 1.4 } },
  { id: "n15", type: "wf", position: { x: 1744, y: 170 }, data: { kind: "agent", title: "Quality Control Agent", subtitle: "Six-dimension evaluation", meta: ["Claude 4.5 Opus"], status: "pending", cost: 0.36 } },
  { id: "n16", type: "wf", position: { x: 1962, y: 170 }, data: { kind: "condition", title: "Composite ≥ 88?", subtitle: "Release gate threshold", meta: ["6 checks"], status: "pending" } },
  { id: "n16b", type: "wf", position: { x: 1962, y: 322 }, data: { kind: "tool", title: "Regenerate scene", subtitle: "Single retry, then human escalation", meta: ["retry ×1"], status: "idle" } },
  { id: "n17", type: "wf", position: { x: 2180, y: 170 }, data: { kind: "approval", title: "Human release gate", subtitle: "Premium tier mandatory review", meta: ["Amara Reyes"], status: "pending" } },
  { id: "n18", type: "wf", position: { x: 2398, y: 170 }, data: { kind: "output", title: "Final export", subtitle: "Transcode · publish · asset library", meta: ["1080×1920", "H.264"], status: "pending", cost: 0.18 } },
];

const rawEdges: Edge[] = [
  { id: "e1", source: "n1", target: "n2", animated: true },
  { id: "e2", source: "n2", target: "n3", label: "valid", labelStyle: { fill: "#7f8ca6", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 } },
  { id: "e2b", source: "n2", target: "n2b", label: "invalid", labelStyle: { fill: "#fbbf24", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 }, style: { stroke: "#fbbf2455" } },
  { id: "e3", source: "n3", target: "n4" },
  { id: "e3b", source: "n3", target: "n5" },
  { id: "e4", source: "n4", target: "n6" },
  { id: "e5", source: "n5", target: "n7" },
  { id: "e6", source: "n6", target: "n8", label: "yes", labelStyle: { fill: "#34d399", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 } },
  { id: "e6b", source: "n6", target: "n4", label: "regenerate", labelStyle: { fill: "#fbbf24", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 }, style: { stroke: "#fbbf2455" }, type: "smoothstep" },
  { id: "e7", source: "n7", target: "n9" },
  { id: "e8", source: "n8", target: "n9" },
  { id: "e9", source: "n9", target: "n10", label: "complex", labelStyle: { fill: "#5a93ff", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 } },
  { id: "e9b", source: "n9", target: "n11", label: "simple", labelStyle: { fill: "#34d399", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 } },
  { id: "e10", source: "n10", target: "n12" },
  { id: "e11", source: "n11", target: "n12" },
  { id: "e12", source: "n12", target: "n13" },
  { id: "e12b", source: "n12", target: "n14" },
  { id: "e13", source: "n13", target: "n14" },
  { id: "e14", source: "n14", target: "n15" },
  { id: "e15", source: "n15", target: "n16" },
  { id: "e16", source: "n16", target: "n17", label: "pass", labelStyle: { fill: "#34d399", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 } },
  { id: "e16b", source: "n16", target: "n16b", label: "fail", labelStyle: { fill: "#fb7185", fontSize: 9 }, labelBgStyle: { fill: "#0f131c", fillOpacity: 0.9 }, style: { stroke: "#fb718555" } },
  { id: "e17", source: "n17", target: "n18" },
];

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/[0.06] px-4 py-2.5">
      {(Object.keys(kindMeta) as NodeKind[]).map((k) => (
        <span key={k} className="inline-flex items-center gap-1.5 text-[10px] text-white/45">
          <span className="flex h-4 w-4 items-center justify-center rounded text-[9px]" style={{ background: `${kindMeta[k].color}22`, color: kindMeta[k].color }}>
            {kindMeta[k].icon}
          </span>
          {kindMeta[k].label}
        </span>
      ))}
    </div>
  );
}

function Builder() {
  const [nodes, setNodes] = React.useState(rawNodes);
  const [sel, setSel] = React.useState<Node | null>(null);
  const [mode, setMode] = React.useState<"view" | "edit">("view");

  const onNodesChange = (changes: any) => {
    // minimal controlled change handling
    setNodes((ns) =>
      ns.map((n) => {
        const c = changes.find((x: any) => x.id === n.id && x.type === "position");
        return c ? { ...n, position: { x: n.position.x + c.position.x, y: n.position.y + c.position.y } } : n;
      }),
    );
  };

  const onNodeClick = (_: any, n: Node) => setSel(n);

  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-4">
      <Panel className="xl:col-span-3" padded={false}>
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <PanelHeader
            icon={<GitBranch className="h-4 w-4" />}
            title="30-second Instagram advertising video"
            subtitle="19 nodes · 8 AI employees · 5 providers · 3 conditional gates · 2 approval gates"
          />
          <div className="flex items-center gap-2">
            <Badge tone="blue" dot>{mode === "view" ? "Read-only" : "Edit mode"}</Badge>
            <Button size="sm" variant="outline" onClick={() => setMode(mode === "view" ? "edit" : "view")}>
              {mode === "view" ? "Enable editing" : "Lock"}
            </Button>
            <Button size="sm" variant="outline" icon={<Share2 className="h-3 w-3" />}>Share</Button>
            <Button size="sm" variant="primary" icon={<Save className="h-3 w-3" />}>Publish</Button>
          </div>
        </div>
        <div className="h-[560px] border-t border-white/[0.06]">
          <ReactFlow
            nodes={nodes}
            edges={rawEdges}
            onNodesChange={mode === "edit" ? onNodesChange : undefined}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.18 }}
            minZoom={0.25}
            maxZoom={1.6}
            proOptions={{ hideAttribution: true }}
            nodesDraggable={mode === "edit"}
            edgesFocusable
          >
            <Background variant={BackgroundVariant.Dots} gap={22} size={1} color="rgba(255,255,255,0.09)" />
            <Controls showInteractive={false} position="bottom-right" />
            <MiniMap
              pannable
              zoomable
              nodeColor={() => "#2a5fe0"}
              maskColor="rgba(6,7,11,0.78)"
              style={{ width: 150, height: 96 }}
            />
          </ReactFlow>
        </div>
        <Legend />
      </Panel>

      {/* inspector */}
      <div className="space-y-3">
        {sel ? (
          <Panel>
            <PanelHeader icon={<Settings2 className="h-4 w-4" />} title={sel.data.title as string} subtitle={kindMeta[(sel.data as unknown as WFData).kind].label} />
            <div className="mt-3 space-y-2">
              <p className="text-[11.5px] leading-relaxed text-white/55">{(sel.data as unknown as WFData).subtitle}</p>
              <div className="flex flex-wrap gap-1.5">
                {((sel.data as unknown as WFData).meta ?? []).map((m) => (
                  <Badge key={m} tone="slate">{m}</Badge>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-2.5">
                {[
                  { l: "Node ID", v: sel.id },
                  { l: "Status", v: (sel.data as unknown as WFData).status ?? "—" },
                  { l: "Cost", v: (sel.data as unknown as WFData).cost !== undefined ? `$${(sel.data as unknown as WFData).cost!.toFixed(2)}` : "—" },
                  { l: "Latency", v: (sel.data as unknown as WFData).latency ?? "—" },
                ].map((x) => (
                  <div key={x.l} className="rounded-lg border border-white/[0.06] bg-black/25 p-2">
                    <p className="text-[9.5px] text-white/32">{x.l}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-white/75">{x.v}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5 pt-1">
                <Button size="sm" variant="subtle" className="flex-1">Configure</Button>
                <Button size="sm" variant="outline" className="flex-1">Duplicate</Button>
              </div>
            </div>
          </Panel>
        ) : (
          <Panel>
            <PanelHeader icon={<CircleDot className="h-4 w-4" />} title="Node inspector" subtitle="Select a node in the canvas to inspect its configuration" />
            <div className="mt-3 rounded-lg border border-dashed border-white/[0.09] bg-black/15 px-3 py-8 text-center">
              <p className="text-[11.5px] text-white/45">No node selected</p>
              <p className="mt-1 text-[10px] text-white/30">Click any node on the canvas</p>
            </div>
          </Panel>
        )}

        <Panel padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader icon={<Timer className="h-4 w-4" />} title="Run statistics" subtitle="Last 184 executions of this workflow" />
          </div>
          <div className="space-y-2.5 px-4 pb-4">
            {[
              { l: "Success rate", v: "97.3%", p: 97.3, t: "emerald" as const },
              { l: "Mean duration", v: "23m 08s", p: 62, t: "blue" as const },
              { l: "Mean cost", v: "$18.42", p: 44, t: "amber" as const },
              { l: "Retry frequency", v: "1.4 / run", p: 28, t: "violet" as const },
              { l: "Human gate hit rate", v: "12.0%", p: 12, t: "rose" as const },
            ].map((s) => (
              <div key={s.l}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[11.5px] text-white/55">{s.l}</span>
                  <span className="text-[11.5px] font-semibold text-white/85 tnum">{s.v}</span>
                </div>
                <Progress value={s.p} tone={s.t} height="h-1" className="mt-1.5" />
              </div>
            ))}
          </div>
        </Panel>

        <Panel padded={false}>
          <div className="p-4 pb-3">
            <PanelHeader icon={<GitCommitHorizontal className="h-4 w-4" />} title="Version history" />
          </div>
          <div className="px-4 pb-4">
            {[
              { v: "v14", w: "2 h ago", n: "Routed simple scenes to Seedance" },
              { v: "v13", w: "Yesterday", n: "Lowered variant threshold to 85" },
              { v: "v12", w: "3 days ago", n: "Added audio loudness gate" },
              { v: "v11", w: "6 days ago", n: "Split render route by complexity" },
            ].map((v, i) => (
              <div key={v.v} className="flex gap-2.5">
                <div className="flex flex-col items-center">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.07] text-[8.5px] font-bold text-white/60">
                    {i + 1}
                  </span>
                  {i < 3 && <span className="mt-1 w-px flex-1 bg-white/[0.09]" />}
                </div>
                <div className="pb-2">
                  <p className="text-[11.5px] font-semibold text-white/80">{v.v}</p>
                  <p className="text-[10.5px] leading-snug text-white/45">{v.n}</p>
                  <p className="font-mono text-[9px] text-white/28">{v.w}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

export default function Workflows() {
  const t = useTranslations("pages.workflows");
  const [tab, setTab] = React.useState<"builder" | "library" | "runs">("builder");
  const [newOpen, setNewOpen] = React.useState(false);

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue">5 workflows</Badge>
            <Badge tone="emerald">3 published</Badge>
            <Badge tone="violet">822 total runs</Badge>
            <Badge tone="amber" dot>1 draft</Badge>
          </>
        }
        actions={
          <>
            <Button variant="outline" icon={<WorkflowIcon className="h-3.5 w-3.5" />} onClick={() => setTab("library")}>
              Templates
            </Button>
            <Button variant="primary" icon={<Plus className="h-3.5 w-3.5" />} onClick={() => setNewOpen(true)}>
              New workflow
            </Button>
          </>
        }
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        {([
          ["builder", "Canvas", <GitBranch className="h-3 w-3" key="1" />],
          ["library", "Workflow library", <WorkflowIcon className="h-3 w-3" key="2" />],
          ["runs", "Run history", <Timer className="h-3 w-3" key="3" />],
        ] as const).map(([k, l, icon]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition",
              tab === k ? "border-accent-500/50 bg-accent-500/[0.10] text-accent-300" : "border-white/[0.08] bg-black/25 text-white/50 hover:text-white/85",
            )}
          >
            {icon}
            {l}
          </button>
        ))}
        <Badge tone="slate" className="ml-auto">Prototype — drag nodes after enabling editing</Badge>
      </div>

      {tab === "builder" && (
        <ReactFlowProvider>
          <Builder />
        </ReactFlowProvider>
      )}

      {tab === "library" && (
        <TableShell>
          <thead>
            <tr>
              <Th>Workflow</Th>
              <Th>Status</Th>
              <Th align="right">Nodes</Th>
              <Th align="right">Runs</Th>
              <Th align="right">Success</Th>
              <Th align="right">Avg cost</Th>
              <Th>Last run</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {workflowTemplates.map((w) => (
              <tr key={w.id} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                <Td>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.05] text-accent-300">
                      <GitBranch className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-semibold text-white/85">{w.name}</span>
                  </div>
                </Td>
                <Td><Badge tone={w.status === "Published" ? "emerald" : w.status === "Draft" ? "amber" : "slate"}>{w.status}</Badge></Td>
                <Td className="text-right text-white/70 tnum">{w.nodes}</Td>
                <Td className="text-right text-white/70 tnum">{w.runs}</Td>
                <Td className="text-right text-white/80 tnum">{w.success}%</Td>
                <Td className="text-right font-mono text-[11px] text-white/70">{money(w.avgCost, 2)}</Td>
                <Td className="text-[11px] text-white/45">{w.lastRun}</Td>
                <Td className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="xs" variant="subtle">Open</Button>
                    <Button size="xs" variant="outline">Duplicate</Button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      )}

      {tab === "runs" && (
        <TableShell>
          <thead>
            <tr>
              <Th>Run</Th>
              <Th>Workflow</Th>
              <Th>Trigger</Th>
              <Th>Status</Th>
              <Th align="right">Duration</Th>
              <Th align="right">Cost</Th>
              <Th align="right">Retries</Th>
              <Th align="right">Human gate</Th>
              <Th>Started</Th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 14 }, (_, i) => {
              const w = workflowTemplates[i % workflowTemplates.length];
              const statuses = ["done", "done", "processing", "done", "error", "done"];
              const st = statuses[i % statuses.length];
              return (
                <tr key={i} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                  <Td className="font-mono text-[11px] text-white/60">RUN-{9400 + i}</Td>
                  <Td className="font-medium text-white/80">{w.name}</Td>
                  <Td className="text-white/50">{i % 3 === 0 ? "Manual" : i % 3 === 1 ? "Webhook" : "Schedule"}</Td>
                  <Td><StatusPill status={st} /></Td>
                  <Td className="text-right font-mono text-[11px] text-white/65">
                    {st === "processing" ? "—" : `${18 + i}m ${(i * 7) % 60}s`}
                  </Td>
                  <Td className="text-right font-mono text-[11px] text-white/75">{money(w.avgCost * (0.8 + (i % 5) * 0.1), 2)}</Td>
                  <Td className="text-right text-white/60 tnum">{i % 4}</Td>
                  <Td className="text-right tnum">{i % 8 === 0 ? "Yes" : "No"}</Td>
                  <Td className="text-[11px] text-white/45">{12 - Math.floor(i / 2)}:{((i * 13) % 60).toString().padStart(2, "0")} ago</Td>
                </tr>
              );
            })}
          </tbody>
        </TableShell>
      )}

      <Modal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        title="New workflow"
        subtitle="Start from a template or a blank canvas"
        icon={<Sparkles className="h-4 w-4" />}
        footer={
          <>
            <Button variant="ghost" onClick={() => setNewOpen(false)}>Cancel</Button>
            <Button variant="primary" icon={<Zap className="h-3.5 w-3.5" />} onClick={() => setNewOpen(false)}>
              Create canvas
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[...workflowTemplates, { id: "blank", name: "Blank canvas", nodes: 0, lastRun: "—", status: "Draft", runs: 0, success: 0, avgCost: 0 }].map((w) => (
            <button
              key={w.id}
              onClick={() => setNewOpen(false)}
              className="rounded-xl border border-white/[0.08] bg-black/20 p-3 text-left transition hover:border-accent-500/45 hover:bg-accent-500/[0.07]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold text-white/85">{w.name}</p>
                <Badge tone="slate">{w.nodes} nodes</Badge>
              </div>
              <p className="mt-1 text-[10.5px] text-white/40">
                {w.id === "blank" ? "Empty trigger node · drag agents from the palette" : `${w.runs} runs · ${w.success}% success · ${money(w.avgCost, 2)} avg`}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] text-white/35">
                <Bot className="h-3 w-3" /> agent nodes
                <Cpu className="ml-2 h-3 w-3" /> provider nodes
                <Split className="ml-2 h-3 w-3" /> conditionals
              </div>
            </button>
          ))}
        </div>
      </Modal>
    </>
  );
}
