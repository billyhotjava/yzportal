import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ProductFigure from "@/components/products/ProductFigure";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";
import { getIndustryLabels, getIndustryPlan, type IndustrySector } from "@/content/industry-plans";
import IndustrySectionNav from "./IndustrySectionNav";

export default function IndustrySolution({ locale, sector }: { locale: string; sector: IndustrySector }) {
  const c = getIndustryLabels(locale);
  const plan = getIndustryPlan(locale, sector);

  return (
    <div className="pt-32">
      <header className="mx-auto max-w-7xl px-6 pb-16">
        <IndustrySectionNav locale={locale} current={sector} />
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-wide text-accent-blue">{c.direction}</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{plan.title}</h1>
            <p className="text-lg leading-9 text-muted">{plan.description}</p>
            <p className="mt-5 text-sm font-medium leading-8">{plan.audience}</p>
            <p className="mt-7 border-l-2 border-accent-blue/20 pl-5 text-xs leading-7 text-muted">{c.note}</p>
          </div>
          <ExplainerVisual variant={sector} locale={locale} />
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-7 text-2xl font-bold leading-tight md:text-3xl">{c.questions}</h2>
          <ol className="divide-y divide-accent-blue/10 border-y border-accent-blue/10">
            {plan.questions.map((question, index) => <li key={question} className="flex gap-4 py-6"><span className="mt-1 font-mono text-sm text-accent-blue">0{index + 1}</span><p className="leading-8">{question}</p></li>)}
          </ol>
        </div>
        <div>
          <h2 className="mb-7 text-2xl font-bold leading-tight md:text-3xl">{c.data}</h2>
          <dl className="space-y-6">{plan.data.map((item) => <div key={item.title} className="border-l-2 border-accent-blue/15 pl-5"><dt className="mb-2 font-semibold text-accent-blue">{item.title}</dt><dd className="text-sm leading-8 text-muted">{item.detail}</dd></div>)}</dl>
        </div>
      </section>

      <section className="border-y border-accent-blue/10 bg-white px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="mb-4 text-sm font-semibold text-accent-blue">DTS · {plan.industry}</p>
            <h2 className="mb-5 text-2xl font-bold leading-tight md:text-3xl">{plan.capabilityTitle}</h2>
            <p className="mb-6 leading-8 text-muted">{plan.capabilityDetail}</p>
            <ul className="mb-7 space-y-3">{plan.outputs.map((output) => <li key={output} className="flex items-start gap-3 text-sm leading-7"><Icon name="layers" className="mt-1 h-4 w-4 shrink-0 text-accent-blue" />{output}</li>)}</ul>
            <Link href={`/${locale}/products`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{c.products}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
          <details className="group min-w-0 rounded-2xl border border-accent-blue/15 bg-background p-5 md:p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-accent-blue [&::-webkit-details-marker]:hidden">{c.productView}<Icon name="arrowRight" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-90" /></summary>
            <div className="mt-5"><ProductFigure src={plan.image} title={plan.imageTitle} /></div>
          </details>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <h2 className="mb-10 max-w-4xl text-3xl font-bold leading-tight">{c.steps}</h2>
        <ol className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">{plan.steps.map((step, index) => <li key={step.title} className="border-t-2 border-accent-blue/20 pt-5"><p className="mb-5 font-mono text-sm text-accent-blue">0{index + 1}</p><h3 className="mb-4 text-lg font-semibold leading-7">{step.title}</h3><p className="text-sm leading-8 text-muted">{step.detail}</p></li>)}</ol>
      </section>

      <section className="border-y border-accent-blue/10 bg-white px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-5 text-2xl font-bold leading-tight md:text-3xl">{c.acceptance}</h2>
            <p className="mb-6 text-sm leading-7 text-muted">{c.acceptanceNote}</p>
            <ul className="space-y-4">{plan.acceptance.map((item) => <li key={item} className="flex gap-3 text-sm leading-8 text-muted"><span aria-hidden="true" className="mt-3.5 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />{item}</li>)}</ul>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold leading-tight md:text-3xl">{c.boundaries}</h2>
            <ul className="space-y-4">{plan.boundaries.map((item) => <li key={item} className="flex gap-3 text-sm leading-8 text-muted"><Icon name="shield" className="mt-1.5 h-4 w-4 shrink-0 text-accent-blue" />{item}</li>)}</ul>
            <Link href={`/${locale}/security`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{c.security}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="border-t border-accent-blue/10 bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl text-center"><h2 className="mb-5 text-3xl font-bold leading-tight">{c.contactTitle}</h2><p className="mb-8 leading-8 text-muted">{c.contactText}</p><div className="flex flex-wrap items-center justify-center gap-5"><Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-7 py-3 font-semibold text-white transition-colors hover:bg-accent-purple">{c.contact}<Icon name="arrowRight" className="h-4 w-4" /></Link><Link href={`/${locale}/services`} className="text-sm font-semibold text-accent-blue">{c.services}</Link></div><Link href={`/${locale}/industries`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue"><Icon name="arrowRight" className="h-4 w-4 rotate-180" />{c.overview}</Link></div>
      </section>
    </div>
  );
}
