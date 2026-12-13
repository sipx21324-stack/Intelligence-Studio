"use client";

import { useTranslations } from "next-intl";

import React from "react";
import { Clock, Download, Folder, Grid3x3, HardDrive, Image as ImageIcon, List, Play, Search, Share2, Trash2, Upload } from "lucide-react";
import { Badge, Button, Panel, PanelHeader, Progress, SearchInput, Segmented, Select } from "@/components/ui";
import { Grid, PageHeader } from "@/components/Page";
import { assets, assetFolders, money } from "@/data/mock";
import { cn } from "@/utils/cn";

const typeIcon: Record<string, string> = {
  Video: "▶",
  Image: "◧",
  Audio: "◍",
  Storyboard: "▤",
  Subtitle: "⌷",
};

export default function Assets() {
  const t = useTranslations("pages.assets");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [q, setQ] = React.useState("");
  const [folder, setFolder] = React.useState("All assets");
  const [sort, setSort] = React.useState("Newest");

  const list = assets.filter(
    (a) => a.name.toLowerCase().includes(q.toLowerCase()) || a.project.toLowerCase().includes(q.toLowerCase()),
  );

  const totalSize = 482.6;

  return (
    <>
      <PageHeader
        title={t("header")}
        description={t("description")}
        meta={
          <>
            <Badge tone="blue">2,418 assets</Badge>
            <Badge tone="violet">482.6 GB</Badge>
            <Badge tone="emerald">412 video masters</Badge>
            <Badge tone="slate">Retention 12 months</Badge>
          </>
        }
        actions={
          <>
            <Segmented
              value={view}
              onChange={setView}
              options={[
                { value: "grid", label: "Grid", icon: <Grid3x3 className="h-3 w-3" /> },
                { value: "list", label: "List", icon: <List className="h-3 w-3" /> },
              ]}
            />
            <Button variant="outline" icon={<Upload className="h-3.5 w-3.5" />}>Upload</Button>
            <Button variant="primary" icon={<Download className="h-3.5 w-3.5" />}>Export bundle</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
        {/* folders */}
        <div className="space-y-3">
          <Panel padded={false}>
            <div className="p-4 pb-2.5">
              <PanelHeader icon={<Folder className="h-4 w-4" />} title="Collections" />
            </div>
            <div className="space-y-0.5 px-2 pb-3">
              {assetFolders.map((f) => (
                <button
                  key={f.name}
                  onClick={() => setFolder(f.name)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition",
                    folder === f.name ? "bg-accent-500/[0.12] text-white" : "text-white/55 hover:bg-white/[0.05] hover:text-white/85",
                  )}
                >
                  <span className="text-[12px] opacity-60">{f.icon}</span>
                  <span className="flex-1 truncate text-[12px] font-medium">{f.name}</span>
                  <span className="text-[10px] text-white/32 tnum">{f.count.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel>
            <PanelHeader icon={<HardDrive className="h-4 w-4" />} title="Storage" subtitle="Enterprise object storage" />
            <div className="mt-3 space-y-3">
              {[
                { l: "Video masters", v: 286, c: "#5a93ff" },
                { l: "Images", v: 104, c: "#a78bfa" },
                { l: "Audio", v: 58, c: "#2dd4bf" },
                { l: "Documents", v: 34, c: "#fbbf24" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="flex items-baseline justify-between text-[11px]">
                    <span className="text-white/55">{s.l}</span>
                    <span className="font-semibold text-white/80 tnum">{s.v} GB</span>
                  </div>
                  <Progress value={(s.v / totalSize) * 100} tone="blue" height="h-1" className="mt-1.5" />
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2">
              <span className="text-[11px] text-white/50">Total</span>
              <span className="text-[12.5px] font-bold text-white tnum">{totalSize} GB</span>
            </div>
            <p className="mt-2 text-[10px] text-white/32">Quota 1 TB · 48.3% used · auto-archive at 12 months</p>
          </Panel>

          <Panel>
            <PanelHeader icon={<Clock className="h-4 w-4" />} title="Recently generated" />
            <div className="mt-3 space-y-2">
              {assets.slice(0, 5).map((a) => (
                <div key={a.id} className="flex items-center gap-2.5">
                  <span className="h-8 w-8 shrink-0 rounded-md" style={{ background: a.grad }} />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium text-white/75">{a.name}</p>
                    <p className="font-mono text-[9px] text-white/32">{a.when}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* main */}
        <div className="space-y-3 lg:col-span-3">
          <Panel>
            <div className="flex flex-wrap items-center gap-2">
              <SearchInput value={q} onChange={setQ} placeholder="Search assets, projects…" className="w-64" />
              <Select
                className="w-36"
                value={sort}
                onChange={setSort}
                options={[
                  { value: "Newest", label: "Newest first" },
                  { value: "Largest", label: "Largest first" },
                  { value: "Project", label: "By project" },
                ]}
              />
              <Badge tone="slate">{list.length} results</Badge>
              <Badge tone="blue" className="ml-auto">{folder}</Badge>
            </div>
          </Panel>

          {view === "grid" ? (
            <Grid cols={4}>
              {list.map((a, i) => (
                <Panel key={a.id} className="anim-in overflow-hidden" style={{ animationDelay: `${i * 25}ms` }}>
                  <div className="relative aspect-video" style={{ background: a.grad }}>
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity hover:opacity-100">
                      <div className="flex gap-1.5">
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 text-white backdrop-blur transition hover:bg-black/80">
                          {a.type === "Video" ? <Play className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
                        </button>
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 text-white backdrop-blur transition hover:bg-black/80">
                          <Download className="h-3.5 w-3.5" />
                        </button>
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 text-white backdrop-blur transition hover:bg-black/80">
                          <Share2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-semibold text-white/85">
                      {typeIcon[a.type]} {a.type}
                    </span>
                    {a.dur !== "—" && (
                      <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-white/85 tnum">{a.dur}</span>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="truncate font-mono text-[10.5px] text-white/75">{a.name}</p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="font-mono text-[9.5px] text-white/32">{a.id}</span>
                      <span className="text-[9.5px] text-white/45 tnum">{a.size}</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <Badge tone="slate">{a.project}</Badge>
                      <span className="text-[9px] text-white/28">{a.when}</span>
                    </div>
                  </div>
                </Panel>
              ))}
            </Grid>
          ) : (
            <Panel padded={false}>
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {["Asset", "Type", "Project", "Size", "Duration", "Resolution", "Created", ""].map((h) => (
                      <th key={h} className="border-b border-white/[0.07] px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {list.map((a) => (
                    <tr key={a.id} className="border-b border-white/[0.045] transition hover:bg-white/[0.03]">
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="h-7 w-7 shrink-0 rounded-md" style={{ background: a.grad }} />
                          <div className="min-w-0">
                            <p className="truncate font-mono text-[11.5px] text-white/80">{a.name}</p>
                            <p className="font-mono text-[9px] text-white/30">{a.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5"><Badge tone="slate">{a.type}</Badge></td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-white/55">{a.project}</td>
                      <td className="px-3 py-2.5 text-[11.5px] text-white/65 tnum">{a.size}</td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-white/55 tnum">{a.dur}</td>
                      <td className="px-3 py-2.5 font-mono text-[10.5px] text-white/45">{a.res}</td>
                      <td className="px-3 py-2.5 text-[11px] text-white/40">{a.when}</td>
                      <td className="px-3 py-2.5">
                        <div className="flex justify-end gap-1">
                          <Button size="xs" variant="subtle"><Download className="h-2.5 w-2.5" /></Button>
                          <Button size="xs" variant="ghost"><Trash2 className="h-2.5 w-2.5" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { l: "Assets created today", v: "148", i: ImageIcon, n: "+22% vs yesterday" },
              { l: "Total storage", v: "482.6 GB", i: HardDrive, n: "48.3% of quota" },
              { l: "Storage spend", v: money(312, 0), i: Upload, n: "object storage, 30d" },
            ].map((s) => (
              <Panel key={s.l} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.05] text-accent-300">
                  <s.i className="h-4 w-4" />
                </span>
                <div>
                  <p className="label-xs">{s.l}</p>
                  <p className="mt-1 text-[16px] font-bold text-white tnum">{s.v}</p>
                  <p className="text-[9.5px] text-white/32">{s.n}</p>
                </div>
              </Panel>
            ))}
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-white/[0.09] bg-black/15 px-4 py-6 text-center">
            <Search className="mx-auto h-4 w-4 text-white/25" />
            <p className="text-[11.5px] text-white/40">
              Need an asset that is not here? Regenerate any scene directly from the Production Studio — the new version is automatically versioned into this library.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
