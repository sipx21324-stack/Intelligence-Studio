import { cookies } from "next/headers";

export type AuthUser = { email: string; name: string; password: string };

type Store = Map<string, AuthUser>;

function users(): Store {
  const g = globalThis as typeof globalThis & { __ganetUsers?: Store };
  if (!g.__ganetUsers) {
    g.__ganetUsers = new Map([
      [
        "demo@ganet.ai",
        { email: "demo@ganet.ai", name: "Demo User", password: "demo1234" },
      ],
    ]);
  }
  return g.__ganetUsers;
}

export function findUser(email: string) {
  return users().get(email.toLowerCase());
}

export function createUser(input: AuthUser) {
  const email = input.email.toLowerCase();
  if (users().has(email)) throw new Error("exists");
  users().set(email, { ...input, email });
  return users().get(email)!;
}

export const SESSION = "ganet_session";

export async function setSession(email: string) {
  const jar = await cookies();
  jar.set(SESSION, email, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(SESSION);
}

export async function getSessionEmail() {
  const jar = await cookies();
  return jar.get(SESSION)?.value ?? null;
}
