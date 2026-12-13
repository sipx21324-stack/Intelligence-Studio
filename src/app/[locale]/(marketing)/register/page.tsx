import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MarketingNav } from "@/components/MarketingNav";
import { AuthForm } from "@/components/AuthForm";

export default async function RegisterPage() {
  const t = await getTranslations("auth");
  return (
    <div className="min-h-screen">
      <MarketingNav solid />
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl md:grid-cols-2">
        <div className="relative hidden min-h-[calc(100vh-4rem)] md:block">
          <Image src="/landing/hero.jpg" alt={t("photoAlt")} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
          <p className="absolute inset-x-8 bottom-8 text-[15px] font-medium leading-relaxed text-white/80">
            {t("quote")}
          </p>
        </div>
        <div className="flex items-center px-6 py-12 md:px-12">
          <div className="w-full max-w-sm">
            <h1 className="text-2xl font-bold text-white">{t("registerTitle")}</h1>
            <p className="mt-1.5 text-[13px] text-white/45">{t("registerSub")}</p>
            <div className="mt-6">
              <AuthForm mode="register" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
