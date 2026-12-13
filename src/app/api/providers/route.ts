import { jsonOk } from "@/server/http";
import { inspectAll } from "@/server/providers/ping";
import { providers } from "@/data/mock";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const live = new URL(req.url).searchParams.get("ping") === "1";
  const runtime = await inspectAll(live);
  const byId = Object.fromEntries(runtime.map((r) => [r.id, r]));

  return jsonOk({
    providers: providers.map((p) => {
      const r = byId[p.id];
      return {
        ...p,
        runtime: r ?? null,
        status: r?.state === "live" ? "active" : r?.state === "error" ? "degraded" : r?.configured ? "idle" : p.status,
        lastCheck: r?.state === "live" ? `${r.latencyMs}ms` : p.lastCheck,
      };
    }),
  });
}
