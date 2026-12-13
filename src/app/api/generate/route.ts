import { jsonErr, jsonOk } from "@/server/http";
import { generateText } from "@/server/providers/generate";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    providerId?: string;
    prompt?: string;
    system?: string;
    model?: string;
  };

  if (!body.providerId || !body.prompt?.trim()) {
    return jsonErr("providerId and prompt are required", 400);
  }

  try {
    const result = await generateText({
      providerId: body.providerId,
      prompt: body.prompt,
      system: body.system,
      model: body.model,
    });
    return jsonOk({ result });
  } catch (err) {
    return jsonErr(err instanceof Error ? err.message : "generation failed", 502);
  }
}
