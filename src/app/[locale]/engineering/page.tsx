import Link from "next/link";
import EngineeringSectionNav from "@/components/engineering/EngineeringSectionNav";
import { getEngineeringContent } from "@/components/engineering/content";
import { getEngineeringCases } from "@/content/engineering-cases";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

export default async function EngineeringPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getEngineeringContent(locale);
  const cases = getEngineeringCases(locale);

  return (
    <div className="pt-32">
      <header className="mx-auto max-w-7xl px-6">
        <EngineeringSectionNav locale={locale} current="overview" />
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p>
            <h1 className="mb-7 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
            <p className="max-w-3xl text-lg leading-9 text-muted">{c.description}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={`/${locale}/engineering/process`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-purple">{c.processLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
              <Link href={`/${locale}/engineering/cases`} className="inline-flex items-center gap-2 rounded-full border border-accent-blue/25 bg-white px-6 py-3 text-sm font-semibold text-accent-blue transition-colors hover:bg-accent-blue/5">{c.casesLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            </div>
          </div>
          <aside className="rounded-3xl border border-accent-blue/15 bg-white p-8 shadow-[0_16px_60px_rgba(20,111,188,0.06)] md:p-10">
            <p className="text-sm font-semibold text-accent-blue">{c.scopeLabel}</p>
            <p className="my-6 text-7xl font-bold tracking-tight text-accent-blue md:text-8xl">100<span className="text-5xl">%</span></p>
            <p className="mb-5 text-xl font-semibold leading-8">{c.scopeItems[0].title}</p>
            <p className="text-sm leading-7 text-muted">{locale === "en" ? "Proprietary product code; frameworks and third-party dependencies are excluded." : "自研产品代码口径，开源框架与第三方依赖除外。"}</p>
            <a href="#scope" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{locale === "en" ? "Read the scope and responsibilities" : "了解口径与责任边界"}<Icon name="arrowRight" className="h-4 w-4" /></a>
          </aside>
        </div>
      </header>

      <section className="mt-20 border-y border-accent-blue/10 bg-white px-6 py-16 md:mt-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 max-w-3xl text-3xl font-bold leading-tight">{c.valueTitle}</h2>
          <div className="grid gap-8 md:grid-cols-3 md:gap-12">
            {c.values.map((value, index) => (
              <div key={value.title} className="border-t-2 border-accent-blue/20 pt-6">
                <span className="font-mono text-sm text-accent-blue">0{index + 1}</span>
                <h3 className="mb-4 mt-4 text-xl font-semibold">{value.title}</h3>
                <p className="leading-8 text-muted">{value.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="max-w-2xl text-3xl font-bold leading-tight">{c.overviewProcessTitle}</h2>
            <p className="max-w-2xl leading-8 text-muted">{c.overviewProcessIntro}</p>
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-2">
          <ExplainerVisual variant="engineering" locale={locale} compact />
          <ol className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
            {c.stages.map((stage, index) => (
              <li key={stage.id} className="border-t border-accent-blue/20 pt-5">
                <p className="mb-3 font-mono text-sm text-accent-blue">0{index + 1}</p>
                <h3 className="mb-3 text-lg font-semibold">{stage.title}</h3>
                <p className="text-sm leading-7 text-muted">{stage.summary}</p>
              </li>
            ))}
          </ol>
          </div>
          <Link href={`/${locale}/engineering/process`} className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-accent-purple">{c.processLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="border-y border-accent-blue/10 bg-white px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="mb-5 text-3xl font-bold leading-tight">{c.evidenceTitle}</h2>
            <p className="mb-7 leading-8 text-muted">{c.evidenceIntro}</p>
            <Link href={`/${locale}/engineering/cases`} className="inline-flex items-center gap-2 font-semibold text-accent-blue">{c.casesLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
          <div className="border-t border-accent-blue/15">
            {cases.map((item) => (
              <Link key={item.id} href={`/${locale}/engineering/cases#${item.id}`} className="group block border-b border-accent-blue/15 py-6">
                <div className="mb-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs"><p className="font-semibold tracking-wide text-accent-blue">{item.category}</p><time dateTime={item.date} className="text-muted">{item.date}</time></div>
                <div className="flex items-start justify-between gap-5"><h3 className="text-lg font-semibold leading-7 group-hover:text-accent-blue">{item.title}</h3><Icon name="arrowRight" className="mt-1 h-5 w-5 shrink-0 text-accent-blue" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="scope" className="scroll-mt-24 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl rounded-3xl border border-accent-blue/15 bg-white p-6 md:p-10">
          <p className="mb-3 text-sm font-semibold text-accent-blue">{c.scopeLabel}</p>
          <h2 className="mb-8 text-2xl font-bold md:text-3xl">{c.scopeTitle}</h2>
          <dl className="divide-y divide-accent-blue/10">
            {c.scopeItems.map((item) => <div key={item.title} className="grid gap-3 py-6 first:pt-0 md:grid-cols-[1fr_2fr] md:gap-10"><dt className="font-semibold leading-8">{item.title}</dt><dd className="leading-8 text-muted">{item.detail}</dd></div>)}
          </dl>
          <p className="mt-5 border-t border-accent-blue/10 pt-6 text-sm leading-7 text-muted">{c.scopeNote}</p>
        </div>
      </section>

      <section className="border-t border-accent-blue/10 bg-accent-blue/5 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-5 text-3xl font-bold leading-tight">{c.contactTitle}</h2>
          <p className="mb-8 leading-8 text-muted">{c.contactText}</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-7 py-3 font-semibold text-white hover:bg-accent-purple">{c.contactAction}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            <Link href={`/${locale}/products`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{c.productsLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
