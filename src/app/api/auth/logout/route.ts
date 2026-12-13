import { jsonOk } from "@/server/http";
import { clearSession } from "@/server/auth";

export async function POST() {
  await clearSession();
  return jsonOk({});
}
