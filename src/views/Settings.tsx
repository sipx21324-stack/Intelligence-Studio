"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  Bell,
  Building2,
  Check,
  Coins,
  CreditCard,
  Globe,
  KeyRound,
  Lock,
  Palette,
  Server,
  Shield,
  User,
  Users,
  Workflow as WorkflowIcon,
} from "lucide-react";
import { Badge, Button, Field, Panel, PanelHeader, Progress, Select, TextArea, TextInput, Toggle, Th, Td, TableShell } from "@/components/ui";
import { PageHeader, DemoNotice } from "@/components/Page";
import { workspaces, currentUser } from "@/data/mock";
import { cn } from "@/utils/cn";
import { api } from "@/lib/api";

const tabs = [
  { key: "workspace", label: "Workspace", icon: Building2 },
  { key: "routing", label: "Model routing", icon: WorkflowIcon },
  { key: "budget", label: "Budgets & caps", icon: Coins },
  { key: "quality", label: "Quality policy", icon: Shield },
  { key: "team", label: "Team & access", icon: Users },
  { key: "keys", label: "API vault", icon: KeyRound },
  { key: "appearance", label: "Appearance", icon: Palette },
] as const;

type TabKey = (typeof tabs)[number]["key"];

function ToggleRow({ l, d, on, set }: { l: string; d: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/[0.05] py-2.5 last:border-0">
      <div className="min-w-0">
        <p className="text-[12px] font-medium text-white/80">{l}</p>
        <p className="mt-0.5 text-[10.5px] leading-snug text-white/38">{d}</p>
      </div>
      <Toggle on={on} onChange={set} />
    </div>
  );
}

function VaultPanel() {
  const [rows, setRows] = React.useState<{ id: string; name: string; layer: string; envKey: string; configured: boolean; status: string }[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    api
      .vault()
      .then((d) => setRows(d.references))
      .catch((err: Error) => setError(err.message));
  }, []);

  const ready = rows.filter((r) => r.configured).length;

  return (
    <>
      <DemoNotice>
        Keys stay on the server in `.env.local`. The UI only shows whether each provider is configured — never the secret.
      </DemoNotice>
      <Panel padded={false}>
        <div className="flex items-start justify-between gap-3 p-4 pb-3">
          <PanelHeader
            icon={<KeyRound className="h-4 w-4" />}
            title="API vault references"
            subtitle={`${ready} of ${rows.length || 23} env keys configured`}
          />
        </div>
        {error && (
          <p className="px-4 pb-3 text-[11px] text-rose-300">{error}</p>
        )}
        <TableShell className="rounded-t-none border-0 border-t border-b-0">
          <thead>
            <tr>
              <Th>Provider</Th>
              <Th>Layer</Th>
              <Th>Env key</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                <Td className="font-semibold text-white/85">{r.name}</Td>
                <Td><Badge tone="slate">{r.layer}</Badge></Td>
                <Td className="font-mono text-[10.5px] text-white/55">{r.envKey}</Td>
                <Td>
                  <Badge tone={r.configured ? "emerald" : "slate"}>{r.status}</Badge>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </Panel>
    </>
  );
}

export default function Settings() {
  const t = useTranslations("pages.settings");
  const [tab, setTab] = React.useState<TabKey>("workspace");
  const [name, setName] = React.useState(workspaces[0].name);
  const [autoRoute, setAutoRoute] = React.useState(true);
  const [costRoute, setCostRoute] = React.useState(true);
  const [cacheOn, setCacheOn] = React.useState(true);
  const [humanGate, setHumanGate] = React.useState(true);
  const [autoRegen, setAutoRegen] = React.useState(true);
  const [watermark, setWatermark] = React.useState(false);
  const [alerts, setAlerts] = React.useState({ budget: true, failure: true, qc: true, weekly: false });
  const [threshold, setThreshold] = React.useState("75");
  const [videoCap, setVideoCap] = React.useState("28000");
  const [imageCap, setImageCap] = React.useState("12000");

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue">Enterprise plan</Badge>
            <Badge tone="emerald">SOC 2 audit trail enabled</Badge>
            <Badge tone="violet">24 seats · 19 in use</Badge>
          </>
        }
        actions={<Button variant="primary">Save all changes</Button>}
      />

      <DemoNotice>
        This prototype does not persist configuration or connect to an authentication service. Every control is a local, front-end simulation.
      </DemoNotice>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
        {/* nav */}
        <Panel padded={false} className="h-fit lg:sticky lg:top-0">
          <div className="p-2">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium transition",
                  tab === t.key ? "bg-accent-500/[0.12] text-accent-300" : "text-white/50 hover:bg-white/[0.05] hover:text-white/85",
                )}
              >
                <t.icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            ))}
          </div>
        </Panel>

        {/* content */}
        <div className="space-y-3 lg:col-span-3">
          {tab === "workspace" && (
            <>
              <Panel>
                <PanelHeader icon={<Building2 className="h-4 w-4" />} title="Workspace" subtitle="Identity and regional defaults" />
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label="Workspace name"><TextInput value={name} onChange={(e) => setName(e.target.value)} /></Field>
                  <Field label="Plan">
                    <Select value="Enterprise" onChange={() => {}} options={[{ value: "Enterprise", label: "Enterprise" }, { value: "Scale", label: "Scale" }]} />
                  </Field>
                  <Field label="Default region">
                    <Select value="us-east-1" onChange={() => {}} options={[{ value: "us-east-1", label: "us-east-1 (N. Virginia)" }, { value: "eu-west-4", label: "eu-west-4 (Netherlands)" }]} />
                  </Field>
                  <Field label="Data residency">
                    <Select value="global" onChange={() => {}} options={[{ value: "global", label: "Global" }, { value: "eu", label: "EU only" }, { value: "us", label: "US only" }]} />
                  </Field>
                  <Field label="Default platform" className="sm:col-span-2">
                    <Select value="instagram" onChange={() => {}} options={[{ value: "instagram", label: "Instagram 9:16 · 1080×1920" }, { value: "youtube", label: "YouTube 16:9 · 1920×1080" }]} />
                  </Field>
                  <Field label="Brand guidelines" hint="injected into every agent prompt" className="sm:col-span-2">
                    <TextArea rows={4} defaultValue="Palette: navy #0B1B3B, electric blue #3B7DFF. Typography: Söhne / Inter. Voice: confident, evidence-led, no superlatives. Never use stock-photo aesthetic. End every asset with a 3-second kinetic CTA." />
                  </Field>
                </div>
              </Panel>
              <Panel>
                <PanelHeader icon={<Globe className="h-4 w-4" />} title="Connected destinations" subtitle="Where completed deliverables are published" />
                <div className="mt-3 space-y-2">
                  {[
                    { n: "Meta Business Suite", s: "Connected", d: "Instagram + Facebook feeds" },
                    { n: "YouTube Content API", s: "Connected", d: "Long-form + Shorts" },
                    { n: "TikTok Business", s: "Connected", d: "9:16 auto-publish" },
                    { n: "Brand asset portal (S3)", s: "Connected", d: "Master archive" },
                    { n: "HubSpot Marketing", s: "Not connected", d: "Email embeds" },
                  ].map((c) => (
                    <div key={c.n} className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2.5">
                      <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg", c.s === "Connected" ? "bg-emerald-500/15 text-emerald-400" : "bg-white/[0.06] text-white/35")}>
                        <Server className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-semibold text-white/85">{c.n}</p>
                        <p className="text-[10.5px] text-white/38">{c.d}</p>
                      </div>
                      <Badge tone={c.s === "Connected" ? "emerald" : "slate"}>{c.s}</Badge>
                      <Button size="xs" variant="outline">{c.s === "Connected" ? "Manage" : "Connect"}</Button>
                    </div>
                  ))}
                </div>
              </Panel>
            </>
          )}

          {tab === "routing" && (
            <>
              <Panel>
                <PanelHeader icon={<WorkflowIcon className="h-4 w-4" />} title="Model routing policy" subtitle="Deterministic rules that decide which provider handles each production step" />
                <div className="mt-4 space-y-3">
                  <ToggleRow l="Automatic model routing" d="Select the highest-scored model per step from the Model Benchmark Lab" on={autoRoute} set={setAutoRoute} />
                  <ToggleRow l="Cost-optimised routing" d="Route simple scenes to the cheapest healthy provider in the same layer" on={costRoute} set={setCostRoute} />
                  <ToggleRow l="Prompt caching" d="Cache static prompt prefixes across agents (−38% LLM spend observed)" on={cacheOn} set={setCacheOn} />
                  <ToggleRow l="Fallback on provider failure" d="Two retries on-route, then reroute to next healthy provider" on={autoRegen} set={setAutoRegen} />
                </div>
              </Panel>
              <TableShell>
                <thead>
                  <tr>
                    <Th>Production step</Th>
                    <Th>Layer</Th>
                    <Th>Primary model</Th>
                    <Th>Fallback</Th>
                    <Th align="right">Weight</Th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Strategy & brief", "LLM", "Claude 4.5 Sonnet", "Gemini 2.5 Pro", "30"],
                    ["Script generation", "LLM", "GPT-5.1", "Claude 4.5 Sonnet", "22"],
                    ["Storyboard", "LLM + Image", "Gemini 2.5 Pro", "FLUX Kontext Max", "14"],
                    ["Image generation", "Image", "FLUX 1.1 Pro Ultra", "Imagen 5 Ultra", "18"],
                    ["Video generation", "Video", "Kling 2.1 Master", "Gen-4 Turbo", "26"],
                    ["B-roll scenes", "Video", "Seedance 1.0 Pro", "Seedance 1.0 Lite", "10"],
                    ["Voiceover", "Audio", "ElevenLabs Multilingual v2", "Chirp 3 HD", "12"],
                    ["Editing & assembly", "Editing", "Remotion 4.0 Lambda", "Shotstack Edit API", "8"],
                    ["Quality evaluation", "LLM", "Claude 4.5 Opus (router)", "GPT-5.1", "12"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                      <Td className="font-semibold text-white/85">{r[0]}</Td>
                      <Td><Badge tone="slate">{r[1]}</Badge></Td>
                      <Td className="font-mono text-[11px] text-white/75">{r[2]}</Td>
                      <Td className="font-mono text-[11px] text-white/45">{r[3]}</Td>
                      <Td className="text-right tnum text-white/60">{r[4]}%</Td>
                    </tr>
                  ))}
                </tbody>
              </TableShell>
            </>
          )}

          {tab === "budget" && (
            <>
              <Panel>
                <PanelHeader icon={<Coins className="h-4 w-4" />} title="Monthly budget" subtitle="Hard caps enforced at the request layer" />
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label="Monthly cap"><TextInput defaultValue="56000" className="font-mono" /></Field>
                  <Field label="Alert threshold" hint={`at ${threshold}%`}>
                    <Select value={threshold} onChange={setThreshold} options={[50, 60, 70, 75, 80, 90].map((v) => ({ value: String(v), label: `${v}% of cap` }))} />
                  </Field>
                  <Field label="Video generation cap"><TextInput value={videoCap} onChange={(e) => setVideoCap(e.target.value)} className="font-mono" /></Field>
                  <Field label="Image generation cap"><TextInput value={imageCap} onChange={(e) => setImageCap(e.target.value)} className="font-mono" /></Field>
                  <Field label="Per-production hard limit"><TextInput defaultValue="250.00" className="font-mono" /></Field>
                  <Field label="Per-task agent limit"><TextInput defaultValue="12.00" className="font-mono" /></Field>
                </div>
                <div className="mt-4 rounded-lg border border-white/[0.07] bg-black/25 p-3">
                  <p className="label-xs mb-2">Current cycle</p>
                  <Progress value={74.8} tone="amber" />
                  <div className="mt-2 flex justify-between text-[11px] text-white/50 tnum">
                    <span>$41,860 consumed</span>
                    <span>$14,140 remaining</span>
                    <span>8 days left</span>
                  </div>
                </div>
              </Panel>
              <Panel>
                <PanelHeader icon={<Bell className="h-4 w-4" />} title="Budget alerts" />
                <div className="mt-2">
                  <ToggleRow l="Budget threshold alerts" d="Notify workspace owners when consumption crosses the threshold" on={alerts.budget} set={(v) => setAlerts({ ...alerts, budget: v })} />
                  <ToggleRow l="Provider failure alerts" d="Immediate notification on degraded or offline provider states" on={alerts.failure} set={(v) => setAlerts({ ...alerts, failure: v })} />
                  <ToggleRow l="Quality gate rejections" d="Notify when the QC agent rejects a deliverable" on={alerts.qc} set={(v) => setAlerts({ ...alerts, qc: v })} />
                  <ToggleRow l="Weekly digest" d="Monday 07:00 UTC summary email to all production leads" on={alerts.weekly} set={(v) => setAlerts({ ...alerts, weekly: v })} />
                </div>
              </Panel>
            </>
          )}

          {tab === "quality" && (
            <Panel>
              <PanelHeader icon={<Shield className="h-4 w-4" />} title="Quality gate policy" subtitle="Enforced by the Quality Control Agent before any release" />
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { l: "Composite threshold", v: "88.0" },
                    { l: "Palette ΔE tolerance", v: "4.0" },
                    { l: "Subtitle sync", v: "±120ms" },
                    { l: "Audio loudness", v: "−14 LUFS" },
                    { l: "Transcription conf.", v: "96%" },
                    { l: "Auto-regeneration", v: "1 attempt" },
                  ].map((p) => (
                    <Field key={p.l} label={p.l}><TextInput defaultValue={p.v} className="font-mono" /></Field>
                  ))}
                </div>
                <div className="border-t border-white/[0.07] pt-1">
                  <ToggleRow l="Human gate for Premium and Cinematic tiers" d="Mandatory reviewer approval before export" on={humanGate} set={setHumanGate} />
                  <ToggleRow l="Visible watermark on unreleased drafts" d="Applies a diagonal watermark until approved" on={watermark} set={setWatermark} />
                  <ToggleRow l="Escalate on second QC failure" d="Attach full agent audit trail to the human review" on={autoRegen} set={setAutoRegen} />
                </div>
              </div>
            </Panel>
          )}

          {tab === "team" && (
            <>
              <Panel padded={false}>
                <div className="flex items-start justify-between gap-3 p-4 pb-3">
                  <PanelHeader icon={<Users className="h-4 w-4" />} title="Team & access" subtitle="19 of 24 seats in use" />
                  <Button size="sm" variant="primary" icon={<User className="h-3 w-3" />}>Invite member</Button>
                </div>
                <TableShell className="rounded-t-none border-0 border-t border-b-0">
                  <thead>
                    <tr>
                      <Th>Member</Th>
                      <Th>Role</Th>
                      <Th>Scope</Th>
                      <Th>MFA</Th>
                      <Th>Last active</Th>
                      <Th align="right">Actions</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { n: currentUser.name, e: currentUser.email, r: "Owner", s: "All workspaces", mfa: true, t: "Now" },
                      { n: "Daniel Osei", e: "d.osei@ganet.ai", r: "Production lead", s: "Northwind", mfa: true, t: "12 min ago" },
                      { n: "Mia Lindqvist", e: "m.lindqvist@ganet.ai", r: "Brand reviewer", s: "Northwind", mfa: true, t: "1 h ago" },
                      { n: "Kenji Watanabe", e: "k.watanabe@ganet.ai", r: "Ops engineer", s: "Global", mfa: true, t: "3 h ago" },
                      { n: "Sofia Duarte", e: "s.duarte@ganet.ai", r: "Analyst", s: "Lumen Studios", mfa: false, t: "Yesterday" },
                    ].map((m) => (
                      <tr key={m.e} className="border-b border-white/[0.045] hover:bg-white/[0.03]">
                        <Td>
                          <p className="font-semibold text-white/85">{m.n}</p>
                          <p className="font-mono text-[9.5px] text-white/32">{m.e}</p>
                        </Td>
                        <Td><Badge tone={m.r === "Owner" ? "violet" : "slate"}>{m.r}</Badge></Td>
                        <Td className="text-white/55">{m.s}</Td>
                        <Td>{m.mfa ? <Badge tone="emerald">Enabled</Badge> : <Badge tone="amber">Missing</Badge>}</Td>
                        <Td className="text-[11px] text-white/45">{m.t}</Td>
                        <Td className="text-right"><Button size="xs" variant="outline">Manage</Button></Td>
                      </tr>
                    ))}
                  </tbody>
                </TableShell>
              </Panel>
              <Panel>
                <PanelHeader icon={<Lock className="h-4 w-4" />} title="Security" />
                <div className="mt-2">
                  <ToggleRow l="Enforce SSO (SAML 2.0)" d="Okta identity provider configured for this workspace" on={true} set={() => {}} />
                  <ToggleRow l="Require MFA for all members" d="Blocks seat access until enrolment is complete" on={true} set={() => {}} />
                  <ToggleRow l="Immutable audit log" d="Append-only log with 7-year retention" on={true} set={() => {}} />
                </div>
              </Panel>
            </>
          )}

          {tab === "keys" && <VaultPanel />}

          {tab === "appearance" && (
            <Panel>
              <PanelHeader icon={<Palette className="h-4 w-4" />} title="Appearance" subtitle="Interface density and accent preference" />
              <div className="mt-4 space-y-4">
                <div>
                  <p className="label-xs mb-2">Theme</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { n: "Midnight", c: "linear-gradient(135deg,#0a0c12,#12161f)", on: true },
                      { n: "Charcoal", c: "linear-gradient(135deg,#0f1115,#1a1d24)", on: false },
                      { n: "Deep navy", c: "linear-gradient(135deg,#060b18,#0d1428)", on: false },
                    ].map((t) => (
                      <button key={t.n} className={cn("relative rounded-xl border p-3 transition", t.on ? "border-accent-500/55" : "border-white/[0.08] hover:border-white/20")}>
                        <div className="h-10 rounded-lg" style={{ background: t.c }} />
                        <p className="mt-2 flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-white/75">
                          {t.on && <Check className="h-3 w-3 text-accent-400" />}
                          {t.n}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="label-xs mb-2">Accent</p>
                  <div className="flex gap-2">
                    {["#3b7dff", "#8b5cf6", "#2dd4bf", "#fbbf24", "#fb7185"].map((c, i) => (
                      <button
                        key={c}
                        className={cn("h-8 w-8 rounded-lg border-2 transition", i === 0 ? "border-white/70" : "border-transparent hover:border-white/25")}
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="label-xs mb-2">Density</p>
                  <div className="flex gap-1.5">
                    {["Compact", "Comfortable", "Spacious"].map((d, i) => (
                      <button
                        key={d}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition",
                          i === 1 ? "border-accent-500/50 bg-accent-500/[0.10] text-accent-300" : "border-white/[0.08] text-white/50 hover:text-white/85",
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2.5">
                  <CreditCard className="h-4 w-4 text-white/35" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-white/85">Billing</p>
                    <p className="text-[10.5px] text-white/40">Enterprise · annual · renews 1 Sep 2026 · {workspaces[0].seats} seats</p>
                  </div>
                  <Button size="xs" variant="outline">Manage billing</Button>
                </div>
              </div>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
