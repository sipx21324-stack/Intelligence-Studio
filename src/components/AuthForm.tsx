"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button, Field, TextInput } from "@/components/ui";
import { Link } from "@/i18n/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        const code = json.error || "invalid";
        const keys = ["missing", "invalid", "exists", "weak", "network"] as const;
        setError(keys.includes(code as (typeof keys)[number]) ? t(`errors.${code}`) : t("errors.invalid"));
        return;
      }
      router.push("/overview");
      router.refresh();
    } catch {
      setError(t("errors.network"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3.5">
      {mode === "register" && (
        <Field label={t("name")}>
          <TextInput value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </Field>
      )}
      <Field label={t("email")}>
        <TextInput
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          placeholder="you@company.com"
        />
      </Field>
      <Field label={t("password")}>
        <TextInput
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete={mode === "login" ? "current-password" : "new-password"}
        />
      </Field>
      {error && (
        <p className="rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-[12px] text-rose-300">{error}</p>
      )}
      <Button type="submit" variant="primary" className="h-10 w-full" disabled={busy}>
        {busy ? t("busy") : mode === "login" ? t("submitLogin") : t("submitRegister")}
      </Button>
      {mode === "login" && (
        <p className="text-center text-[11px] text-white/35">{t("demoHint")}</p>
      )}
      <p className="text-center text-[12px] text-white/45">
        {mode === "login" ? t("noAccount") : t("hasAccount")}{" "}
        <Link href={mode === "login" ? "/register" : "/login"} className="font-semibold text-accent-300 hover:text-white">
          {mode === "login" ? t("register") : t("login")}
        </Link>
      </p>
    </form>
  );
}
