import { jsonErr, jsonOk } from "@/server/http";
import { inspectProvider } from "@/server/providers/ping";
import { providers } from "@/data/mock";

export const dynamic = "force-dynamic";

export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const meta = providers.find((p) => p.id === id);
  const runtime = await inspectProvider(id, true);

  if (!meta && runtime.adapter === "unknown") {
    return jsonErr("Unknown provider", 404);
  }

  const log = [
    `→ POST /api/providers/${id}/test`,
    `→ vault: ${runtime.envKey || "n/a"}`,
    runtime.configured ? `→ credential present (server-side only)` : `→ credential missing`,
    runtime.state === "live"
      ? `← live handshake ${runtime.latencyMs}ms`
      : runtime.state === "configured"
        ? `← configured, live ping skipped/unsupported`
        : runtime.state === "error"
          ? `← error: ${runtime.error}`
          : `← not configured`,
  ];

  return jsonOk({
    runtime,
    name: meta?.name ?? id,
    log,
  });
}
