import { jsonErr, jsonOk } from "@/server/http";
import { employees } from "@/data/mock";
import { employeeProviderId } from "@/server/providers/catalog";
import { inspectProvider } from "@/server/providers/ping";
import { generateText } from "@/server/providers/generate";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { employeeId?: string };
  if (!body.employeeId) return jsonErr("employeeId is required", 400);

  const employee = employees.find((e) => e.id === body.employeeId);
  if (!employee) return jsonErr("Unknown employee", 404);

  const providerId = employeeProviderId(employee.provider);
  if (!providerId) return jsonErr(`No adapter mapped for ${employee.provider}`, 400);

  const runtime = await inspectProvider(providerId, false);
  if (!runtime.configured) {
    return jsonErr(`Missing ${runtime.envKey}. Add it to .env.local`, 412, { runtime, employee: employee.id });
  }

  if (!runtime.generate) {
    const ping = await inspectProvider(providerId, true);
    return jsonOk({
      mode: ping.state,
      runtime: ping,
      employee: { id: employee.id, name: employee.name, provider: employee.provider, model: employee.model },
      result: {
        text: ping.state === "live" || ping.state === "configured"
          ? `Handshake with ${employee.provider} succeeded. Text generation is not enabled for this layer.`
          : `Handshake failed: ${ping.error}`,
        latencyMs: ping.latencyMs ?? 0,
      },
    });
  }

  try {
    const result = await generateText({
      providerId,
      system: `You are ${employee.name}, ${employee.role}. Be concise.`,
      prompt: "Confirm you are ready for a production run in one short sentence.",
    });
    return jsonOk({
      mode: "live",
      runtime: { ...runtime, state: "live", latencyMs: result.latencyMs },
      employee: { id: employee.id, name: employee.name, provider: employee.provider, model: employee.model },
      result,
    });
  } catch (err) {
    return jsonErr(err instanceof Error ? err.message : "probe failed", 502, { runtime });
  }
}
