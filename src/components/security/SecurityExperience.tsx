import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getSecurityContent } from "@/content/security";
import { getSecurityUI, pillarPages, securityHref } from "./navigation";
import { SecurityContact, SecurityFlow, SecuritySectionNav, SecurityStatusBadge } from "./SecurityShared";

export default function SecurityExperience({ locale }: { locale: string }) {
  const c = getSecurityContent(locale);
  const ui = getSecurityUI(locale);

  return (
    <div className="pt-28">
      <header className="mx-auto max-w-7xl px-6 pb-12">
        <SecuritySectionNav locale={locale} current="overview" />
        <p className="mb-4 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p>
        <h1 className="mb-6 max-w-5xl text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
        <p className="max-w-4xl text-lg leading-9 text-muted">{c.subtitle}</p>
        <p id="review-note" className="mt-6 max-w-4xl scroll-mt-24 text-sm leading-7 text-muted">{c.reviewNote}</p>
      </header>

      <SecurityFlow locale={locale} />

      <section id="capabilities" className="scroll-mt-24 px-6 py-16" aria-labelledby="security-pillars-title">
        <div className="mx-auto max-w-7xl">
          <h2 id="security-pillars-title" className="mb-4 text-3xl font-bold leading-tight">{c.sectionLabels.pillars}</h2>
          <p className="mb-9 max-w-3xl text-sm leading-7 text-muted">{ui.pillarsNote}</p>
          <div className="grid gap-8 md:grid-cols-3">
            {c.pillars.map((pillar, index) => (
              <article key={pillar.id} id={pillar.id} className="scroll-mt-24 border-t-2 border-accent-blue/20 pt-6">
                <p className="mb-4 font-mono text-sm text-accent-blue">0{index + 1}</p>
                <h3 className="mb-4 text-xl font-semibold">{pillar.title}</h3>
                <p className="mb-5 text-sm leading-7 text-muted">{pillar.summary}</p>
                <div className="mb-5 flex flex-wrap gap-2"><SecurityStatusBadge status="implemented">{c.statusLabels.implemented}</SecurityStatusBadge><SecurityStatusBadge status="integration">{c.statusLabels.integration}</SecurityStatusBadge></div>
                <Link href={securityHref(locale, pillarPages[pillar.id])} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{ui.explore}<Icon name="arrowRight" className="h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="acceptance" className="scroll-mt-24 border-t border-accent-blue/10 bg-white px-6 py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl"><div className="mb-4"><SecurityStatusBadge status="verification">{c.sectionLabels.scenarioStatus}</SecurityStatusBadge></div><h2 className="mb-4 text-2xl font-bold">{ui.controlsTitle}</h2><p className="text-sm leading-7 text-muted">{ui.acceptanceSummary}</p></div>
          <Link href={securityHref(locale, "validation")} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white hover:bg-accent-purple">{ui.validation}<Icon name="arrowRight" className="h-4 w-4" /></Link>
        </div>
      </section>

      <SecurityContact locale={locale} />
    </div>
  );
}
