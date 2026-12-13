import { fetchWithTimeout } from "@/server/http";
import { catalogById, readEnv, type AdapterKind } from "./catalog";

export type GenerateInput = {
  providerId: string;
  prompt: string;
  system?: string;
  model?: string;
};

export type GenerateResult = {
  providerId: string;
  model: string;
  text: string;
  latencyMs: number;
  usage?: { input?: number; output?: number };
};

const defaults: Partial<Record<AdapterKind, string>> = {
  openai: "gpt-4o-mini",
  anthropic: "claude-3-5-haiku-latest",
  gemini: "gemini-2.0-flash",
  openrouter: "openai/gpt-4o-mini",
  deepseek: "deepseek-chat",
  mistral: "mistral-small-latest",
};

async function openaiCompatible(
  url: string,
  key: string,
  model: string,
  prompt: string,
  system?: string,
  extraHeaders?: Record<string, string>,
) {
  const messages = [
    ...(system ? [{ role: "system", content: system }] : []),
    { role: "user", content: prompt },
  ];
  const res = await fetchWithTimeout(
    url,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${key}`,
        ...extraHeaders,
      },
      body: JSON.stringify({ model, messages, max_tokens: 400, temperature: 0.4 }),
    },
    30_000,
  );
  const json = (await res.json().catch(() => ({}))) as {
    error?: { message?: string };
    choices?: { message?: { content?: string } }[];
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  if (!res.ok) throw new Error(json.error?.message || `HTTP ${res.status}`);
  return {
    text: json.choices?.[0]?.message?.content?.trim() || "",
    usage: { input: json.usage?.prompt_tokens, output: json.usage?.completion_tokens },
  };
}

export async function generateText(input: GenerateInput): Promise<GenerateResult> {
  const entry = catalogById[input.providerId];
  if (!entry) throw new Error("Unknown provider");
  if (!entry.generate) throw new Error("This provider does not support text generation");
  const key = readEnv(entry.envKey);
  if (!key) throw new Error(`Missing ${entry.envKey}`);

  const model = input.model || defaults[entry.adapter] || "gpt-4o-mini";
  const started = Date.now();
  let text = "";
  let usage: GenerateResult["usage"];

  switch (entry.adapter) {
    case "openai": {
      const out = await openaiCompatible("https://api.openai.com/v1/chat/completions", key, model, input.prompt, input.system);
      text = out.text;
      usage = out.usage;
      break;
    }
    case "openrouter": {
      const out = await openaiCompatible(
        "https://openrouter.ai/api/v1/chat/completions",
        key,
        model,
        input.prompt,
        input.system,
        { "HTTP-Referer": "http://localhost:3000", "X-Title": "GANET AI Production OS" },
      );
      text = out.text;
      usage = out.usage;
      break;
    }
    case "deepseek": {
      const out = await openaiCompatible("https://api.deepseek.com/v1/chat/completions", key, model, input.prompt, input.system);
      text = out.text;
      usage = out.usage;
      break;
    }
    case "mistral": {
      const out = await openaiCompatible("https://api.mistral.ai/v1/chat/completions", key, model, input.prompt, input.system);
      text = out.text;
      usage = out.usage;
      break;
    }
    case "anthropic": {
      const res = await fetchWithTimeout(
        "https://api.anthropic.com/v1/messages",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model,
            max_tokens: 400,
            system: input.system,
            messages: [{ role: "user", content: input.prompt }],
          }),
        },
        30_000,
      );
      const json = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
        content?: { text?: string }[];
        usage?: { input_tokens?: number; output_tokens?: number };
      };
      if (!res.ok) throw new Error(json.error?.message || `HTTP ${res.status}`);
      text = json.content?.map((c) => c.text || "").join("").trim() || "";
      usage = { input: json.usage?.input_tokens, output: json.usage?.output_tokens };
      break;
    }
    case "gemini": {
      const res = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: input.system ? `${input.system}\n\n${input.prompt}` : input.prompt }] }],
          }),
        },
        30_000,
      );
      const json = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
        candidates?: { content?: { parts?: { text?: string }[] } }[];
        usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number };
      };
      if (!res.ok) throw new Error(json.error?.message || `HTTP ${res.status}`);
      text = json.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || "";
      usage = { input: json.usageMetadata?.promptTokenCount, output: json.usageMetadata?.candidatesTokenCount };
      break;
    }
    default:
      throw new Error("Generation adapter not implemented");
  }

  return { providerId: input.providerId, model, text, latencyMs: Date.now() - started, usage };
}
