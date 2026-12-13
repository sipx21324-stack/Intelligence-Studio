import { jsonOk } from "@/server/http";
import { inspectAll } from "@/server/providers/ping";

export const dynamic = "force-dynamic";

export async function GET() {
  const providers = await inspectAll(false);
  const configured = providers.filter((p) => p.configured).length;
  const mode = configured === 0 ? "demo" : configured === providers.length ? "live" : "hybrid";

  return jsonOk({
    service: "ganet-backend",
    mode,
    configured,
    total: providers.length,
    time: new Date().toISOString(),
  });
}
