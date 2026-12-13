"use client";

import { useTranslations } from "next-intl";

import React from "react";
import {
  Activity,
  AlertTriangle,
  BadgeCheck,
  Clock3,
  Cpu,
  KeyRound,
  Plug,
  RefreshCw,
  ShieldAlert,
  Timer,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  Badge,
  Button,
  Field,
  Modal,
  Panel,
  PanelHeader,
  Progress,
  SearchInput,
  Segmented,
  Select,
  StatusPill,
  TextInput,
  Th,
  Td,
  TableShell,
} from "@/components/ui";
import { Grid, PageHeader, DemoNotice } from "@/components/Page";
import { HBars, Lines } from "@/components/charts";
import { money, providers, providerCategories, type Provider } from "@/data/mock";
import { cn } from "@/utils/cn";
import { api } from "@/lib/api";

const catTone: Record<string, string> = {
  LLM: "blue",
  Image: "violet",
  Video: "amber",
  Audio: "teal",
  Editing: "rose",
};

function HealthStrip({ p }: { p: Provider }) {
  const color = p.status === "active" ? "#34d399" : p.status === "degraded" ? "#fbbf24" : p.status === "offline" ? "#64748b" : "#a78bfa";
  return (
    <div className="flex h-8 items-end gap-[2px]">
      {p.uptime.map((u, i) => (
        <div
          key={i}
          className="group relative flex-1 rounded-sm transition-all hover:opacity-100"
          style={{
            height: `${Math.max(14, (u / 100) * 100)}%`,
            background: u >= 99 ? color : u >= 95 ? "#fbbf24" : "#fb7185",
            opacity: u >= 99 ? 0.55 : 0.9,
          }}
          title={`${u}% · slot ${i + 1}`}
        />
      ))}
    </div>
  );
}

function ProviderCard({ p, onOpen }: { p: Provider; onOpen: () => void }) {
  const [testing, setTesting] = React.useState(false);
  const [result, setResult] = React.useState<null | "ok" | "warn">(null);

  const run = async () => {
    setTesting(true);
    setResult(null);
    try {
      const out = await api.testProvider(p.id);
      setResult(out.runtime.state === "live" || out.runtime.state === "configured" ? "ok" : "warn");
    } catch {
      setResult("warn");
    } finally {
      setTesting(false);
    }
  };

  return (
    <Panel className="group overflow-hidden transition-all duration-200 hover:border-white/[0.14]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
        style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
      />
      <div className="flex items-start gap-2.5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-[13px] font-bold"
          style={{ borderColor: `${p.color}44`, background: `${p.color}18`, color: p.color }}
        >
          {p.name.slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-[13px] font-semibold tracking-tight text-white">{p.name}</h3>
            <Badge tone={catTone[p.category]}>{p.category}</Badge>
          </div>
          <p className="mt-0.5 truncate font-mono text-[9.5px] text-white/32">{p.endpoint}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <StatusPill status={p.status} />
        <span className="flex items-center gap-1 text-[10px] text-white/35">
          <Clock3 className="h-2.5 w-2.5" />
          {p.lastCheck}
        </span>
        <span className="ml-auto font-mono text-[10px] text-white/40">{p.region}</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { l: "Success", v: `${p.success}%` },
          { l: "Latency", v: p.latency.avg },
          { l: "Models", v: `${p.models.length}` },
        ].map((m) => (
          <div key={m.l} className="rounded-lg border border-white/[0.06] bg-black/20 p-2 text-center">
            <p className="text-[12.5px] font-bold text-white tnum">{m.v}</p>
            <p className="mt-0.5 text-[9px] text-white/32">{m.l}</p>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-[9.5px]">
          <span className="text-white/35">30-day uptime</span>
          <span className="font-semibold text-white/60 tnum">{p.success}%</span>
        </div>
        <HealthStrip p={p} />
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.06] bg-black/20 px-2 py-1.5">
        <span className="text-[10px] text-white/40">{p.pricing.unit}</span>
        <span className="font-mono text-[10.5px] font-semibold text-white/75">{p.pricing.price}</span>
      </div>

      <div className="mt-2.5 flex items-center justify-between text-[10.5px]">
        <span className="text-white/40">Spend 30d</span>
        <span className="font-semibold text-white/80 tnum">{money(p.spend30d, 0)}</span>
      </div>

      {result && (
        <div
          className={cn(
            "anim-in mt-2.5 rounded-lg border px-2.5 py-1.5 text-[10.5px]",
            result === "ok"
              ? "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300/85"
              : "border-amber-500/25 bg-amber-500/[0.08] text-amber-300/85",
          )}
        >
          {result === "ok" ? "Handshake OK · auth valid · 200 in 412ms" : `Degraded response · ${p.latency.p95} p95 · retry advised`}
        </div>
      )}

      <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.06] pt-2.5">
        <Button size="sm" variant="subtle" className="flex-1" onClick={onOpen}>
          Configure
        </Button>
        <Button size="sm" variant="outline" className="flex-1" icon={testing ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Plug className="h-3 w-3" />} onClick={run} disabled={testing}>
          {testing ? "Testing…" : "Test"}
        </Button>
      </div>
    </Panel>
  );
}

function ProviderModal({ p, onClose }: { p: Provider | null; onClose: () => void }) {
  const [tab, setTab] = React.useState<"config" | "models" | "health">("config");
  const [testing, setTesting] = React.useState(false);
  const [log, setLog] = React.useState<string[]>([]);
  const [enabled, setEnabled] = React.useState(true);
  const [limit, setLimit] = React.useState("500");
  const [priority, setPriority] = React.useState("Primary");

  React.useEffect(() => {
    if (!testing || !p) return;
    let cancelled = false;
    setLog([`→ POST /api/providers/${p.id}/test`]);
    api
      .testProvider(p.id)
      .then((out) => {
        if (cancelled) return;
        setLog(out.log);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setLog((prev) => [...prev, `← ${err.message}`]);
      })
      .finally(() => {
        if (!cancelled) setTesting(false);
      });
    return () => {
      cancelled = true;
    };
  }, [testing, p]);

  if (!p) return null;

  return (
    <Modal
      open
      onClose={onClose}
      title={p.name}
      subtitle={`${p.category} provider · ${p.region} · ${p.authType}`}
      icon={<Cpu className="h-4 w-4" />}
      width="max-w-3xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Close</Button>
          <Button variant="outline" icon={<RefreshCw className="h-3.5 w-3.5" />} onClick={() => setTesting(true)} disabled={testing}>
            {testing ? "Testing…" : "Test connection"}
          </Button>
          <Button variant="primary" onClick={onClose}>Save changes</Button>
        </>
      }
    >
      <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { l: "Success rate", v: `${p.success}%`, i: BadgeCheck, t: "text-emerald-400" },
          { l: "Avg latency", v: p.latency.avg, i: Timer, t: "text-accent-300" },
          { l: "p95 latency", v: p.latency.p95, i: Activity, t: "text-violet-400" },
          { l: "Spend 30d", v: money(p.spend30d, 0), i: Wallet, t: "text-amber-400" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <span className={cn("flex h-5 w-5 items-center justify-center rounded", s.t)}>
              <s.i className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 text-[15px] font-bold text-white tnum">{s.v}</p>
            <p className="text-[9.5px] text-white/35">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex gap-1 border-b border-white/[0.07]">
        {([
          ["config", "Configuration"],
          ["models", `Models (${p.models.length})`],
          ["health", "Health & spend"],
        ] as const).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={cn(
              "relative px-3 pb-2.5 pt-1 text-[12px] font-semibold transition",
              tab === k ? "text-white" : "text-white/40 hover:text-white/70",
            )}
          >
            {l}
            {tab === k && <span className="absolute inset-x-2 -bottom-px h-px bg-accent-400" />}
          </button>
        ))}
      </div>

      {tab === "config" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Endpoint">
              <TextInput defaultValue={p.endpoint} />
            </Field>
            <Field label="Authentication">
              <TextInput defaultValue={p.authType} />
            </Field>
            <Field label="API key reference" hint="stored in vault — never displayed">
              <TextInput defaultValue="ganet/vault/••••••••••••••••••••" readOnly className="font-mono" />
            </Field>
            <Field label="Region">
              <Select
                value={p.region}
                onChange={() => {}}
                options={[{ value: p.region, label: p.region }, { value: "us-east-1", label: "us-east-1" }, { value: "eu-west-4", label: "eu-west-4" }]}
              />
            </Field>
            <Field label="Routing priority">
              <Select
                value={priority}
                onChange={setPriority}
                options={[
                  { value: "Primary", label: "Primary route" },
                  { value: "Secondary", label: "Secondary / fallback" },
                  { value: "Overflow", label: "Overflow only" },
                  { value: "Disabled", label: "Disabled" },
                ]}
              />
            </Field>
            <Field label="Spend cap / month">
              <TextInput value={limit} onChange={(e) => setLimit(e.target.value)} className="font-mono" />
            </Field>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2.5">
            <div>
              <p className="text-[12px] font-semibold text-white/85">Provider enabled</p>
              <p className="text-[10.5px] text-white/40">Disabling immediately halts all routed workloads</p>
            </div>
            <Button variant={enabled ? "subtle" : "outline"} size="sm" onClick={() => setEnabled(!enabled)}>
              {enabled ? "Enabled" : "Disabled"}
            </Button>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Operator notes</p>
            <p className="text-[11.5px] leading-relaxed text-white/55">{p.notes}</p>
          </div>

          {p.status === "degraded" && (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/[0.07] px-3 py-2.5">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <p className="text-[11.5px] leading-relaxed text-amber-200/75">
                This provider is currently degraded. Automatic fallback routing is active; new workloads are queued to the secondary provider after two failed attempts.
              </p>
            </div>
          )}
        </div>
      )}

      {tab === "models" && (
        <TableShell>
          <thead>
            <tr>
              <Th>Model</Th>
              <Th>Tier</Th>
              <Th align="right">Price</Th>
              <Th align="right">Context</Th>
              <Th align="right">Routing</Th>
            </tr>
          </thead>
          <tbody>
            {p.models.map((m, i) => (
              <tr key={m.name} className="border-b border-white/[0.045] transition hover:bg-white/[0.03]">
                <Td>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />
                    <span className="font-mono text-[11.5px] text-white/85">{m.name}</span>
                  </div>
                </Td>
                <Td><Badge tone={i === 0 ? "blue" : "slate"}>{m.tier}</Badge></Td>
                <Td className="text-right font-mono text-[11px] text-white/70">{m.price}</Td>
                <Td className="text-right font-mono text-[11px] text-white/55">{m.context ?? "—"}</Td>
                <Td className="text-right">
                  <Badge tone={i === 0 ? "emerald" : "slate"}>{i === 0 ? "Default" : "Available"}</Badge>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      )}

      {tab === "health" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="label-xs">12-slot uptime history</p>
              <span className="text-[11px] font-semibold text-white/70 tnum">{p.success}%</span>
            </div>
            <HealthStrip p={p} />
            <div className="mt-2 flex justify-between font-mono text-[9px] text-white/25">
              <span>-12h</span>
              <span>-6h</span>
              <span>now</span>
            </div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-2">Latency trend · last 12 hours</p>
            <Lines
              data={p.uptime.map((u, i) => ({ label: `${i}`, latency: Math.round(parseFloat(p.latency.avg) * (0.7 + (1 - u / 100) * 6)) }))}
              keys={["latency"]}
              colors={[p.color]}
              height={140}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
              <p className="label-xs mb-2">Call volume 30d</p>
              <p className="text-[20px] font-bold text-white tnum">{p.calls30d.toLocaleString()}</p>
              <Progress value={Math.min(100, p.calls30d / 1400)} tone="blue" className="mt-2" />
              <p className="mt-1.5 text-[10px] text-white/35">Peak 4,210 calls / hour</p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-black/25 p-3">
              <p className="label-xs mb-2">Attributed spend 30d</p>
              <p className="text-[20px] font-bold text-white tnum">{money(p.spend30d, 0)}</p>
              <Progress value={(p.spend30d / 26616) * 100} tone="amber" className="mt-2" />
              <p className="mt-1.5 text-[10px] text-white/35">
                {p.pricing.unit} · {p.pricing.price} · {p.pricing.note}
              </p>
            </div>
          </div>
          {(testing || log.length > 0) && (
            <div className="rounded-xl border border-white/[0.09] bg-black/50 p-3 font-mono text-[10.5px] leading-relaxed">
              {log.map((l, i) => (
                <p key={i} className={cn(l.startsWith("→") ? "text-accent-300" : l.startsWith("✓") ? "text-emerald-400" : "text-white/50")}>
                  {l}
                </p>
              ))}
              {testing && <p className="text-white/30">…</p>}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

export default function Providers() {
  const t = useTranslations("pages.providers");
  const [cat, setCat] = React.useState<"All" | Provider["category"]>("All");
  const [q, setQ] = React.useState("");
  const [sel, setSel] = React.useState<Provider | null>(null);
  const [view, setView] = React.useState<"grid" | "table">("grid");

  const list = providers.filter(
    (p) => (cat === "All" || p.category === cat) && (p.name.toLowerCase().includes(q.toLowerCase()) || p.models.some((m) => m.name.toLowerCase().includes(q.toLowerCase()))),
  );

  const totalSpend = providers.reduce((a, p) => a + p.spend30d, 0);
  const active = providers.filter((p) => p.status === "active").length;

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="emerald" dot>{active} operational</Badge>
            <Badge tone="amber">1 degraded</Badge>
            <Badge tone="slate">1 offline</Badge>
            <Badge tone="blue">{money(totalSpend, 0)} spend / 30d</Badge>
          </>
        }
        actions={
          <>
            <Segmented
              value={view}
              onChange={setView}
              options={[
                { value: "grid", label: "Cards" },
                { value: "table", label: "Table" },
              ]}
            />
            <Button variant="outline" icon={<ShieldAlert className="h-3.5 w-3.5" />}>Rotate keys</Button>
            <Button variant="primary" icon={<Plug className="h-3.5 w-3.5" />}>Add provider</Button>
          </>
        }
      />

      <DemoNotice>
        Prototype only. API credentials are stored in a referenced vault and are never rendered or transmitted through this interface. All connection states are simulated.
      </DemoNotice>

      {/* category summary */}
      <div className="mb-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {providerCategories.map((c) => (
          <button
            key={c.key}
            onClick={() => setCat(cat === c.key ? "All" : (c.key as Provider["category"]))}
            className={cn(
              "panel rounded-xl p-3 text-left transition-all duration-200 hover:border-white/[0.14]",
              cat === c.key && "border-accent-500/50 bg-accent-500/[0.07]",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.05] text-[12px] text-accent-300">
                {c.icon}
              </span>
              <Badge tone={catTone[c.key]}>{c.count}</Badge>
            </div>
            <p className="mt-2.5 text-[12.5px] font-semibold text-white/85">{c.label}</p>
            <p className="mt-0.5 text-[10px] text-white/35">{c.key} layer</p>
            <p className="mt-2 text-[15px] font-bold text-white tnum">{money(c.spend, 0)}</p>
            <p className="text-[9.5px] text-white/30">30-day spend</p>
          </button>
        ))}
      </div>

      {/* filters */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Segmented
          value={cat}
          onChange={(v) => setCat(v as never)}
          options={[
            { value: "All", label: `All (${providers.length})` },
            ...providerCategories.map((c) => ({ value: c.key, label: c.key })),
          ]}
        />
        <SearchInput value={q} onChange={setQ} placeholder="Filter providers or models…" className="w-56" />
        <Badge tone="slate" className="ml-auto">{list.length} of {providers.length} shown</Badge>
      </div>

      {view === "grid" ? (
        <Grid cols={4} className="2xl:grid-cols-4">
          {list.map((p, i) => (
            <div key={p.id} className="anim-in" style={{ animationDelay: `${i * 25}ms` }}>
              <ProviderCard p={p} onOpen={() => setSel(p)} />
            </div>
          ))}
        </Grid>
      ) : (
        <TableShell>
          <thead>
            <tr>
              <Th sortable>Provider</Th>
              <Th>Category</Th>
              <Th>Status</Th>
              <Th align="right">Models</Th>
              <Th align="right">Success</Th>
              <Th align="right">Avg latency</Th>
              <Th align="right">p95</Th>
              <Th align="right">Calls 30d</Th>
              <Th align="right">Spend 30d</Th>
              <Th>Last check</Th>
              <Th>Uptime</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id} className="cursor-pointer border-b border-white/[0.045] transition hover:bg-white/[0.03]" onClick={() => setSel(p)}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-[10.5px] font-bold"
                      style={{ background: `${p.color}1a`, color: p.color }}
                    >
                      {p.name.slice(0, 2)}
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-white/85">{p.name}</p>
                      <p className="font-mono text-[9.5px] text-white/32">{p.endpoint}</p>
                    </div>
                  </div>
                </Td>
                <Td><Badge tone={catTone[p.category]}>{p.category}</Badge></Td>
                <Td><StatusPill status={p.status} /></Td>
                <Td className="text-right text-white/70 tnum">{p.models.length}</Td>
                <Td className="text-right text-white/80 tnum">{p.success}%</Td>
                <Td className="text-right font-mono text-[11px] text-white/65">{p.latency.avg}</Td>
                <Td className="text-right font-mono text-[11px] text-white/50">{p.latency.p95}</Td>
                <Td className="text-right text-white/70 tnum">{p.calls30d.toLocaleString()}</Td>
                <Td className="text-right font-semibold text-white/85 tnum">{money(p.spend30d, 0)}</Td>
                <Td className="text-[11px] text-white/45">{p.lastCheck}</Td>
                <Td><div className="w-20"><HealthStrip p={p} /></div></Td>
                <Td className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="xs" variant="subtle">Configure</Button>
                    <Button size="xs" variant="outline">Test</Button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      )}

      {/* spend analytics */}
      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader
            icon={<TrendingUp className="h-4 w-4" />}
            title="Provider spend ranking"
            subtitle="30-day attributed spend by provider — video generation dominates at 63.6% of total"
          />
          <HBars
            data={[...providers].sort((a, b) => b.spend30d - a.spend30d).slice(0, 12).map((p) => ({ name: p.name, value: p.spend30d, color: p.color }))}
            height={280}
            money
          />
        </Panel>
        <Panel>
          <PanelHeader
            icon={<KeyRound className="h-4 w-4" />}
            title="Routing health"
            subtitle="Success rate vs. latency across the top video + image routes"
          />
          <div className="mt-3 space-y-2.5">
            {providers.filter((p) => ["Video", "Image"].includes(p.category)).map((p) => (
              <div key={p.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] text-white/60">{p.name}</span>
                  <span className="font-mono text-[10.5px] text-white/50">{p.latency.avg}</span>
                </div>
                <Progress value={p.success} tone={p.success > 98 ? "emerald" : p.success > 95 ? "amber" : "rose"} height="h-1" />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-white/[0.07] bg-black/25 p-3">
            <p className="label-xs mb-1.5">Auto-fallback policy</p>
            <p className="text-[11px] leading-relaxed text-white/50">
              On 429/5xx, requests retry twice on-route then reroute to the cheapest healthy provider in the same layer. Failures are recorded against the source model in the benchmark lab.
            </p>
          </div>
        </Panel>
      </div>

      <ProviderModal p={sel} onClose={() => setSel(null)} />
    </>
  );
}
