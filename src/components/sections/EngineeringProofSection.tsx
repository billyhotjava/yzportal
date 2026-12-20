"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Icon from "@/components/ui/Icon";
import { getEngineeringCases } from "@/content/engineering-cases";

export default function EngineeringProofSection() {
  const locale = useLocale();
  const t = useTranslations("engineeringProof");
  const cases = getEngineeringCases(locale).filter((item) => item.id !== "ci-controls");

  return (
    <section className="px-6 py-24 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end"><div><p className="mb-3 text-xs font-semibold tracking-[0.18em] text-accent-blue">{t("eyebrow")}</p><h2 className="text-3xl font-bold leading-tight md:text-4xl">{t("title")}</h2></div><p className="leading-8 text-muted">{t("description")}</p></div>
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((item) => <article key={item.id} className="flex flex-col rounded-2xl border border-accent-blue/15 bg-white p-6 md:p-8"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-accent-blue/5 px-3 py-1 text-xs font-medium text-accent-blue">{item.category}</span><time dateTime={item.date} className="font-mono text-xs text-muted">{item.date}</time></div><h3 className="mb-4 text-xl font-semibold leading-8">{item.title}</h3><p className="mb-6 text-sm leading-7 text-muted">{item.summary}</p><div className="mb-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-accent-blue/10 py-5">{item.metrics.slice(0, 2).map((metric) => <div key={metric.label}><p className="text-3xl font-bold text-accent-blue">{metric.value}</p><p className="mt-2 text-xs leading-6 text-muted">{metric.label}</p></div>)}</div><p className="mb-5 text-sm leading-7 text-muted"><span className="font-semibold text-foreground">{t("scopeLabel")}：</span>{item.scope}</p><Link href={`/${locale}/engineering/cases#${item.id}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent-blue transition-colors hover:text-accent-purple">{t("viewCase")}<Icon name="arrowRight" className="h-4 w-4" /></Link></article>)}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-5"><p className="max-w-3xl text-xs leading-6 text-muted">{t("evidenceNote")}</p><Link href={`/${locale}/engineering/cases`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{t("viewAll")}<Icon name="arrowRight" className="h-4 w-4" /></Link></div>
      </div>
    </section>
  );
}
