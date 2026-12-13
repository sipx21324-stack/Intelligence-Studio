"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/utils/cn";
import type { AppLocale } from "@/i18n/routing";

export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("locale");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: AppLocale) => {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-white/8 bg-black/30 p-0.5",
        className,
      )}
      title={t("label")}
    >
      {(["en", "fa"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => switchTo(code)}
          className={cn(
            "h-6 min-w-8 rounded-md px-2 text-[10.5px] font-semibold tracking-tight transition-all",
            locale === code
              ? "bg-white/[0.10] text-white shadow-[0_1px_0_0_rgba(255,255,255,0.1)_inset]"
              : "text-white/45 hover:text-white/80",
          )}
        >
          {code === "en" ? "EN" : "فا"}
        </button>
      ))}
    </div>
  );
}
