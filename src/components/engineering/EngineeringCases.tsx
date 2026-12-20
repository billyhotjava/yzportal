"use client";

import { useId, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getEngineeringCases } from "@/content/engineering-cases";
import EngineeringSectionNav from "./EngineeringSectionNav";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

const labels = {
  zh: {
    eyebrow: "工程实践 · ENGINEERING PRACTICE", title: "工程实践与验证记录", description: "用架构验证、持续集成和版本发布记录说明做法、范围与结果。每项提供脱敏证据下载。",
    all: "全部实践", filter: "按工程实践分类筛选", scope: "执行范围", result: "记录结果", limits: "范围与边界", metrics: "证据摘要", details: "查看方法、证据与范围", steps: "执行与验证过程", artifacts: "相关工程产物", download: "下载脱敏证据 JSON", back: "了解研发体系", products: "查看产品与平台", contact: "咨询需求", empty: "该分类暂无工程实践。", count: "项工程实践", evidence: "证据文件是本项实践的公开脱敏摘要，包含对应范围、记录结果与边界说明。", contactTitle: "研发与交付咨询", contactText: "我们可结合实际场景，与您确定需求、集成约束与验收方式。",
  },
  en: {
    eyebrow: "ENGINEERING PRACTICE", title: "Engineering Practice & Evidence", description: "Architecture validation, CI controls and release records show the approach, scope and results. Download the sanitized evidence for each case.",
    all: "All practice", filter: "Filter engineering practice by category", scope: "Execution scope", result: "Recorded result", limits: "Scope and limitations", metrics: "Evidence highlights", details: "Explore the method, evidence and scope", steps: "Execution and verification", artifacts: "Engineering artifacts", download: "Download sanitized evidence JSON", back: "Our engineering approach", products: "Explore our products", contact: "Request a consultation", empty: "No engineering practice in this category.", count: "engineering cases", evidence: "The evidence file is a public, sanitized summary of this case, including its scope, recorded results and limitations.", contactTitle: "Engineering and Delivery Consultation", contactText: "We can work with you to define requirements, integration constraints and acceptance criteria for your business scenario.",
  },
};

export default function EngineeringCases({ locale }: { locale: string }) {
  const c = locale === "en" ? labels.en : labels.zh;
  const cases = getEngineeringCases(locale);
  const categories = Array.from(new Set(cases.map((item) => item.category)));
  const [filter, setFilter] = useState<string | null>(null);
  const visible = filter === null ? cases : cases.filter((item) => item.category === filter);
  const id = useId();

  function formatDate(date: string) {
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat(locale === "en" ? "en-US" : "zh-CN", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(parsed);
  }

  return (
    <div className="pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <EngineeringSectionNav locale={locale} current="cases" />
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="mb-5 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p>
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
          <p className="max-w-3xl text-lg leading-9 text-muted">{c.description}</p>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-accent-blue"><Link href={`/${locale}/engineering`} className="inline-flex items-center gap-2">{c.back}<Icon name="arrowRight" className="h-4 w-4" /></Link><Link href={`/${locale}/products`} className="inline-flex items-center gap-2">{c.products}<Icon name="arrowRight" className="h-4 w-4" /></Link></div>
        </div>
        <ExplainerVisual variant="delivery" locale={locale} compact />
        </div>

        <div className="mb-8 mt-12 flex flex-wrap gap-3" role="group" aria-label={c.filter}>
          {[null, ...categories].map((category) => <button key={category ?? "all"} type="button" aria-pressed={filter === category} aria-controls={`${id}-results`} onClick={() => setFilter(category)} className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${filter === category ? "border-accent-blue bg-accent-blue text-white" : "border-accent-blue/20 bg-white text-muted hover:text-accent-blue"}`}>{category ?? c.all}</button>)}
        </div>
        <div className="mb-7 flex flex-wrap justify-between gap-3 text-xs leading-6 text-muted"><p role="status" aria-live="polite">{visible.length} {c.count}</p><p>{locale === "en" ? "Downloads retain the case scope, results and limitations." : "下载摘要保留对应记录的范围、结果与边界。"}</p></div>

        <div id={`${id}-results`} className="space-y-8 pb-16">
          {visible.length === 0 && <p className="py-10 text-muted">{c.empty}</p>}
          {visible.map((item, index) => (
            <article key={item.id} id={item.id} className="scroll-mt-24 rounded-3xl border border-accent-blue/15 bg-white p-6 md:p-8">
              <div className="grid gap-7 lg:grid-cols-[170px_1fr] lg:gap-10">
                <div>
                  <p className="mb-3 text-sm font-semibold leading-6 text-accent-blue">{item.category}</p>
                  <time dateTime={item.date} className="text-sm text-muted">{formatDate(item.date)}</time>
                  <div className="mt-6 hidden h-px w-12 bg-accent-blue/30 lg:block" />
                </div>
                <div className="min-w-0">
                  <h2 className="mb-4 text-2xl font-bold leading-tight md:text-3xl">{item.title}</h2>
                  <p className="mb-7 leading-8 text-muted">{item.summary}</p>
                  <dl className="divide-y divide-accent-blue/10 border-y border-accent-blue/10">
                    <div className="grid gap-2 py-5 md:grid-cols-[105px_1fr] md:gap-6"><dt className="text-sm font-semibold text-accent-blue">{c.scope}</dt><dd className="text-sm leading-7 text-muted">{item.scope}</dd></div>
                    <div className="grid gap-2 py-5 md:grid-cols-[105px_1fr] md:gap-6"><dt className="text-sm font-semibold text-accent-blue">{c.result}</dt><dd className="text-sm leading-7">{item.result}</dd></div>
                  </dl>
                  {item.metrics.length > 0 && <dl aria-label={c.metrics} className="my-7 flex flex-wrap gap-x-10 gap-y-5">{item.metrics.map((metric) => <div key={metric.label}><dd className="mb-1 text-2xl font-bold text-accent-blue">{metric.value}</dd><dt className="text-xs leading-6 text-muted">{metric.label}</dt></div>)}</dl>}

                  <details open={index === 0} className="group mt-6 border-t border-accent-blue/10 pt-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-accent-blue [&::-webkit-details-marker]:hidden">{c.details}<Icon name="arrowRight" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-90" /></summary>
                    <div className="pt-8">
                      <h3 className="mb-6 text-lg font-semibold">{c.steps}</h3>
                      <ol className="mb-10 border-l border-accent-blue/20 pl-6 md:pl-8">
                        {item.steps.map((step, stepIndex) => <li key={step.title} className="relative pb-7 last:pb-0"><span aria-hidden="true" className="absolute -left-[31px] top-1 flex h-3 w-3 rounded-full border-2 border-white bg-accent-blue md:-left-[39px]" /><p className="mb-2 text-sm font-semibold"><span className="mr-3 font-mono text-accent-blue">0{stepIndex + 1}</span>{step.title}</p><p className="text-sm leading-7 text-muted">{step.detail}</p></li>)}
                      </ol>
                      <h3 className="mb-4 text-lg font-semibold">{c.artifacts}</h3>
                      <dl className="mb-8 divide-y divide-accent-blue/10 border-y border-accent-blue/10">{item.artifacts.map((artifact) => <div key={artifact.label} className="grid min-w-0 grid-cols-1 gap-2 py-4 md:grid-cols-[1fr_2fr] md:gap-6"><dt className="text-sm font-medium leading-7">{artifact.label}</dt><dd className="min-w-0 text-sm leading-7 text-muted [overflow-wrap:anywhere]">{artifact.detail}</dd></div>)}</dl>
                      <h3 className="mb-3 text-base font-semibold">{c.limits}</h3>
                      <p className="text-sm leading-7 text-muted">{item.limits}</p>
                    </div>
                  </details>
                  <div className="mt-8 flex flex-col gap-3 border-t border-accent-blue/10 pt-6">
                    <a href={item.evidenceUrl} download className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-blue/25 px-5 py-2.5 text-sm font-semibold text-accent-blue hover:bg-accent-blue/5">{c.download}<Icon name="arrowRight" className="h-4 w-4" /></a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <section className="border-t border-accent-blue/10 bg-accent-blue/5 px-6 py-20"><div className="mx-auto max-w-3xl text-center"><h2 className="mb-5 text-3xl font-bold leading-tight">{c.contactTitle}</h2><p className="mb-8 leading-8 text-muted">{c.contactText}</p><Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-7 py-3 font-semibold text-white hover:bg-accent-purple">{c.contact}<Icon name="arrowRight" className="h-4 w-4" /></Link></div></section>
    </div>
  );
}
