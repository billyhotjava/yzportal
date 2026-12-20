"use client";

import Link from "next/link";
import { useLocale } from "next-intl";

export default function HomeContactSection() {
  const locale = useLocale();
  const en = locale === "en";
  return <section id="contact" className="scroll-mt-24 border-t border-accent-blue/10 bg-accent-blue/5 px-6 py-16"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center"><div><h2 className="mb-4 text-3xl font-bold">{en ? "Start with Your Business Scenario" : "从您的业务场景开始"}</h2><p className="max-w-2xl leading-8 text-muted">{en ? "Start with a demo, then agree on data, scope and delivery." : "先演示产品，再一起确认数据条件、业务范围和交付安排。"}</p></div><div className="flex shrink-0 flex-wrap gap-3"><Link href={`/${locale}/contact`} className="rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white hover:bg-accent-purple">{en ? "Contact & Demo" : "联系与预约演示"}</Link><Link href={`/${locale}/services/delivery`} className="rounded-full border border-accent-blue/25 bg-white px-6 py-3 text-sm font-semibold text-accent-blue">{en ? "Delivery & Enablement" : "项目交付与能力移交"}</Link></div></div></section>;
}
