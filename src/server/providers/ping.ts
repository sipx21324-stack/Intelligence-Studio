import { fetchWithTimeout } from "@/server/http";
import { catalog, catalogById, readEnv, type CatalogEntry } from "./catalog";

export type ConnectionState = "live" | "configured" | "missing" | "error";

export type ProviderRuntime = {
  id: string;
  envKey: string;
  adapter: string;
  configured: boolean;
  generate: boolean;
  state: ConnectionState;
  latencyMs?: number;
  error?: string;
};

async function pingAdapter(entry: CatalogEntry, key: string): Promise<{ ok: boolean; latencyMs: number; error?: string }> {
  const started = Date.now();
  try {
    let res: Response;

    switch (entry.adapter) {
      case "openai":
        res = await fetchWithTimeout("https://api.openai.com/v1/models", {
          headers: { Authorization: `Bearer ${key}` },
        });
        break;
      case "openrouter":
        res = await fetchWithTimeout("https://openrouter.ai/api/v1/models", {
          headers: { Authorization: `Bearer ${key}` },
        });
        break;
      case "deepseek":
        res = await fetchWithTimeout("https://api.deepseek.com/v1/models", {
          headers: { Authorization: `Bearer ${key}` },
        });
        break;
      case "mistral":
        res = await fetchWithTimeout("https://api.mistral.ai/v1/models", {
          headers: { Authorization: `Bearer ${key}` },
        });
        break;
      case "anthropic":
        res = await fetchWithTimeout("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-3-5-haiku-latest",
            max_tokens: 8,
            messages: [{ role: "user", content: "ping" }],
          }),
        });
        break;
      case "gemini":
        res = await fetchWithTimeout(
          `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`,
        );
        break;
      case "elevenlabs":
        res = await fetchWithTimeout("https://api.elevenlabs.io/v1/user", {
          headers: { "xi-api-key": key },
        });
        break;
      case "deepgram":
        res = await fetchWithTimeout("https://api.deepgram.com/v1/projects", {
          headers: { Authorization: `Token ${key}` },
        });
        break;
      case "replicate":
        res = await fetchWithTimeout("https://api.replicate.com/v1/account", {
          headers: { Authorization: `Bearer ${key}` },
        });
        break;
      case "fal":
        res = await fetchWithTimeout("https://api.fal.ai/v1/serverless/config", {
          headers: { Authorization: `Key ${key}` },
        });
        break;
      case "bfl":
        res = await fetchWithTimeout("https://api.bfl.ai/v1/credits", {
          headers: { "x-key": key },
        });
        break;
      case "runway":
        res = await fetchWithTimeout("https://api.dev.runwayml.com/v1/organization", {
          headers: { Authorization: `Bearer ${key}`, "X-Runway-Version": "2024-11-06" },
        });
        break;
      default:
        return { ok: true, latencyMs: Date.now() - started };
    }

    const latencyMs = Date.now() - started;
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { ok: false, latencyMs, error: `${res.status} ${body.slice(0, 180)}` };
    }
    return { ok: true, latencyMs };
  } catch (err) {
    return {
      ok: false,
      latencyMs: Date.now() - started,
      error: err instanceof Error ? err.message : "network error",
    };
  }
}

export async function inspectProvider(id: string, livePing: boolean): Promise<ProviderRuntime> {
  const entry = catalogById[id];
  if (!entry) {
    return {
      id,
      envKey: "",
      adapter: "unknown",
      configured: false,
      generate: false,
      state: "missing",
      error: "unknown provider",
    };
  }

  const key = readEnv(entry.envKey);
  if (!key) {
    return {
      id,
      envKey: entry.envKey,
      adapter: entry.adapter,
      configured: false,
      generate: entry.generate,
      state: "missing",
    };
  }

  if (!livePing || entry.adapter === "generic") {
    return {
      id,
      envKey: entry.envKey,
      adapter: entry.adapter,
      configured: true,
      generate: entry.generate,
      state: "configured",
    };
  }

  const ping = await pingAdapter(entry, key);
  return {
    id,
    envKey: entry.envKey,
    adapter: entry.adapter,
    configured: true,
    generate: entry.generate,
    state: ping.ok ? "live" : "error",
    latencyMs: ping.latencyMs,
    error: ping.error,
  };
}

export async function inspectAll(livePing: boolean): Promise<ProviderRuntime[]> {
  return Promise.all(catalog.map((c) => inspectProvider(c.id, livePing)));
}
