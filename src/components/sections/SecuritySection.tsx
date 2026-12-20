"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Icon from "@/components/ui/Icon";
import { getSecurityContent } from "@/content/security";

export default function SecuritySection() {
  const locale = useLocale();
  const t = useTranslations("securityEntry");
  const c = getSecurityContent(locale);

  return (
    <section id="data-ai-security" className="border-y border-accent-blue/10 bg-white px-6 py-24 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end"><div><p className="mb-3 text-xs font-semibold tracking-[0.18em] text-accent-blue">{t("eyebrow")}</p><h2 className="text-3xl font-bold leading-tight md:text-4xl">{t("title")}</h2></div><p className="leading-8 text-muted">{t("description")}</p></div>
        <div className="grid gap-7 lg:grid-cols-3 lg:gap-9">
          {c.pillars.map((pillar, index) => <article key={pillar.id} className="flex flex-col border-t-2 border-accent-blue/25 pt-6"><div className="mb-5 flex items-center gap-3"><Icon name={["database", "shield", "gitBranch"][index]} className="h-6 w-6 text-accent-blue" /><h3 className="text-xl font-semibold">{pillar.title}</h3></div><p className="mb-5 text-sm leading-7 text-muted">{pillar.summary}</p><Link href={`/${locale}/security/${({ "authorized-data": "data-access", "controlled-execution": "execution", traceability: "traceability" })[pillar.id]}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-accent-purple">{t("capabilitiesAction")}<Icon name="arrowRight" className="h-4 w-4" /></Link></article>)}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-accent-blue/10 pt-7"><p className="max-w-3xl text-xs leading-6 text-muted">{t("scopeNote")}</p><div className="flex flex-wrap gap-x-7 gap-y-3"><Link href={`/${locale}/security`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{t("action")}<Icon name="arrowRight" className="h-4 w-4" /></Link><Link href={`/${locale}/security/validation#acceptance`} className="text-sm font-semibold text-accent-blue underline underline-offset-4">{t("acceptanceAction")}</Link></div></div>
      </div>
    </section>
  );
}

export function SecurityCallout({ context }: { context: "product" | "engineering" }) {
  const locale = useLocale();
  const t = useTranslations("securityEntry");

  return (
    <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-accent-blue/15 bg-accent-blue/5 p-6 md:p-8 lg:flex-row lg:items-center">
      <div className="max-w-3xl"><p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-accent-blue"><Icon name="shield" className="h-4 w-4" />{t("eyebrow")}</p><h2 className="mb-3 text-xl font-semibold">{t(`${context}Title`)}</h2><p className="text-sm leading-7 text-muted">{t(`${context}Description`)}</p></div>
      <Link href={`/${locale}/security#capabilities`} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-accent-blue/25 bg-white px-5 py-3 text-sm font-semibold text-accent-blue transition-colors hover:bg-background lg:self-center">{t("action")}<Icon name="arrowRight" className="h-4 w-4" /></Link>
    </aside>
  );
}
