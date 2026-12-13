export type ApiOk<T> = { ok: true } & T;
export type ApiErr = { ok: false; error: string };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers || {}) },
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as ApiOk<T> | ApiErr;
  if (!res.ok || (json as ApiErr).ok === false) {
    throw new Error((json as ApiErr).error || `Request failed (${res.status})`);
  }
  return json as T;
}

export const api = {
  health: () => request<{ mode: string; configured: number; total: number; time: string }>("/api/health"),
  overview: () => request<{ mode: string; configured: number; total: number; connections: { id: string; state: string; envKey: string }[] }>("/api/overview"),
  vault: () =>
    request<{
      references: { id: string; name: string; layer: string; envKey: string; configured: boolean; generate: boolean; status: string }[];
    }>("/api/vault"),
  testProvider: (id: string) =>
    request<{
      runtime: { id: string; state: string; latencyMs?: number; error?: string; envKey: string; configured: boolean };
      name: string;
      log: string[];
    }>(`/api/providers/${id}/test`, { method: "POST" }),
  runEmployee: (employeeId: string) =>
    request<{
      mode: string;
      employee: { id: string; name: string; provider: string; model: string };
      result: { text: string; latencyMs: number; model?: string; usage?: { input?: number; output?: number } };
    }>("/api/employees/run", { method: "POST", body: JSON.stringify({ employeeId }) }),
};
