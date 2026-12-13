// ─────────────────────────────────────────────────────────────────────────────
// GANET AI — Demonstration dataset.
// All figures, providers, models and metrics below are fictional sample data
// used for prototype purposes only. No real API keys or live integrations.
// ─────────────────────────────────────────────────────────────────────────────

export type Status =
  | "active"
  | "idle"
  | "processing"
  | "offline"
  | "degraded"
  | "error"
  | "done"
  | "pending";

export const money = (v: number, digits = 0) =>
  `$${v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
export const compact = (v: number) =>
  v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k` : `${v}`;

/* ───────────────────────────── ORG / WORKSPACE ───────────────────────────── */

export const workspaces = [
  { id: "ws_north", name: "Northwind Retail Group", plan: "Enterprise", seats: 24, color: "#3b7dff" },
  { id: "ws_lumen", name: "Lumen Studios", plan: "Scale", seats: 11, color: "#8b5cf6" },
  { id: "ws_orbit", name: "Orbit Fitness Co.", plan: "Scale", seats: 8, color: "#2dd4bf" },
];

export const currentUser = {
  name: "Amara Reyes",
  role: "Head of Production Intelligence",
  email: "a.reyes@ganet.ai",
  initials: "AR",
};

/* ───────────────────────────── KPI HEADLINE ───────────────────────────── */

export type Kpi = {
  id: string;
  label: string;
  value: string;
  raw: number;
  delta: number;
  deltaLabel: string;
  hint: string;
  spark: number[];
  tone: "blue" | "violet" | "teal" | "amber" | "rose";
};

export const kpis: Kpi[] = [
  {
    id: "projects",
    label: "Production projects",
    value: "1,284",
    raw: 1284,
    delta: 12.4,
    deltaLabel: "vs last 30d",
    hint: "312 live · 842 delivered",
    spark: [18, 22, 19, 27, 31, 29, 36, 34, 41, 44, 42, 49],
    tone: "blue",
  },
  {
    id: "videos",
    label: "Videos generated",
    value: "4,371",
    raw: 4371,
    delta: 8.9,
    deltaLabel: "vs last 30d",
    hint: "96% render completion",
    spark: [40, 44, 41, 52, 58, 55, 63, 69, 66, 74, 79, 86],
    tone: "violet",
  },
  {
    id: "spend",
    label: "Total API spend",
    value: "$41,860",
    raw: 41860,
    delta: -6.2,
    deltaLabel: "vs last 30d",
    hint: "74% of monthly cap",
    spark: [60, 64, 71, 66, 62, 68, 59, 63, 57, 54, 52, 49],
    tone: "amber",
  },
  {
    id: "cost-video",
    label: "Cost / approved video",
    value: "$14.72",
    raw: 14.72,
    delta: -11.3,
    deltaLabel: "vs last 30d",
    hint: "Blended across all tiers",
    spark: [22, 21, 20, 21, 19, 18, 19, 17, 16, 16, 15, 15],
    tone: "teal",
  },
  {
    id: "quality",
    label: "Avg. quality score",
    value: "91.4",
    raw: 91.4,
    delta: 3.1,
    deltaLabel: "QC composite",
    hint: "Target ≥ 88.0",
    spark: [82, 84, 83, 86, 87, 88, 88, 89, 90, 90, 91, 91],
    tone: "blue",
  },
  {
    id: "uptime",
    label: "API success rate",
    value: "99.31%",
    raw: 99.31,
    delta: 0.42,
    deltaLabel: "7d rolling",
    hint: "18 retries auto-recovered",
    spark: [97, 98, 98, 99, 99, 98, 99, 99, 100, 99, 99, 99],
    tone: "teal",
  },
  {
    id: "employees",
    label: "Active AI employees",
    value: "6 / 8",
    raw: 6,
    delta: 0,
    deltaLabel: "2 idle",
    hint: "Strategy + QC saturated",
    spark: [5, 6, 6, 7, 7, 6, 6, 7, 8, 8, 7, 6],
    tone: "violet",
  },
  {
    id: "budget",
    label: "Monthly budget",
    value: "$56,000",
    raw: 56000,
    delta: 74.8,
    deltaLabel: "consumed",
    hint: "$14,140 remaining",
    spark: [10, 22, 31, 39, 47, 52, 58, 63, 66, 69, 72, 75],
    tone: "rose",
  },
];

/* ───────────────────────────── TIME SERIES ───────────────────────────── */

const day = (i: number) => {
  const d = new Date(2026, 1, 1 + i);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export const activitySeries = Array.from({ length: 28 }, (_, i) => {
  const base = 22 + Math.sin(i / 3.2) * 9 + i * 0.55;
  return {
    label: day(i),
    productions: Math.round(base),
    videos: Math.round(base * 2.7 + (i % 5) * 4),
    images: Math.round(base * 5.4 + (i % 3) * 11),
    voice: Math.round(base * 1.3),
    failed: Math.max(0, Math.round(Math.sin(i / 2.1) * 3 + 1)),
  };
});

export const spendSeries = Array.from({ length: 28 }, (_, i) => {
  const ramp = 1150 + i * 28;
  return {
    label: day(i),
    video: Math.round(ramp * 0.52 + (i % 4) * 60),
    image: Math.round(ramp * 0.19 + (i % 3) * 25),
    llm: Math.round(ramp * 0.16 + (i % 5) * 18),
    audio: Math.round(ramp * 0.09),
    editing: Math.round(ramp * 0.04),
  };
});

export const monthlyTrend = [
  { label: "Sep", cost: 24800, volume: 610, quality: 84.2, costPer: 40.6 },
  { label: "Oct", cost: 29400, volume: 742, quality: 85.9, costPer: 39.6 },
  { label: "Nov", cost: 33900, volume: 881, quality: 87.4, costPer: 38.5 },
  { label: "Dec", cost: 38200, volume: 1005, quality: 88.8, costPer: 38.0 },
  { label: "Jan", cost: 41500, volume: 1194, quality: 90.1, costPer: 34.8 },
  { label: "Feb", cost: 41860, volume: 1284, quality: 91.4, costPer: 32.6 },
];

export const providerDistribution = [
  { name: "Kling", value: 38.4, spend: 16076, color: "#3b7dff" },
  { name: "FLUX", value: 18.7, spend: 7828, color: "#8b5cf6" },
  { name: "ElevenLabs", value: 13.2, spend: 5525, color: "#2dd4bf" },
  { name: "Google Veo", value: 11.6, spend: 4856, color: "#fbbf24" },
  { name: "Runway", value: 8.3, spend: 3474, color: "#fb7185" },
  { name: "OpenAI", value: 5.9, spend: 2470, color: "#34d399" },
  { name: "Other", value: 3.9, spend: 1631, color: "#7f8ca6" },
];

export const statusOverview = [
  { name: "Delivered", value: 842, color: "#34d399" },
  { name: "In production", value: 186, color: "#3b7dff" },
  { name: "In review", value: 126, color: "#8b5cf6" },
  { name: "Queued", value: 98, color: "#7f8ca6" },
  { name: "Revisions", value: 21, color: "#fbbf24" },
  { name: "Failed", value: 11, color: "#fb7185" },
];

export const recentActivity = [
  { id: "a1", agent: "Video Production Agent", action: "Rendered 12 scenes", project: "PRJ-4821 · Aurora Sneaker Launch", status: "done" as Status, time: "2 min ago", cost: 38.4 },
  { id: "a2", agent: "Quality Control Agent", action: "Rejected deliverable — inconsistent brand palette", project: "PRJ-4802 · Holiday Bundle", status: "error" as Status, time: "9 min ago", cost: 1.2 },
  { id: "a3", agent: "Voice Agent", action: "Generated EN-GB narration (30s)", project: "PRJ-4799 · Fintech Explainer", status: "done" as Status, time: "14 min ago", cost: 4.1 },
  { id: "a4", agent: "Editing Agent", action: "Assembled final cut + subtitles", project: "PRJ-4787 · App Store Promo", status: "processing" as Status, time: "21 min ago", cost: 2.8 },
  { id: "a5", agent: "Strategy Agent", action: "Published creative brief v3", project: "PRJ-4781 · Q1 Wellness Series", status: "done" as Status, time: "36 min ago", cost: 0.62 },
  { id: "a6", agent: "Image Production Agent", action: "Retrying scene 4 (provider timeout)", project: "PRJ-4776 · Studio Backdrop", status: "processing" as Status, time: "41 min ago", cost: 1.9 },
  { id: "a7", agent: "Scriptwriter Agent", action: "Produced 5 script variants", project: "PRJ-4770 · Founder Story", status: "done" as Status, time: "58 min ago", cost: 0.94 },
  { id: "a8", agent: "Creative Director", action: "Approved storyboard for export", project: "PRJ-4765 · Winter Campaign", status: "done" as Status, time: "1 h ago", cost: 0.35 },
];

export const efficientModels = [
  { model: "Kling 2.1 Master", provider: "Kling", score: 94.2, cost: 6.4, latency: "142s", quality: "Cinematic", trend: +2.4 },
  { model: "FLUX 1.1 Pro Ultra", provider: "FLUX", score: 93.1, cost: 0.06, latency: "6.2s", quality: "Studio", trend: +1.1 },
  { model: "Gemini 2.5 Pro", provider: "Google Gemini", score: 92.6, cost: 0.018, latency: "2.4s", quality: "Reasoning", trend: +3.8 },
  { model: "ElevenLabs Multilingual v2", provider: "ElevenLabs", score: 91.8, cost: 0.31, latency: "3.1s", quality: "Voice", trend: +0.6 },
  { model: "Claude 4.5 Sonnet", provider: "Anthropic", score: 90.9, cost: 0.024, latency: "3.8s", quality: "Script", trend: -0.4 },
  { model: "Seedance 1.0 Pro", provider: "Seedance", score: 89.4, cost: 3.1, latency: "98s", quality: "Motion", trend: +4.2 },
];

/* ───────────────────────────── AI EMPLOYEES ───────────────────────────── */

export type Employee = {
  id: string;
  name: string;
  role: string;
  responsibilities: string[];
  status: Status;
  provider: string;
  model: string;
  hue: string;
  glyph: string;
  tasksToday: number;
  tasksTotal: number;
  success: number;
  avgQuality: number;
  avgLatency: string;
  costToday: number;
  costMonth: number;
  load: number;
  temperature: number;
  maxTokens: number;
  autonomy: "Supervised" | "Semi-autonomous" | "Autonomous";
  queue: number;
  history: { t: string; label: string; project: string; status: Status; cost: number }[];
  metrics: { label: string; value: number }[];
};

export const employees: Employee[] = [
  {
    id: "emp_strategy",
    name: "Strategy Agent",
    role: "Commercial strategy & creative briefing",
    responsibilities: ["Analyzes business goals", "Identifies target audiences", "Creates creative briefs"],
    status: "processing",
    provider: "Anthropic",
    model: "Claude 4.5 Sonnet",
    hue: "#3b7dff",
    glyph: "◈",
    tasksToday: 34,
    tasksTotal: 1284,
    success: 99.1,
    avgQuality: 93.2,
    avgLatency: "4.1s",
    costToday: 6.42,
    costMonth: 184.6,
    load: 78,
    temperature: 0.4,
    maxTokens: 8000,
    autonomy: "Supervised",
    queue: 3,
    history: [
      { t: "12:41", label: "Brief v3 approved", project: "PRJ-4781", status: "done", cost: 0.22 },
      { t: "11:08", label: "Audience segmentation run", project: "PRJ-4780", status: "done", cost: 0.34 },
      { t: "09:52", label: "Competitive scan (12 brands)", project: "PRJ-4775", status: "done", cost: 0.61 },
      { t: "08:30", label: "Escalated: missing brand guidelines", project: "PRJ-4768", status: "error", cost: 0.05 },
    ],
    metrics: [
      { label: "Brief acceptance", value: 94 },
      { label: "Goal alignment", value: 91 },
      { label: "Audience accuracy", value: 88 },
    ],
  },
  {
    id: "emp_script",
    name: "Scriptwriter Agent",
    role: "Ad scripts, storyboards, variants",
    responsibilities: ["Writes advertising scripts", "Creates storyboards", "Generates script variations"],
    status: "active",
    provider: "OpenAI",
    model: "GPT-5.1",
    hue: "#8b5cf6",
    glyph: "✎",
    tasksToday: 58,
    tasksTotal: 3120,
    success: 97.6,
    avgQuality: 90.8,
    avgLatency: "6.8s",
    costToday: 11.28,
    costMonth: 402.1,
    load: 54,
    temperature: 0.85,
    maxTokens: 16000,
    autonomy: "Semi-autonomous",
    queue: 7,
    history: [
      { t: "12:22", label: "5 hook variants generated", project: "PRJ-4821", status: "done", cost: 0.48 },
      { t: "11:47", label: "Storyboard beats mapped (6)", project: "PRJ-4819", status: "done", cost: 0.31 },
      { t: "10:15", label: "Revision round 2 (tone: bold)", project: "PRJ-4802", status: "processing", cost: 0.19 },
      { t: "09:04", label: "Rejected — claim not substantiated", project: "PRJ-4776", status: "error", cost: 0.12 },
    ],
    metrics: [
      { label: "Hook CTR lift", value: 87 },
      { label: "Structure adherence", value: 96 },
      { label: "Revision rate", value: 18 },
    ],
  },
  {
    id: "emp_director",
    name: "Creative Director",
    role: "Visual direction & style governance",
    responsibilities: ["Defines visual direction", "Selects creative styles", "Approves storyboards"],
    status: "idle",
    provider: "Google Gemini",
    model: "Gemini 2.5 Pro",
    hue: "#2dd4bf",
    glyph: "◉",
    tasksToday: 19,
    tasksTotal: 1108,
    success: 98.4,
    avgQuality: 94.6,
    avgLatency: "3.4s",
    costToday: 2.11,
    costMonth: 88.4,
    load: 22,
    temperature: 0.55,
    maxTokens: 12000,
    autonomy: "Supervised",
    queue: 0,
    history: [
      { t: "11:55", label: "Storyboard approved for export", project: "PRJ-4765", status: "done", cost: 0.12 },
      { t: "10:40", label: "Style locked: editorial minimal", project: "PRJ-4761", status: "done", cost: 0.18 },
      { t: "09:20", label: "Requested new moodboard set", project: "PRJ-4759", status: "done", cost: 0.09 },
    ],
    metrics: [
      { label: "Style consistency", value: 97 },
      { label: "Board approval rate", value: 92 },
      { label: "Rework triggered", value: 9 },
    ],
  },
  {
    id: "emp_image",
    name: "Image Production Agent",
    role: "Marketing & product imagery",
    responsibilities: ["Generates marketing images", "Creates product visuals", "Manages image revisions"],
    status: "active",
    provider: "FLUX",
    model: "FLUX 1.1 Pro Ultra",
    hue: "#fbbf24",
    glyph: "◧",
    tasksToday: 214,
    tasksTotal: 18420,
    success: 96.2,
    avgQuality: 89.4,
    avgLatency: "6.2s",
    costToday: 48.9,
    costMonth: 1622.0,
    load: 81,
    temperature: 0.7,
    maxTokens: 4000,
    autonomy: "Autonomous",
    queue: 24,
    history: [
      { t: "12:38", label: "Product hero set (8 renders)", project: "PRJ-4821", status: "done", cost: 0.48 },
      { t: "12:12", label: "Retry scene 4 — timeout", project: "PRJ-4776", status: "processing", cost: 0.12 },
      { t: "11:30", label: "Background removal batch (40)", project: "PRJ-4810", status: "done", cost: 0.4 },
      { t: "10:02", label: "Upscale to 4K (12 frames)", project: "PRJ-4808", status: "done", cost: 0.84 },
    ],
    metrics: [
      { label: "Prompt fidelity", value: 91 },
      { label: "Brand palette match", value: 88 },
      { label: "Retry rate", value: 7 },
    ],
  },
  {
    id: "emp_video",
    name: "Video Production Agent",
    role: "Scene rendering & model routing",
    responsibilities: ["Generates video scenes", "Selects video models", "Manages rendering jobs"],
    status: "processing",
    provider: "Kling",
    model: "Kling 2.1 Master",
    hue: "#fb7185",
    glyph: "▶",
    tasksToday: 41,
    tasksTotal: 4371,
    success: 94.8,
    avgQuality: 92.7,
    avgLatency: "142s",
    costToday: 214.4,
    costMonth: 8412.0,
    load: 92,
    temperature: 0.6,
    maxTokens: 4000,
    autonomy: "Semi-autonomous",
    queue: 11,
    history: [
      { t: "12:44", label: "Rendered 12 scenes (1080p)", project: "PRJ-4821", status: "done", cost: 38.4 },
      { t: "12:05", label: "Routed 4 scenes → Seedance (cost save)", project: "PRJ-4819", status: "done", cost: 12.4 },
      { t: "11:22", label: "Veo 3.1 test batch (2 scenes)", project: "BENCH-118", status: "done", cost: 6.8 },
      { t: "10:48", label: "Render failed — rate limit", project: "PRJ-4798", status: "error", cost: 0 },
    ],
    metrics: [
      { label: "Motion coherence", value: 90 },
      { label: "Render success", value: 95 },
      { label: "Cost per scene", value: 84 },
    ],
  },
  {
    id: "emp_voice",
    name: "Voice Agent",
    role: "Narration, dubs & voice styling",
    responsibilities: ["Generates voiceovers", "Manages languages", "Manages voice styles"],
    status: "active",
    provider: "ElevenLabs",
    model: "Multilingual v2",
    hue: "#34d399",
    glyph: "◍",
    tasksToday: 66,
    tasksTotal: 5210,
    success: 99.4,
    avgQuality: 93.9,
    avgLatency: "3.1s",
    costToday: 22.6,
    costMonth: 986.4,
    load: 47,
    temperature: 0.5,
    maxTokens: 4000,
    autonomy: "Autonomous",
    queue: 5,
    history: [
      { t: "12:30", label: "EN-GB narration 30s", project: "PRJ-4799", status: "done", cost: 1.1 },
      { t: "12:02", label: "ES-MX dub pass (6 lines)", project: "PRJ-4814", status: "done", cost: 1.4 },
      { t: "11:14", label: "Voice clone alignment QA", project: "PRJ-4806", status: "done", cost: 0.4 },
    ],
    metrics: [
      { label: "Pronunciation accuracy", value: 98 },
      { label: "Emotional range", value: 89 },
      { label: "Sync precision", value: 96 },
    ],
  },
  {
    id: "emp_edit",
    name: "Editing Agent",
    role: "Assembly, subtitles, transitions",
    responsibilities: ["Assembles video scenes", "Adds subtitles & transitions", "Adds music"],
    status: "active",
    provider: "Remotion",
    model: "Remotion 4.0 Lambda",
    hue: "#a78bfa",
    glyph: "⌗",
    tasksToday: 37,
    tasksTotal: 2860,
    success: 98.9,
    avgQuality: 91.2,
    avgLatency: "24s",
    costToday: 9.4,
    costMonth: 402.6,
    load: 44,
    temperature: 0.3,
    maxTokens: 4000,
    autonomy: "Autonomous",
    queue: 4,
    history: [
      { t: "12:20", label: "Final cut assembled + subs", project: "PRJ-4787", status: "processing", cost: 1.2 },
      { t: "11:35", label: "Vertical crop 9:16 export", project: "PRJ-4812", status: "done", cost: 0.4 },
      { t: "10:50", label: "Music bed swapped (license B)", project: "PRJ-4809", status: "done", cost: 0.2 },
    ],
    metrics: [
      { label: "Cut precision", value: 94 },
      { label: "Subtitle accuracy", value: 99 },
      { label: "Export success", value: 99 },
    ],
  },
  {
    id: "emp_qc",
    name: "Quality Control Agent",
    role: "Evaluation & release gating",
    responsibilities: ["Evaluates output quality", "Detects inconsistencies", "Approves or rejects deliverables"],
    status: "active",
    provider: "OpenRouter",
    model: "Claude 4.5 Opus (router)",
    hue: "#3b7dff",
    glyph: "✓",
    tasksToday: 78,
    tasksTotal: 4630,
    success: 99.7,
    avgQuality: 95.8,
    avgLatency: "5.6s",
    costToday: 18.2,
    costMonth: 731.9,
    load: 67,
    temperature: 0.2,
    maxTokens: 10000,
    autonomy: "Supervised",
    queue: 9,
    history: [
      { t: "12:46", label: "Rejected — palette drift scene 3", project: "PRJ-4802", status: "error", cost: 0.14 },
      { t: "12:18", label: "Approved — 6 checks passed", project: "PRJ-4821", status: "done", cost: 0.11 },
      { t: "11:44", label: "Escalated to human review", project: "PRJ-4794", status: "processing", cost: 0.08 },
      { t: "11:02", label: "Audio loudness normalised", project: "PRJ-4787", status: "done", cost: 0.06 },
    ],
    metrics: [
      { label: "Defect detection", value: 96 },
      { label: "False reject rate", value: 4 },
      { label: "Policy compliance", value: 99 },
    ],
  },
];

/* ───────────────────────────── PROVIDERS ───────────────────────────── */

export type ProviderCategory = "LLM" | "Image" | "Video" | "Audio" | "Editing";

export type Provider = {
  id: string;
  name: string;
  category: ProviderCategory;
  status: Status;
  authType: string;
  endpoint: string;
  region: string;
  models: { name: string; tier: string; price: string; context?: string }[];
  pricing: { unit: string; price: string; note: string };
  latency: { avg: string; p95: string };
  success: number;
  spend30d: number;
  calls30d: number;
  lastCheck: string;
  uptime: number[];
  notes: string;
  color: string;
};

export const providers: Provider[] = [
  {
    id: "p_openrouter",
    name: "OpenRouter",
    category: "LLM",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "openrouter.ganet.internal/v1",
    region: "us-east-1",
    models: [
      { name: "Claude 4.5 Opus", tier: "Frontier", price: "$15 / M in", context: "200K" },
      { name: "GPT-5.1", tier: "Frontier", price: "$10 / M in", context: "400K" },
      { name: "DeepSeek R2", tier: "Value", price: "$0.9 / M in", context: "128K" },
      { name: "Llama 4 Maverick", tier: "Open", price: "$0.6 / M in", context: "256K" },
    ],
    pricing: { unit: "Per token (routed)", price: "from $0.60 / M", note: "2% routing fee applied" },
    latency: { avg: "1.9s", p95: "5.4s" },
    success: 99.6,
    spend30d: 4210,
    calls30d: 68420,
    lastCheck: "38s ago",
    uptime: [100, 100, 99, 100, 100, 98, 100, 100, 100, 99, 100, 100],
    notes: "Primary fallback router for LLM tier. Auto-retry enabled on 429/5xx.",
    color: "#64748b",
  },
  {
    id: "p_openai",
    name: "OpenAI",
    category: "LLM",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.openai.com/v1",
    region: "us-east-1",
    models: [
      { name: "GPT-5.1", tier: "Frontier", price: "$10 / M in", context: "400K" },
      { name: "GPT-5.1 mini", tier: "Fast", price: "$1.1 / M in", context: "400K" },
      { name: "o4-mini", tier: "Reasoning", price: "$4 / M in", context: "200K" },
    ],
    pricing: { unit: "Per token", price: "from $1.10 / M", note: "Batch discount −50% on async" },
    latency: { avg: "2.6s", p95: "7.8s" },
    success: 99.8,
    spend30d: 2470,
    calls30d: 41230,
    lastCheck: "1m ago",
    uptime: [100, 99, 100, 100, 100, 100, 99, 100, 100, 100, 100, 100],
    notes: "Default model for Scriptwriter Agent.",
    color: "#34d399",
  },
  {
    id: "p_anthropic",
    name: "Anthropic",
    category: "LLM",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.anthropic.com/v1",
    region: "us-east-1",
    models: [
      { name: "Claude 4.5 Opus", tier: "Frontier", price: "$15 / M in", context: "200K" },
      { name: "Claude 4.5 Sonnet", tier: "Balanced", price: "$3 / M in", context: "200K" },
      { name: "Claude 4.5 Haiku", tier: "Fast", price: "$0.8 / M in", context: "200K" },
    ],
    pricing: { unit: "Per token", price: "from $0.80 / M", note: "Cache reads billed at 0.1×" },
    latency: { avg: "3.8s", p95: "9.2s" },
    success: 99.7,
    spend30d: 1980,
    calls30d: 28640,
    lastCheck: "24s ago",
    uptime: [100, 100, 100, 99, 100, 100, 100, 100, 99, 100, 100, 100],
    notes: "Strategy Agent primary. Prompt caching active (−38% spend).",
    color: "#fbbf24",
  },
  {
    id: "p_gemini",
    name: "Google Gemini",
    category: "LLM",
    status: "active",
    authType: "Service account · OAuth2",
    endpoint: "generativelanguage.googleapis.com",
    region: "europe-west4",
    models: [
      { name: "Gemini 2.5 Pro", tier: "Frontier", price: "$1.25 / M in", context: "1M" },
      { name: "Gemini 2.5 Flash", tier: "Fast", price: "$0.15 / M in", context: "1M" },
      { name: "Gemini 2.0 Flash-Lite", tier: "Value", price: "$0.07 / M in", context: "1M" },
    ],
    pricing: { unit: "Per token", price: "from $0.07 / M", note: "1M context cheapest in class" },
    latency: { avg: "2.4s", p95: "6.1s" },
    success: 99.4,
    spend30d: 1420,
    calls30d: 33980,
    lastCheck: "52s ago",
    uptime: [99, 100, 100, 100, 98, 100, 100, 100, 100, 99, 100, 100],
    notes: "Creative Director primary. Vision scoring used by QC Agent.",
    color: "#3b7dff",
  },
  {
    id: "p_deepseek",
    name: "DeepSeek",
    category: "LLM",
    status: "degraded",
    authType: "Bearer token · vault ref",
    endpoint: "api.deepseek.com/v1",
    region: "ap-southeast-1",
    models: [
      { name: "DeepSeek R2", tier: "Reasoning", price: "$0.9 / M in", context: "128K" },
      { name: "DeepSeek V3.2", tier: "Value", price: "$0.27 / M in", context: "128K" },
    ],
    pricing: { unit: "Per token", price: "from $0.27 / M", note: "Cheapest reasoning tier available" },
    latency: { avg: "5.1s", p95: "18.4s" },
    success: 96.8,
    spend30d: 340,
    calls30d: 12410,
    lastCheck: "4m ago",
    uptime: [100, 98, 96, 94, 97, 99, 96, 98, 95, 96, 97, 96],
    notes: "Intermittent 503s on ap-southeast-1. Routed to OpenRouter after 2 retries.",
    color: "#8b5cf6",
  },
  {
    id: "p_mistral",
    name: "Mistral",
    category: "LLM",
    status: "idle",
    authType: "Bearer token · vault ref",
    endpoint: "api.mistral.ai/v1",
    region: "eu-west-1",
    models: [
      { name: "Mistral Large 3", tier: "Balanced", price: "$2 / M in", context: "256K" },
      { name: "Mistral Small 3.2", tier: "Fast", price: "$0.1 / M in", context: "128K" },
    ],
    pricing: { unit: "Per token", price: "from $0.10 / M", note: "EU data residency enabled" },
    latency: { avg: "2.2s", p95: "5.9s" },
    success: 99.1,
    spend30d: 118,
    calls30d: 8240,
    lastCheck: "11m ago",
    uptime: [100, 100, 99, 100, 100, 100, 100, 99, 100, 100, 100, 100],
    notes: "EU-residency fallback; used for regulated accounts.",
    color: "#fb7185",
  },

  {
    id: "p_flux",
    name: "FLUX",
    category: "Image",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.bfl.ai/v1",
    region: "us-east-1",
    models: [
      { name: "FLUX 1.1 Pro Ultra", tier: "Studio", price: "$0.06 / image", },
      { name: "FLUX 1.1 Pro", tier: "Pro", price: "$0.04 / image" },
      { name: "FLUX Kontext Max", tier: "Edit", price: "$0.08 / image" },
    ],
    pricing: { unit: "Per image", price: "from $0.04", note: "Volume tier −18% above 50k/mo" },
    latency: { avg: "6.2s", p95: "14.8s" },
    success: 98.9,
    spend30d: 7828,
    calls30d: 128400,
    lastCheck: "12s ago",
    uptime: [100, 100, 99, 100, 100, 100, 99, 100, 100, 100, 99, 100],
    notes: "Highest-volume image provider. Brand-LoRA deployed for 3 accounts.",
    color: "#fbbf24",
  },
  {
    id: "p_openai_img",
    name: "OpenAI Images",
    category: "Image",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.openai.com/v1/images",
    region: "us-east-1",
    models: [
      { name: "GPT Image 2", tier: "Studio", price: "$0.19 / image" },
      { name: "GPT Image 2 mini", tier: "Fast", price: "$0.04 / image" },
    ],
    pricing: { unit: "Per image", price: "from $0.04", note: "Best-in-class text rendering" },
    latency: { avg: "11.4s", p95: "26.0s" },
    success: 99.2,
    spend30d: 1640,
    calls30d: 21480,
    lastCheck: "1m ago",
    uptime: [100, 100, 100, 99, 100, 100, 100, 100, 100, 100, 99, 100],
    notes: "Used where in-image typography is required.",
    color: "#34d399",
  },
  {
    id: "p_google_img",
    name: "Google",
    category: "Image",
    status: "active",
    authType: "Service account · OAuth2",
    endpoint: "aiplatform.googleapis.com",
    region: "europe-west4",
    models: [
      { name: "Imagen 5 Ultra", tier: "Studio", price: "$0.12 / image" },
      { name: "Imagen 5", tier: "Pro", price: "$0.05 / image" },
    ],
    pricing: { unit: "Per image", price: "from $0.05", note: "SynthID watermark applied" },
    latency: { avg: "8.1s", p95: "18.2s" },
    success: 98.4,
    spend30d: 980,
    calls30d: 16240,
    lastCheck: "2m ago",
    uptime: [100, 99, 100, 100, 100, 99, 100, 100, 100, 100, 100, 99],
    notes: "Preferred for EU-distribution assets (watermark compliance).",
    color: "#3b7dff",
  },
  {
    id: "p_fal",
    name: "fal.ai",
    category: "Image",
    status: "active",
    authType: "Key · queue token",
    endpoint: "fal.run/v1",
    region: "us-west-2",
    models: [
      { name: "FLUX LoRA custom", tier: "Custom", price: "$0.03 / image" },
      { name: "Realtime preview", tier: "Fast", price: "$0.01 / image" },
    ],
    pricing: { unit: "Per image", price: "from $0.01", note: "Cheapest realtime iteration path" },
    latency: { avg: "3.4s", p95: "8.2s" },
    success: 97.6,
    spend30d: 620,
    calls30d: 44120,
    lastCheck: "3m ago",
    uptime: [100, 99, 98, 100, 100, 99, 100, 100, 98, 100, 100, 100],
    notes: "Used for fast creative iteration before final render.",
    color: "#2dd4bf",
  },
  {
    id: "p_replicate",
    name: "Replicate",
    category: "Image",
    status: "offline",
    authType: "Bearer token · vault ref",
    endpoint: "api.replicate.com/v1",
    region: "us-east-1",
    models: [{ name: "SDXL Bridge", tier: "Legacy", price: "$0.02 / image" }],
    pricing: { unit: "Per image", price: "from $0.02", note: "Legacy only" },
    latency: { avg: "9.8s", p95: "31.4s" },
    success: 92.4,
    spend30d: 92,
    calls30d: 3120,
    lastCheck: "42m ago",
    uptime: [92, 88, 90, 84, 86, 92, 78, 81, 74, 68, 62, 58],
    notes: "Scheduled for decommission on Mar 15. No workloads routed.",
    color: "#7f8ca6",
  },

  {
    id: "p_kling",
    name: "Kling",
    category: "Video",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.klingai.com/v1",
    region: "ap-northeast-1",
    models: [
      { name: "Kling 2.1 Master", tier: "Cinematic", price: "$0.42 / 5s" },
      { name: "Kling 2.1 Pro", tier: "Premium", price: "$0.28 / 5s" },
      { name: "Kling 1.6 Standard", tier: "Economy", price: "$0.09 / 5s" },
    ],
    pricing: { unit: "Per 5s clip", price: "from $0.09", note: "Best motion coherence / $ in lab" },
    latency: { avg: "142s", p95: "310s" },
    success: 96.4,
    spend30d: 16076,
    calls30d: 38420,
    lastCheck: "8s ago",
    uptime: [100, 100, 99, 100, 100, 98, 100, 100, 99, 100, 100, 100],
    notes: "Primary video engine. 74% of all video spend.",
    color: "#3b7dff",
  },
  {
    id: "p_veo",
    name: "Google Veo",
    category: "Video",
    status: "active",
    authType: "Service account · OAuth2",
    endpoint: "aiplatform.googleapis.com/veo",
    region: "us-central1",
    models: [
      { name: "Veo 3.1", tier: "Cinematic", price: "$0.75 / 8s" },
      { name: "Veo 3.1 Fast", tier: "Premium", price: "$0.32 / 8s" },
    ],
    pricing: { unit: "Per 8s clip", price: "from $0.32", note: "Native audio generation included" },
    latency: { avg: "186s", p95: "402s" },
    success: 95.8,
    spend30d: 4856,
    calls30d: 11240,
    lastCheck: "31s ago",
    uptime: [100, 100, 100, 99, 100, 100, 99, 100, 100, 100, 100, 100],
    notes: "Selected when synchronous audio is required.",
    color: "#8b5cf6",
  },
  {
    id: "p_runway",
    name: "Runway",
    category: "Video",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.dev.runwayml.com/v1",
    region: "us-east-1",
    models: [
      { name: "Gen-4 Turbo", tier: "Premium", price: "$0.25 / 5s" },
      { name: "Gen-4", tier: "Cinematic", price: "$0.60 / 5s" },
    ],
    pricing: { unit: "Per 5s clip", price: "from $0.25", note: "Strong character consistency" },
    latency: { avg: "121s", p95: "286s" },
    success: 94.1,
    spend30d: 3474,
    calls30d: 9420,
    lastCheck: "1m ago",
    uptime: [100, 99, 100, 100, 97, 100, 99, 100, 98, 100, 100, 99],
    notes: "Character-locked scenes. Two rate-limit incidents this month.",
    color: "#fb7185",
  },
  {
    id: "p_seedance",
    name: "Seedance",
    category: "Video",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "seedance.ganet.internal/v1",
    region: "ap-southeast-1",
    models: [
      { name: "Seedance 1.0 Pro", tier: "Premium", price: "$0.18 / 5s" },
      { name: "Seedance 1.0 Lite", tier: "Economy", price: "$0.06 / 5s" },
    ],
    pricing: { unit: "Per 5s clip", price: "from $0.06", note: "Cost-saving route for B-roll" },
    latency: { avg: "98s", p95: "224s" },
    success: 97.2,
    spend30d: 2210,
    calls30d: 18640,
    lastCheck: "18s ago",
    uptime: [100, 100, 100, 99, 100, 100, 100, 100, 100, 99, 100, 100],
    notes: "Auto-routed for background & B-roll scenes (−54% vs Kling).",
    color: "#fbbf24",
  },

  {
    id: "p_11labs",
    name: "ElevenLabs",
    category: "Audio",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.elevenlabs.io/v1",
    region: "us-east-1",
    models: [
      { name: "Multilingual v2", tier: "Studio", price: "$0.30 / 1k chars" },
      { name: "Turbo v3", tier: "Fast", price: "$0.06 / 1k chars" },
      { name: "Voice Cloner", tier: "Custom", price: "$0.42 / 1k chars" },
    ],
    pricing: { unit: "Per 1k characters", price: "from $0.06", note: "29 languages supported" },
    latency: { avg: "3.1s", p95: "7.4s" },
    success: 99.6,
    spend30d: 5525,
    calls30d: 48210,
    lastCheck: "14s ago",
    uptime: [100, 100, 100, 100, 100, 99, 100, 100, 100, 100, 100, 100],
    notes: "Voice Agent primary. Cloned voices approved for 2 brands.",
    color: "#2dd4bf",
  },
  {
    id: "p_openai_audio",
    name: "OpenAI Audio",
    category: "Audio",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.openai.com/v1/audio",
    region: "us-east-1",
    models: [
      { name: "TTS-2 HD", tier: "Pro", price: "$0.12 / 1k chars" },
      { name: "Whisper 3", tier: "Transcribe", price: "$0.006 / min" },
    ],
    pricing: { unit: "Per 1k characters", price: "from $0.12", note: "Whisper used for QC transcripts" },
    latency: { avg: "2.2s", p95: "5.1s" },
    success: 99.5,
    spend30d: 480,
    calls30d: 21840,
    lastCheck: "46s ago",
    uptime: [100, 100, 100, 99, 100, 100, 100, 100, 100, 100, 99, 100],
    notes: "Subtitle generation source of truth.",
    color: "#34d399",
  },
  {
    id: "p_google_tts",
    name: "Google TTS",
    category: "Audio",
    status: "idle",
    authType: "Service account · OAuth2",
    endpoint: "texttospeech.googleapis.com",
    region: "europe-west4",
    models: [
      { name: "Chirp 3 HD", tier: "Pro", price: "$0.08 / 1k chars" },
      { name: "Studio Voices", tier: "Studio", price: "$0.16 / 1k chars" },
    ],
    pricing: { unit: "Per 1k characters", price: "from $0.08", note: "Best EU language coverage" },
    latency: { avg: "1.8s", p95: "4.2s" },
    success: 99.3,
    spend30d: 210,
    calls30d: 12420,
    lastCheck: "9m ago",
    uptime: [100, 100, 99, 100, 100, 100, 100, 100, 99, 100, 100, 100],
    notes: "Fallback when ElevenLabs quota is throttled.",
    color: "#3b7dff",
  },
  {
    id: "p_deepgram",
    name: "Deepgram",
    category: "Audio",
    status: "active",
    authType: "Bearer token · vault ref",
    endpoint: "api.deepgram.com/v1",
    region: "us-east-1",
    models: [
      { name: "Nova-4", tier: "Transcribe", price: "$0.0043 / min" },
      { name: "Nova-4 Sync", tier: "Realtime", price: "$0.0059 / min" },
    ],
    pricing: { unit: "Per minute", price: "from $0.0043", note: "Word-level timestamps for subs" },
    latency: { avg: "0.9s", p95: "2.4s" },
    success: 99.8,
    spend30d: 260,
    calls30d: 32410,
    lastCheck: "22s ago",
    uptime: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 99],
    notes: "Subtitle alignment + QC audio diarisation.",
    color: "#a78bfa",
  },

  {
    id: "p_ffmpeg",
    name: "FFmpeg",
    category: "Editing",
    status: "active",
    authType: "Internal compute · no key",
    endpoint: "ganet-infra/ffmpeg-7.1",
    region: "ganet-infra",
    models: [
      { name: "encode h264", tier: "Pipeline", price: "$0.0004 / min" },
      { name: "transcode vp9", tier: "Pipeline", price: "$0.0009 / min" },
    ],
    pricing: { unit: "Per compute minute", price: "from $0.0004", note: "Self-hosted GPU pool" },
    latency: { avg: "4.1s", p95: "11.8s" },
    success: 99.9,
    spend30d: 84,
    calls30d: 61240,
    lastCheck: "5s ago",
    uptime: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
    notes: "Base transcoding layer for all exports.",
    color: "#7f8ca6",
  },
  {
    id: "p_remotion",
    name: "Remotion",
    category: "Editing",
    status: "active",
    authType: "License key · vault ref",
    endpoint: "ganet-infra/remotion-4.0",
    region: "ganet-infra",
    models: [
      { name: "Lambda render", tier: "Pipeline", price: "$0.012 / render" },
      { name: "Motion templates", tier: "Library", price: "included" },
    ],
    pricing: { unit: "Per render", price: "from $0.012", note: "Programmatic motion graphics" },
    latency: { avg: "24s", p95: "68s" },
    success: 98.8,
    spend30d: 212,
    calls30d: 14820,
    lastCheck: "27s ago",
    uptime: [100, 100, 99, 100, 100, 100, 100, 99, 100, 100, 100, 100],
    notes: "Lower thirds, kinetic type, end cards.",
    color: "#a78bfa",
  },
  {
    id: "p_shotstack",
    name: "Shotstack",
    category: "Editing",
    status: "degraded",
    authType: "Bearer token · vault ref",
    endpoint: "api.shotstack.io/v1",
    region: "us-east-1",
    models: [{ name: "Edit API", tier: "Pipeline", price: "$0.02 / render" }],
    pricing: { unit: "Per render", price: "from $0.02", note: "Template-driven assembly" },
    latency: { avg: "38s", p95: "94s" },
    success: 95.2,
    spend30d: 96,
    calls30d: 4210,
    lastCheck: "17m ago",
    uptime: [100, 96, 94, 92, 95, 97, 93, 95, 91, 94, 95, 95],
    notes: "Elevated 5xx rate; vendor ticket #48210 open.",
    color: "#fbbf24",
  },
  {
    id: "p_creatomate",
    name: "Creatomate",
    category: "Editing",
    status: "idle",
    authType: "Bearer token · vault ref",
    endpoint: "api.creatomate.com/v1",
    region: "eu-west-1",
    models: [{ name: "Template render", tier: "Pipeline", price: "$0.018 / render" }],
    pricing: { unit: "Per render", price: "from $0.018", note: "Brand template library" },
    latency: { avg: "31s", p95: "72s" },
    success: 98.1,
    spend30d: 64,
    calls30d: 3140,
    lastCheck: "26m ago",
    uptime: [100, 100, 100, 99, 100, 100, 100, 100, 100, 100, 99, 100],
    notes: "Reserved for client-branded templates.",
    color: "#2dd4bf",
  },
];

export const providerCategories: { key: ProviderCategory; label: string; count: number; spend: number; icon: string }[] = [
  { key: "LLM", label: "Language models", count: 6, spend: 8138, icon: "◈" },
  { key: "Image", label: "Image generation", count: 5, spend: 11160, icon: "◧" },
  { key: "Video", label: "Video generation", count: 4, spend: 26616, icon: "▶" },
  { key: "Audio", label: "Speech & audio", count: 4, spend: 6475, icon: "◍" },
  { key: "Editing", label: "Editing & render", count: 4, spend: 456, icon: "⌗" },
];

/* ───────────────────────────── BENCHMARKS ───────────────────────────── */

export type BenchDimension =
  | "Quality"
  | "Instruction adherence"
  | "Creativity"
  | "Visual consistency"
  | "Audio quality"
  | "Latency"
  | "Cost efficiency"
  | "Reliability";

export type BenchModel = {
  id: string;
  name: string;
  provider: string;
  version: string;
  tier: string;
  scores: Record<string, number>;
  costPerRun: number;
  execTime: number;
  reliability: number;
  releaseNote: string;
  color: string;
};

const dimsLLM = ["Quality", "Instruction adherence", "Creativity", "Latency", "Cost efficiency", "Reliability"] as const;
const dimsVisual = ["Quality", "Instruction adherence", "Creativity", "Visual consistency", "Latency", "Cost efficiency", "Reliability"] as const;
const dimsAudio = ["Quality", "Audio quality", "Instruction adherence", "Latency", "Cost efficiency", "Reliability"] as const;
const dimsEdit = ["Quality", "Instruction adherence", "Visual consistency", "Latency", "Cost efficiency", "Reliability"] as const;

export const benchTabs = [
  { key: "llm", label: "LLM Benchmark", dims: dimsLLM, weights: { Quality: 30, "Instruction adherence": 22, Creativity: 14, Latency: 10, "Cost efficiency": 12, Reliability: 12 } as Record<string, number> },
  { key: "image", label: "Image Benchmark", dims: dimsVisual, weights: { Quality: 24, "Instruction adherence": 20, Creativity: 14, "Visual consistency": 18, Latency: 8, "Cost efficiency": 8, Reliability: 8 } as Record<string, number> },
  { key: "video", label: "Video Benchmark", dims: dimsVisual, weights: { Quality: 26, "Instruction adherence": 18, Creativity: 12, "Visual consistency": 20, Latency: 8, "Cost efficiency": 10, Reliability: 6 } as Record<string, number> },
  { key: "audio", label: "Audio Benchmark", dims: dimsAudio, weights: { Quality: 24, "Audio quality": 26, "Instruction adherence": 14, Latency: 10, "Cost efficiency": 14, Reliability: 12 } as Record<string, number> },
  { key: "editing", label: "Editing Benchmark", dims: dimsEdit, weights: { Quality: 26, "Instruction adherence": 16, "Visual consistency": 16, Latency: 12, "Cost efficiency": 18, Reliability: 12 } as Record<string, number> },
];

export const benchmarkModels: Record<string, BenchModel[]> = {
  llm: [
    mk("Gemini 2.5 Pro", "Google Gemini", "gemini-2.5-pro-0215", "Frontier", [94, 92, 90, 86, 88, 99], 0.018, 2.4, "#3b7dff", "Long-context brief analysis"),
    mk("Claude 4.5 Sonnet", "Anthropic", "claude-4.5-sonnet", "Balanced", [93, 95, 88, 82, 84, 99], 0.024, 3.8, "#fbbf24", "Best instruction adherence"),
    mk("GPT-5.1", "OpenAI", "gpt-5.1-0210", "Frontier", [92, 90, 93, 84, 82, 99], 0.031, 3.1, "#34d399", "Strongest creative copy"),
    mk("DeepSeek R2", "DeepSeek", "deepseek-r2-0201", "Value", [87, 85, 79, 62, 96, 93], 0.004, 5.1, "#8b5cf6", "Cheapest reasoning path"),
    mk("Mistral Large 3", "Mistral", "mistral-large-3", "Balanced", [85, 86, 80, 88, 90, 97], 0.012, 2.2, "#fb7185", "EU data residency"),
    mk("GPT-5.1 mini", "OpenAI", "gpt-5.1-mini", "Fast", [82, 81, 76, 94, 95, 99], 0.005, 1.3, "#2dd4bf", "High-throughput tier"),
  ],
  image: [
    mk("FLUX 1.1 Pro Ultra", "FLUX", "flux-1.1-pro-ultra", "Studio", [95, 92, 89, 94, 84, 90, 99], 0.06, 6.2, "#fbbf24", "Highest fidelity, best brand LoRA"),
    mk("GPT Image 2", "OpenAI Images", "gpt-image-2", "Studio", [92, 90, 88, 90, 68, 78, 99], 0.19, 11.4, "#34d399", "In-image typography leader"),
    mk("Imagen 5 Ultra", "Google", "imagen-5-ultra", "Studio", [91, 88, 86, 92, 74, 82, 98], 0.12, 8.1, "#3b7dff", "Photoreal skin & product"),
    mk("FLUX Kontext Max", "FLUX", "flux-kontext-max", "Edit", [89, 91, 82, 93, 86, 84, 98], 0.08, 7.0, "#fbbf24", "Best local edit control"),
    mk("FLUX LoRA custom (fal)", "fal.ai", "fal-flux-lora", "Custom", [86, 84, 81, 90, 95, 96, 96], 0.03, 3.4, "#2dd4bf", "Iteration path, brand-tuned"),
  ],
  video: [
    mk("Kling 2.1 Master", "Kling", "kling-2.1-master", "Cinematic", [96, 91, 88, 93, 62, 74, 96], 6.40, 142, "#3b7dff", "Best motion coherence overall"),
    mk("Veo 3.1", "Google Veo", "veo-3.1", "Cinematic", [94, 92, 90, 90, 54, 61, 95], 8.90, 186, "#8b5cf6", "Native audio, strongest physics"),
    mk("Gen-4", "Runway", "gen-4", "Cinematic", [91, 89, 86, 94, 64, 68, 94], 6.00, 121, "#fb7185", "Character consistency leader"),
    mk("Kling 2.1 Pro", "Kling", "kling-2.1-pro", "Premium", [89, 87, 84, 89, 72, 81, 97], 2.80, 118, "#3b7dff", "Balanced cost/quality"),
    mk("Gen-4 Turbo", "Runway", "gen-4-turbo", "Premium", [86, 84, 82, 88, 78, 79, 93], 2.50, 84, "#fb7185", "Fast draft iterations"),
    mk("Seedance 1.0 Pro", "Seedance", "seedance-1.0-pro", "Premium", [84, 82, 79, 85, 86, 90, 97], 1.80, 98, "#fbbf24", "Best cost efficiency"),
    mk("Seedance 1.0 Lite", "Seedance", "seedance-1.0-lite", "Economy", [76, 74, 70, 76, 94, 97, 96], 0.60, 61, "#fbbf24", "B-roll & background only"),
  ],
  audio: [
    mk("Multilingual v2", "ElevenLabs", "eleven-v2", "Studio", [96, 92, 90, 95, 84, 90, 99], 0.31, 3.1, "#2dd4bf", "Best emotional range"),
    mk("Voice Cloner", "ElevenLabs", "eleven-clone", "Custom", [94, 90, 86, 93, 74, 84, 98], 0.42, 4.6, "#2dd4bf", "Brand voice lock"),
    mk("Chirp 3 HD", "Google TTS", "chirp-3-hd", "Pro", [91, 89, 82, 90, 92, 92, 99], 0.14, 1.8, "#3b7dff", "Widest language coverage"),
    mk("TTS-2 HD", "OpenAI Audio", "tts-2-hd", "Pro", [90, 91, 84, 88, 94, 94, 99], 0.16, 2.2, "#34d399", "Crisp diction, fast"),
    mk("Turbo v3", "ElevenLabs", "eleven-turbo-3", "Fast", [85, 86, 78, 84, 96, 96, 99], 0.08, 1.1, "#2dd4bf", "Draft narration tier"),
  ],
  editing: [
    mk("Remotion 4.0 Lambda", "Remotion", "remotion-4-lambda", "Pipeline", [94, 93, 90, 92, 74, 86, 98], 0.012, 24, "#a78bfa", "Programmatic motion control"),
    mk("Edit API", "Shotstack", "shotstack-edit", "Pipeline", [87, 86, 80, 88, 62, 74, 95], 0.02, 38, "#fbbf24", "Template assembly, unstable"),
    mk("Template render", "Creatomate", "creatomate-tpl", "Pipeline", [86, 88, 79, 90, 68, 78, 98], 0.018, 31, "#2dd4bf", "Brand template library"),
    mk("encode h264", "FFmpeg", "ffmpeg-7.1", "Pipeline", [82, 84, 70, 86, 96, 98, 100], 0.0004, 4, "#7f8ca6", "Transcode backbone"),
  ],
};

function mk(
  name: string,
  provider: string,
  version: string,
  tier: string,
  scores: number[],
  costPerRun: number,
  execTime: number,
  color: string,
  releaseNote: string,
): BenchModel {
  return {
    id: version,
    name,
    provider,
    version,
    tier,
    scores: scores as unknown as Record<string, number>,
    costPerRun,
    execTime,
    reliability: scores[scores.length - 1],
    releaseNote,
    color,
  };
}

export const benchScenarios = [
  { id: "S-01", name: "30s product hero — smartphone", runs: 42, lastRun: "Feb 24, 09:12", difficulty: "Medium" },
  { id: "S-02", name: "60s founder narrative — B2B SaaS", runs: 28, lastRun: "Feb 23, 16:44", difficulty: "Hard" },
  { id: "S-03", name: "15s vertical hook — retail promo", runs: 61, lastRun: "Feb 25, 08:20", difficulty: "Easy" },
  { id: "S-04", name: "Multi-scene brand film — 4 scenes", runs: 19, lastRun: "Feb 21, 11:03", difficulty: "Hard" },
  { id: "S-05", name: "Multilingual dub — EN → ES / DE / JP", runs: 33, lastRun: "Feb 24, 14:31", difficulty: "Medium" },
  { id: "S-06", name: "Subtitle alignment stress test", runs: 24, lastRun: "Feb 20, 10:47", difficulty: "Medium" },
];

/* ───────────────────────────── COST INTELLIGENCE ───────────────────────────── */

export const tierCostTable = [
  { tier: "Economy", s30: "$1–5", s60: "$2–9", desc: "Fast models, 3 scenes, minimal retries", color: "#34d399" },
  { tier: "Professional", s30: "$5–20", s60: "$10–35", desc: "Pro models, 5 scenes, 1 retry budget", color: "#3b7dff" },
  { tier: "Premium", s30: "$20–60", s60: "$35–100", desc: "Premium video models, 6–8 scenes", color: "#8b5cf6" },
  { tier: "Cinematic", s30: "$60–150+", s60: "$100–250+", desc: "Frontier models, unlimited retries, QC loop", color: "#fbbf24" },
];

export const costCategories = [
  { key: "strategy", label: "Strategy & analysis", provider: "Anthropic", est: 0.42 },
  { key: "script", label: "Script generation", provider: "OpenAI", est: 0.68 },
  { key: "scriptrev", label: "Script revisions", provider: "OpenAI", est: 0.24 },
  { key: "storyboard", label: "Storyboard generation", provider: "Google Gemini", est: 0.55 },
  { key: "image", label: "Image generation", provider: "FLUX", est: 4.32 },
  { key: "video", label: "Video generation", provider: "Kling", est: 22.4 },
  { key: "voice", label: "Voiceover", provider: "ElevenLabs", est: 2.6 },
  { key: "music", label: "Music", provider: "ElevenLabs", est: 0.9 },
  { key: "editing", label: "Editing", provider: "Remotion", est: 1.4 },
  { key: "subtitles", label: "Subtitles", provider: "Deepgram", est: 0.18 },
  { key: "qc", label: "Quality evaluation", provider: "OpenRouter", est: 0.36 },
  { key: "retry", label: "Regeneration & retries", provider: "Mixed", est: 3.85 },
];

export const budgetUtilisation = [
  { label: "Video generation", cap: 28000, used: 21204, color: "#3b7dff" },
  { label: "Image generation", cap: 12000, used: 8412, color: "#8b5cf6" },
  { label: "Speech & audio", cap: 8000, used: 6230, color: "#2dd4bf" },
  { label: "Language models", cap: 9000, used: 6180, color: "#fbbf24" },
  { label: "Editing & render", cap: 3000, used: 642, color: "#a78bfa" },
];

export const projectProfitability = [
  { project: "Aurora Sneaker Launch", client: "Northwind", revenue: 14500, cost: 3184, videos: 64, margin: 78, tier: "Premium" },
  { project: "Holiday Bundle Blitz", client: "Northwind", revenue: 9800, cost: 2740, videos: 58, margin: 72, tier: "Professional" },
  { project: "Fintech Explainer Series", client: "Lumen", revenue: 22000, cost: 6180, videos: 42, margin: 72, tier: "Cinematic" },
  { project: "Q1 Wellness Series", client: "Orbit", revenue: 7400, cost: 1288, videos: 38, margin: 83, tier: "Economy" },
  { project: "App Store Promo", client: "Lumen", revenue: 5600, cost: 1932, videos: 26, margin: 66, tier: "Premium" },
  { project: "Winter Campaign", client: "Northwind", revenue: 12400, cost: 4210, videos: 71, margin: 66, tier: "Cinematic" },
  { project: "Founder Story", client: "Orbit", revenue: 4200, cost: 980, videos: 22, margin: 77, tier: "Professional" },
];

export const estimatedVsActual = [
  { label: "W01", est: 8200, act: 9100 },
  { label: "W02", est: 8600, act: 8400 },
  { label: "W03", est: 9100, act: 10400 },
  { label: "W04", est: 9400, act: 8900 },
  { label: "W05", est: 9900, act: 10100 },
  { label: "W06", est: 10400, act: 11200 },
  { label: "W07", est: 10900, act: 9860 },
  { label: "W08", est: 11400, act: 10940 },
];

/* ───────────────────────────── PRODUCTION STUDIO ───────────────────────────── */

export const pipelineStages = [
  { id: "brief", label: "Brief", agent: "Strategy Agent", provider: "Anthropic", status: "done", pct: 100, duration: "1m 12s", cost: 0.42 },
  { id: "strategy", label: "Strategy", agent: "Strategy Agent", provider: "Anthropic", status: "done", pct: 100, duration: "2m 04s", cost: 0.38 },
  { id: "script", label: "Script", agent: "Scriptwriter Agent", provider: "OpenAI", status: "done", pct: 100, duration: "3m 41s", cost: 0.68 },
  { id: "storyboard", label: "Storyboard", agent: "Creative Director", provider: "Google Gemini", status: "done", pct: 100, duration: "2m 26s", cost: 0.55 },
  { id: "image", label: "Image Generation", agent: "Image Production Agent", provider: "FLUX", status: "done", pct: 100, duration: "6m 18s", cost: 4.32 },
  { id: "video", label: "Video Generation", agent: "Video Production Agent", provider: "Kling", status: "processing", pct: 62, duration: "8m 09s", cost: 14.2 },
  { id: "voice", label: "Voiceover", agent: "Voice Agent", provider: "ElevenLabs", status: "pending", pct: 0, duration: "—", cost: 0 },
  { id: "editing", label: "Editing", agent: "Editing Agent", provider: "Remotion", status: "pending", pct: 0, duration: "—", cost: 0 },
  { id: "qc", label: "Quality Control", agent: "Quality Control Agent", provider: "OpenRouter", status: "pending", pct: 0, duration: "—", cost: 0 },
  { id: "export", label: "Final Export", agent: "Editing Agent", provider: "FFmpeg", status: "pending", pct: 0, duration: "—", cost: 0 },
];

export const scenes = [
  { id: 1, label: "Scene 01 — Hook", duration: "3s", model: "Kling 2.1 Master", status: "done", cost: 2.84, thumb: "linear-gradient(135deg,#1e3a8a,#3b7dff)", note: "Macro push-in on product silhouette" },
  { id: 2, label: "Scene 02 — Problem", duration: "5s", model: "Kling 2.1 Master", status: "done", cost: 3.12, thumb: "linear-gradient(135deg,#312e81,#8b5cf6)", note: "Handheld, urban commute, cool grade" },
  { id: 3, label: "Scene 03 — Reveal", duration: "6s", model: "Kling 2.1 Master", status: "done", cost: 3.4, thumb: "linear-gradient(135deg,#0f766e,#2dd4bf)", note: "Orbit dolly, studio sweep, rim light" },
  { id: 4, label: "Scene 04 — Proof", duration: "7s", model: "Seedance 1.0 Pro", status: "processing", cost: 2.1, thumb: "linear-gradient(135deg,#78350f,#fbbf24)", note: "UI overlay composite, 3 feature callouts" },
  { id: 5, label: "Scene 05 — Social proof", duration: "5s", model: "Kling 2.1 Pro", status: "pending", cost: 0, thumb: "linear-gradient(135deg,#4c1d95,#a78bfa)", note: "UGC-style testimonial inserts ×3" },
  { id: 6, label: "Scene 06 — CTA", duration: "4s", model: "Remotion 4.0", status: "pending", cost: 0, thumb: "linear-gradient(135deg,#134e4a,#34d399)", note: "Kinetic type + end card + logo sting" },
];

export const scriptLines = [
  { scene: 1, vo: "You've got three seconds. That's all the internet gives you.", visual: "Macro product silhouette, hard rim light", sfx: "Sub-bass hit" },
  { scene: 2, vo: "And most brands spend it on a logo animation nobody asked for.", visual: "Handheld urban commute, desaturated", sfx: "City ambience" },
  { scene: 3, vo: "This one spends it on proof.", visual: "Orbit dolly, studio sweep", sfx: "Airy whoosh" },
  { scene: 4, vo: "Twelve hundred verified reviews. Ninety-four percent would buy again.", visual: "UI overlays, three feature callouts", sfx: "UI ticks" },
  { scene: 5, vo: "Don't take our word for it — take theirs.", visual: "UGC testimonial inserts", sfx: "Crowd murmur" },
  { scene: 6, vo: "Aurora. Built for the scroll.", visual: "Kinetic type end card", sfx: "Logo sting" },
];

export const revisions = [
  { id: "R4", author: "Quality Control Agent", when: "Today 12:46", change: "Rejected — palette drift on scene 3 (ΔE 8.4)", type: "reject" },
  { id: "R3", author: "Amara Reyes", when: "Today 11:20", change: "Requested tighter hook — 3s max, no logo sting", type: "revision" },
  { id: "R2", author: "Scriptwriter Agent", when: "Today 09:04", change: "Rewrote scene 4 for substantiated claims", type: "revision" },
  { id: "R1", author: "Creative Director", when: "Yesterday 17:38", change: "Locked style: editorial minimal, cool grade", type: "approve" },
];

export const productionLogs = [
  { t: "12:44:08", level: "info", msg: "video.render → kling/2.1-master scene[4] job=J-9921 queued", },
  { t: "12:44:03", level: "warn", msg: "provider.kling latency 310s > p95 baseline, rerouting scene[5] → seedance/1.0-pro" },
  { t: "12:43:52", level: "info", msg: "image.generate → flux/1.1-pro-ultra 8 frames accepted" },
  { t: "12:43:31", level: "error", msg: "provider.replicate offline — skipped legacy route (decommission 15 Mar)" },
  { t: "12:42:18", level: "info", msg: "storyboard.approve → creative-director ✓ 6/6 frames" },
  { t: "12:41:06", level: "info", msg: "script.variants → 5 candidates, top scored 91.4 (structure 96)" },
  { t: "12:38:44", level: "info", msg: "strategy.brief → PRJ-4821 budget cap $180.00, tier=Professional" },
];

/* ───────────────────────────── WORKFLOW BUILDER ───────────────────────────── */

export const workflowTemplates = [
  { id: "wf_1", name: "30s Instagram Ad — Standard", nodes: 12, lastRun: "12 min ago", status: "Published", runs: 184, success: 97.3, avgCost: 18.4 },
  { id: "wf_2", name: "60s YouTube Explainer", nodes: 15, lastRun: "1 h ago", status: "Published", runs: 76, success: 95.1, avgCost: 41.2 },
  { id: "wf_3", name: "Cinematic Brand Film", nodes: 18, lastRun: "Yesterday", status: "Draft", runs: 9, success: 88.9, avgCost: 128.6 },
  { id: "wf_4", name: "Multilingual Dub Pipeline", nodes: 10, lastRun: "3 h ago", status: "Published", runs: 142, success: 98.6, avgCost: 12.1 },
  { id: "wf_5", name: "UGC Batch — 20 variants", nodes: 8, lastRun: "6 h ago", status: "Archived", runs: 411, success: 99.1, avgCost: 4.2 },
];

export const qcReviews = [
  {
    id: "PRJ-4821",
    title: "Aurora Sneaker Launch — Hero cut",
    tier: "Professional",
    ai: { script: 94, visual: 91, consistency: 88, audio: 96, editing: 93, brand: 90 },
    human: { reviewer: "Amara Reyes", verdict: "pending" as const, comment: "" },
    agent: "Quality Control Agent",
    submitted: "Today 12:18",
    thumb: "linear-gradient(135deg,#1e3a8a,#3b7dff)",
  },
  {
    id: "PRJ-4802",
    title: "Holiday Bundle Blitz — Variant B",
    tier: "Premium",
    ai: { script: 88, visual: 74, consistency: 69, audio: 91, editing: 85, brand: 71 },
    human: { reviewer: "Daniel Osei", verdict: "revision" as const, comment: "Scene 3 palette drifted from brand navy. Regenerate with locked LoRA." },
    agent: "Quality Control Agent",
    submitted: "Today 12:46",
    thumb: "linear-gradient(135deg,#312e81,#8b5cf6)",
  },
  {
    id: "PRJ-4799",
    title: "Fintech Explainer — Chapter 2",
    tier: "Cinematic",
    ai: { script: 96, visual: 95, consistency: 93, audio: 97, editing: 94, brand: 96 },
    human: { reviewer: "Mia Lindqvist", verdict: "approve" as const, comment: "Best output this quarter. Ship it." },
    agent: "Quality Control Agent",
    submitted: "Today 09:12",
    thumb: "linear-gradient(135deg,#0f766e,#2dd4bf)",
  },
  {
    id: "PRJ-4787",
    title: "App Store Promo — 15s vertical",
    tier: "Economy",
    ai: { script: 84, visual: 82, consistency: 79, audio: 88, editing: 86, brand: 84 },
    human: { reviewer: "Amara Reyes", verdict: "approve" as const, comment: "Approved for paid social with light grade." },
    agent: "Quality Control Agent",
    submitted: "Today 08:02",
    thumb: "linear-gradient(135deg,#78350f,#fbbf24)",
  },
  {
    id: "PRJ-4776",
    title: "Studio Backdrop — Product stills",
    tier: "Professional",
    ai: { script: 80, visual: 86, consistency: 88, audio: 0, editing: 82, brand: 87 },
    human: { reviewer: "—", verdict: "pending" as const, comment: "" },
    agent: "Image Production Agent",
    submitted: "Today 07:44",
    thumb: "linear-gradient(135deg,#4c1d95,#a78bfa)",
  },
];

export const qcDimensions = ["Script quality", "Visual quality", "Scene consistency", "Audio quality", "Editing quality", "Brand compliance"];

export const revisionTimeline = [
  { v: "v4", when: "12:46", what: "QC Agent rejection logged", who: "Quality Control Agent", tone: "rose" },
  { v: "v3", when: "11:20", what: "Human revision request", who: "Amara Reyes", tone: "amber" },
  { v: "v2", when: "09:04", what: "Script rewrite — claims", who: "Scriptwriter Agent", tone: "blue" },
  { v: "v1", when: "Feb 24 17:38", what: "Initial delivery", who: "Editing Agent", tone: "violet" },
];

/* ───────────────────────────── ASSETS ───────────────────────────── */

export const assetFolders = [
  { name: "All assets", count: 2418, icon: "◱" },
  { name: "Video masters", count: 412, icon: "▶" },
  { name: "Product stills", count: 1204, icon: "◧" },
  { name: "Storyboards", count: 318, icon: "▤" },
  { name: "Voice tracks", count: 286, icon: "◍" },
  { name: "Music beds", count: 74, icon: "♫" },
  { name: "Subtitles", count: 124, icon: "⌷" },
];

export const assets = [
  { id: "AST-9021", name: "aurora_hero_1080_master.mp4", type: "Video", project: "PRJ-4821", size: "84.2 MB", dur: "0:30", res: "1080×1920", when: "2 min ago", grad: "linear-gradient(135deg,#1e3a8a,#3b7dff)" },
  { id: "AST-9020", name: "aurora_scene04_proof.mp4", type: "Video", project: "PRJ-4821", size: "18.4 MB", dur: "0:07", res: "1080×1920", when: "9 min ago", grad: "linear-gradient(135deg,#78350f,#fbbf24)" },
  { id: "AST-9019", name: "aurora_hero_still_4k.png", type: "Image", project: "PRJ-4821", size: "12.1 MB", dur: "—", res: "4096×4096", when: "14 min ago", grad: "linear-gradient(135deg,#312e81,#8b5cf6)" },
  { id: "AST-9018", name: "fintech_ch2_narr_en.wav", type: "Audio", project: "PRJ-4799", size: "4.8 MB", dur: "0:52", res: "48kHz", when: "22 min ago", grad: "linear-gradient(135deg,#134e4a,#2dd4bf)" },
  { id: "AST-9017", name: "holiday_bundle_vB_story.pdf", type: "Storyboard", project: "PRJ-4802", size: "2.2 MB", dur: "—", res: "6 pages", when: "38 min ago", grad: "linear-gradient(135deg,#4c1d95,#a78bfa)" },
  { id: "AST-9016", name: "wellness_series_srt_en.srt", type: "Subtitle", project: "PRJ-4781", size: "0.1 MB", dur: "0:30", res: "—", when: "1 h ago", grad: "linear-gradient(135deg,#0f172a,#64748b)" },
  { id: "AST-9015", name: "appstore_promo_15s.mp4", type: "Video", project: "PRJ-4787", size: "9.6 MB", dur: "0:15", res: "1080×1920", when: "2 h ago", grad: "linear-gradient(135deg,#1e3a8a,#60a5fa)" },
  { id: "AST-9014", name: "winter_camp_keyart.png", type: "Image", project: "PRJ-4765", size: "8.4 MB", dur: "—", res: "2048×2048", when: "3 h ago", grad: "linear-gradient(135deg,#7f1d1d,#fb7185)" },
];

/* ───────────────────────────── REPORTS ───────────────────────────── */

export const reportQualityTrend = monthlyTrend.map((m) => ({ label: m.label, score: m.quality, revisions: Math.round(28 - m.quality * 0.12), cost: m.costPer }));
export const providerPerf = providers
  .filter((p) => ["Video", "Image"].includes(p.category))
  .map((p) => ({ name: p.name, success: p.success, latency: parseFloat(p.latency.avg), spend: p.spend30d, category: p.category }));

export const agentPerf = employees.map((e) => ({
  name: e.name.replace(" Agent", "").replace("Creative Director", "Director").replace("Quality Control", "QC"),
  tasks: e.tasksTotal,
  quality: e.avgQuality,
  cost: e.costMonth,
  success: e.success,
}));

export const revisionRates = [
  { label: "Sep", rate: 24.1 }, { label: "Oct", rate: 21.8 }, { label: "Nov", rate: 19.4 },
  { label: "Dec", rate: 17.2 }, { label: "Jan", rate: 13.9 }, { label: "Feb", rate: 11.6 },
];

export const notifications = [
  { id: "n1", title: "Provider degraded", body: "Shotstack elevated 5xx rate — vendor ticket #48210", when: "4m", tone: "amber", read: false },
  { id: "n2", title: "Budget threshold 75%", body: "Video generation cap at 75.7% — $6.8k remaining", when: "18m", tone: "rose", read: false },
  { id: "n3", title: "Benchmark complete", body: "S-03 vertical hook — 6 models scored", when: "42m", tone: "blue", read: false },
  { id: "n4", title: "QC rejection", body: "PRJ-4802 palette drift on scene 3", when: "1h", tone: "violet", read: true },
  { id: "n5", title: "Employee saturated", body: "Video Production Agent queue at 11 jobs", when: "2h", tone: "blue", read: true },
];
