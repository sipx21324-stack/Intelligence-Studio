"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { Button } from "@/components/ui";

export function MarketingNav({ solid = false }: { solid?: boolean }) {
  const t = useTranslations();
  const pathname = usePathname();
  const onHome = pathname === "/";
  return (
    <header
      className={
        solid
          ? "sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/90 backdrop-blur-xl"
          : "absolute inset-x-0 top-0 z-40"
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-violet-600 text-[13px] font-black text-white">
            G
          </span>
          <span>
            <span className="block text-[13px] font-bold text-white">{t("brand.name")}</span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-white/35">
              {t("brand.tagline")}
            </span>
          </span>
        </Link>
        <nav className="ms-auto hidden items-center gap-6 text-[12.5px] text-white/55 md:flex">
          <Link href={onHome ? "/#features" : "/"} className="hover:text-white">
            {t("landing.nav.features")}
          </Link>
          <Link href={onHome ? "/#studio" : "/"} className="hover:text-white">
            {t("landing.nav.studio")}
          </Link>
          <Link href={onHome ? "/#workforce" : "/"} className="hover:text-white">
            {t("landing.nav.workforce")}
          </Link>
        </nav>
        <LocaleSwitcher className="ms-auto md:ms-4" />
        <Link href="/login">
          <Button variant="ghost" size="sm">
            {t("auth.login")}
          </Button>
        </Link>
        <Link href="/register">
          <Button variant="primary" size="sm">
            {t("auth.register")}
          </Button>
        </Link>
      </div>
    </header>
  );
}
