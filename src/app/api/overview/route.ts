import { jsonOk } from "@/server/http";
import { inspectAll } from "@/server/providers/ping";
import { kpis, recentActivity, activitySeries, spendSeries } from "@/data/mock";

export const dynamic = "force-dynamic";

export async function GET() {
  const runtime = await inspectAll(false);
  const configured = runtime.filter((p) => p.configured);
  const mode = configured.length === 0 ? "demo" : "hybrid";

  return jsonOk({
    mode,
    configured: configured.length,
    total: runtime.length,
    kpis,
    recentActivity,
    activitySeries,
    spendSeries,
    connections: runtime.map((r) => ({
      id: r.id,
      state: r.state,
      envKey: r.envKey,
      generate: r.generate,
    })),
  });
}
