"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { getEngineeringCases } from "@/content/engineering-cases";
import Icon from "@/components/ui/Icon";

export default function HomeEngineeringSection() {
  const locale = useLocale();
  const en = locale === "en";
  const hero = useTranslations("hero");
  const cases = getEngineeringCases(locale).filter((item) => item.id !== "ci-controls");
  return <section className="border-y border-accent-blue/10 bg-white px-6 py-20"><div className="mx-auto max-w-7xl"><div className="mb-9 grid gap-7 lg:grid-cols-2"><div><p className="mb-4 text-xs font-semibold tracking-widest text-accent-blue">100% AI-WRITTEN · ENGINEERING-DRIVEN</p><h2 className="mb-5 text-3xl font-bold leading-tight md:text-4xl">{en ? "AI Writes the Code. Engineering Guides the Work." : "100% AI 编写，成熟工程体系驱动"}</h2><p className="text-sm leading-8 text-muted">{hero("claimNote")}</p></div><div><p className="leading-8 text-muted">{en ? "Requirements become tasks; architecture sets the boundaries. Reviews and tests check the changes. Follow the process and inspect the release records." : "需求拆成任务，架构写明边界，代码经过审查和测试。查看研发流程与工程记录，了解一次变更如何发布。"}</p><div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-accent-blue"><Link href={`/${locale}/engineering`}>{en ? "Engineering Approach →" : "AI 研发方法 →"}</Link><Link href={`/${locale}/engineering/process`}>{en ? "Development Process →" : "研发流程与质量关卡 →"}</Link><Link href={`/${locale}/engineering/cases`}>{en ? "Engineering Cases →" : "真实工程案例 →"}</Link></div></div></div><div className="grid gap-5 md:grid-cols-2">{cases.map((item) => <article key={item.id} className="rounded-2xl border border-accent-blue/15 bg-background p-6"><div className="mb-3 flex flex-wrap justify-between gap-3 text-xs text-muted"><span>{item.category}</span><time dateTime={item.date}>{item.date}</time></div><h3 className="mb-3 text-lg font-semibold">{item.title}</h3><p className="mb-5 text-sm leading-7 text-muted">{item.summary}</p><Link href={`/${locale}/engineering/cases#${item.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{en ? "Review Evidence and Scope" : "查看证据与验证范围"}<Icon name="arrowRight" className="h-4 w-4" /></Link></article>)}</div></div></section>;
}
