export type AdapterKind =
  | "openai"
  | "anthropic"
  | "gemini"
  | "openrouter"
  | "deepseek"
  | "mistral"
  | "elevenlabs"
  | "deepgram"
  | "replicate"
  | "fal"
  | "bfl"
  | "runway"
  | "generic";

export type CatalogEntry = {
  id: string;
  envKey: string;
  adapter: AdapterKind;
  pingUrl?: string;
  generate: boolean;
};

export const catalog: CatalogEntry[] = [
  { id: "p_openrouter", envKey: "OPENROUTER_API_KEY", adapter: "openrouter", generate: true },
  { id: "p_openai", envKey: "OPENAI_API_KEY", adapter: "openai", generate: true },
  { id: "p_anthropic", envKey: "ANTHROPIC_API_KEY", adapter: "anthropic", generate: true },
  { id: "p_gemini", envKey: "GOOGLE_AI_API_KEY", adapter: "gemini", generate: true },
  { id: "p_deepseek", envKey: "DEEPSEEK_API_KEY", adapter: "deepseek", generate: true },
  { id: "p_mistral", envKey: "MISTRAL_API_KEY", adapter: "mistral", generate: true },
  { id: "p_flux", envKey: "BFL_API_KEY", adapter: "bfl", generate: false },
  { id: "p_openai_img", envKey: "OPENAI_API_KEY", adapter: "openai", generate: false },
  { id: "p_google_img", envKey: "GOOGLE_AI_API_KEY", adapter: "gemini", generate: false },
  { id: "p_fal", envKey: "FAL_KEY", adapter: "fal", generate: false },
  { id: "p_replicate", envKey: "REPLICATE_API_TOKEN", adapter: "replicate", generate: false },
  { id: "p_kling", envKey: "KLING_ACCESS_KEY", adapter: "generic", generate: false },
  { id: "p_veo", envKey: "GOOGLE_AI_API_KEY", adapter: "gemini", generate: false },
  { id: "p_runway", envKey: "RUNWAY_API_KEY", adapter: "runway", generate: false },
  { id: "p_seedance", envKey: "SEEDANCE_API_KEY", adapter: "generic", generate: false },
  { id: "p_11labs", envKey: "ELEVENLABS_API_KEY", adapter: "elevenlabs", generate: false },
  { id: "p_openai_audio", envKey: "OPENAI_API_KEY", adapter: "openai", generate: false },
  { id: "p_google_tts", envKey: "GOOGLE_AI_API_KEY", adapter: "gemini", generate: false },
  { id: "p_deepgram", envKey: "DEEPGRAM_API_KEY", adapter: "deepgram", generate: false },
  { id: "p_ffmpeg", envKey: "FFMPEG_SERVICE_URL", adapter: "generic", generate: false },
  { id: "p_remotion", envKey: "REMOTION_LICENSE_KEY", adapter: "generic", generate: false },
  { id: "p_shotstack", envKey: "SHOTSTACK_API_KEY", adapter: "generic", generate: false },
  { id: "p_creatomate", envKey: "CREATOMATE_API_KEY", adapter: "generic", generate: false },
];

export const catalogById = Object.fromEntries(catalog.map((c) => [c.id, c]));

export function readEnv(key: string): string | undefined {
  const v = process.env[key];
  return v && v.trim() ? v.trim() : undefined;
}

export function employeeProviderId(providerName: string): string | undefined {
  const map: Record<string, string> = {
    Anthropic: "p_anthropic",
    OpenAI: "p_openai",
    "Google Gemini": "p_gemini",
    FLUX: "p_flux",
    Kling: "p_kling",
    ElevenLabs: "p_11labs",
    OpenRouter: "p_openrouter",
    DeepSeek: "p_deepseek",
    Mistral: "p_mistral",
    Seedance: "p_seedance",
    Runway: "p_runway",
    Deepgram: "p_deepgram",
    Remotion: "p_remotion",
    Shotstack: "p_shotstack",
  };
  return map[providerName];
}
