import { jsonOk } from "@/server/http";
import { inspectAll } from "@/server/providers/ping";
import { providers } from "@/data/mock";

export const dynamic = "force-dynamic";

export async function GET() {
  const runtime = await inspectAll(false);
  const byId = Object.fromEntries(runtime.map((r) => [r.id, r]));

  return jsonOk({
    references: providers.map((p) => {
      const r = byId[p.id];
      return {
        id: p.id,
        name: p.name,
        layer: p.category,
        envKey: r?.envKey ?? "",
        configured: Boolean(r?.configured),
        generate: Boolean(r?.generate),
        status: r?.configured ? "Healthy" : "Missing",
      };
    }),
  });
}
