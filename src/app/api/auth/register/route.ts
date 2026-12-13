import { jsonErr, jsonOk } from "@/server/http";
import { createUser, findUser, setSession } from "@/server/auth";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { email?: string; password?: string; name?: string };
  if (!body.email || !body.password || !body.name) return jsonErr("missing", 400);
  if (body.password.length < 6) return jsonErr("weak", 400);
  if (findUser(body.email)) return jsonErr("exists", 409);
  const user = createUser({
    email: body.email,
    password: body.password,
    name: body.name.trim(),
  });
  await setSession(user.email);
  return jsonOk({ user: { email: user.email, name: user.name } });
}
