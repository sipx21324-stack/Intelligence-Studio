import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MarketingNav } from "@/components/MarketingNav";
import { Button } from "@/components/ui";

export default async function LandingPage() {
  const t = await getTranslations();

  const stats = [
    { n: t("landing.stats.s1n"), l: t("landing.stats.s1l") },
    { n: t("landing.stats.s2n"), l: t("landing.stats.s2l") },
    { n: t("landing.stats.s3n"), l: t("landing.stats.s3l") },
    { n: t("landing.stats.s4n"), l: t("landing.stats.s4l") },
  ];

  const features = [
    { img: "/landing/workforce.jpg", title: t("landing.f1t"), body: t("landing.f1b") },
    { img: "/landing/studio.jpg", title: t("landing.f2t"), body: t("landing.f2b") },
    { img: "/landing/quality.jpg", title: t("landing.f3t"), body: t("landing.f3b") },
  ];

  return (
    <div className="relative">
      <MarketingNav />

      <section className="relative min-h-[92vh] overflow-hidden">
        <Image
          src="/landing/hero.jpg"
          alt={t("landing.heroAlt")}
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/25" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-20 pt-28">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300">
            {t("landing.kicker")}
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[56px]">
            {t("landing.title")}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">{t("landing.subtitle")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/register">
              <Button variant="primary" className="h-11 px-5 text-[13px]">
                {t("landing.ctaPrimary")}
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="h-11 px-5 text-[13px]">
                {t("landing.ctaSecondary")}
              </Button>
            </Link>
            <Link href="/overview">
              <Button variant="ghost" className="h-11 px-5 text-[13px]">
                {t("landing.ctaDemo")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-ink-900/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="text-2xl font-bold text-white tnum">{s.n}</p>
              <p className="mt-1 text-[12px] text-white/45">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35">{t("landing.featuresKicker")}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-white">{t("landing.featuresTitle")}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900">
              <div className="relative h-44">
                <Image src={f.img} alt={f.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">{f.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="studio" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08]">
          <Image src="/landing/studio.jpg" alt={t("landing.studioAlt")} fill className="object-cover" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">{t("landing.studioKicker")}</p>
          <h2 className="mt-2 text-3xl font-bold text-white">{t("landing.studioTitle")}</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/55">{t("landing.studioBody")}</p>
        </div>
      </section>

      <section id="workforce" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-2">
        <div className="md:order-2 relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08]">
          <Image src="/landing/workforce.jpg" alt={t("landing.workAlt")} fill className="object-cover" />
        </div>
        <div className="md:order-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300">{t("landing.workKicker")}</p>
          <h2 className="mt-2 text-3xl font-bold text-white">{t("landing.workTitle")}</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/55">{t("landing.workBody")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] px-8 py-12">
          <Image src="/landing/quality.jpg" alt="" fill className="object-cover opacity-30" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl font-bold text-white">{t("landing.ctaTitle")}</h2>
            <p className="mt-3 text-[14px] text-white/60">{t("landing.ctaBody")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/register">
                <Button variant="primary" className="h-11 px-5">
                  {t("auth.register")}
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" className="h-11 px-5">
                  {t("auth.login")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-5 py-6 text-center text-[11px] text-white/30">
        {t("footer.build")}
      </footer>
    </div>
  );
}
