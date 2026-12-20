import Link from "next/link";
import Icon from "@/components/ui/Icon";
import IndustrySectionNav from "@/components/industries/IndustrySectionNav";
import { getIndustryLabels, getIndustryPlan, industrySectors } from "@/content/industry-plans";

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getIndustryLabels(locale);

  return (
    <div className="pb-20 pt-32">
      <header className="mx-auto max-w-7xl px-6">
        <IndustrySectionNav locale={locale} />
        <p className="mb-5 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p>
        <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
        <p className="max-w-3xl text-lg leading-9 text-muted">{c.description}</p>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {industrySectors.map((sector) => {
            const plan = getIndustryPlan(locale, sector);
            return (
              <article key={sector} className="flex flex-col rounded-2xl border border-accent-blue/15 bg-white p-7 md:p-8">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue"><Icon name={plan.icon} /></div>
                <h2 className="mb-2 text-2xl font-semibold">{plan.industry}</h2>
                <p className="mb-5 font-medium leading-7 text-accent-blue">{plan.focus}</p>
                <p className="mb-6 text-sm leading-8 text-muted">{plan.description}</p>
                <ul className="mb-7 space-y-3 border-t border-accent-blue/10 pt-5">{plan.outputs.map((output) => <li key={output} className="flex items-start gap-2 text-sm leading-7"><span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />{output}</li>)}</ul>
                <Link href={`/${locale}/industries/${sector}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-accent-purple">{c.explore}<Icon name="arrowRight" className="h-4 w-4" /></Link>
              </article>
            );
          })}
        </div>
        <p className="mt-7 max-w-4xl text-sm leading-8 text-muted">{c.note}</p>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-7 rounded-2xl border border-accent-blue/15 bg-accent-blue/5 p-7 md:p-10 lg:flex-row lg:items-center"><div className="max-w-3xl"><h2 className="mb-4 text-2xl font-bold">{c.contactTitle}</h2><p className="leading-8 text-muted">{c.contactText}</p></div><Link href={`/${locale}/contact`} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-purple lg:self-center">{c.contact}<Icon name="arrowRight" className="h-4 w-4" /></Link></div>
      </section>
    </div>
  );
}
