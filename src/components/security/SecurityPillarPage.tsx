import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";
import { getSecurityContent } from "@/content/security";
import SecurityControls from "./SecurityControls";
import { getSecurityUI, pillarPages, relatedControlIds, securityHref, type SecurityPillarId } from "./navigation";
import { SecurityContact, SecurityReviewReference, SecuritySectionNav, SecurityStatusBadge } from "./SecurityShared";

export default function SecurityPillarPage({ locale, pillarId }: { locale: string; pillarId: SecurityPillarId }) {
  const c = getSecurityContent(locale);
  const ui = getSecurityUI(locale);
  const pillar = c.pillars.find((item) => item.id === pillarId)!;

  return (
    <div className="pt-28">
      <header className="mx-auto max-w-7xl px-6 pb-12">
        <SecuritySectionNav locale={locale} current={pillarPages[pillarId]} />
        <div className="grid items-center gap-9 lg:grid-cols-[0.85fr_1.15fr]">
          <div><p className="mb-4 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p><h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{pillar.title}</h1><p className="text-lg leading-9 text-muted">{pillar.summary}</p><SecurityReviewReference locale={locale} /></div>
          <div>{pillarId === "controlled-execution" && <div className="mb-4"><SecurityStatusBadge status="verification">{locale === "en" ? "Call pattern · Validation pending" : "调用关系示意 · 待验证"}</SecurityStatusBadge></div>}<ExplainerVisual variant={pillarId === "controlled-execution" ? "agent" : "security"} locale={locale} compact /></div>
        </div>
      </header>

      <section id="capabilities" className="scroll-mt-24 border-y border-accent-blue/10 bg-white px-6 py-14" aria-labelledby="security-pillar-implementation">
        <div className="mx-auto max-w-7xl">
          <h2 id="security-pillar-implementation" className="mb-9 text-2xl font-bold leading-tight md:text-3xl">{ui.implementation}</h2>
          <dl className="grid gap-9 lg:grid-cols-3 lg:gap-10">
            <div><dt className="mb-5"><SecurityStatusBadge status="implemented">{c.sectionLabels.existing}</SecurityStatusBadge></dt><dd><ul className="space-y-4 text-sm leading-8">{pillar.existing.map((item) => <li key={item} className="flex items-start gap-3"><span aria-hidden="true" className="mt-3.5 h-1 w-1 shrink-0 rounded-full bg-accent-green" />{item}</li>)}</ul></dd></div>
            <div className="border-t border-accent-blue/15 pt-5 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0"><dt className="mb-5 font-semibold text-accent-blue">{c.sectionLabels.scope}</dt><dd className="text-sm leading-8 text-muted">{pillar.scope}</dd></div>
            <div className="border-t border-accent-blue/15 pt-5 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0"><dt className="mb-5 font-semibold text-[#895A10]">{c.sectionLabels.pending}</dt><dd><ul className="space-y-4 text-sm leading-8 text-muted">{pillar.pending.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
          </dl>
        </div>
      </section>

      <section className="px-6 py-16" aria-labelledby="security-related-controls">
        <div className="mx-auto max-w-7xl"><h2 id="security-related-controls" className="mb-4 text-3xl font-bold">{ui.related}</h2><p className="mb-8 max-w-3xl text-sm leading-7 text-muted">{ui.relatedIntro}</p><SecurityControls locale={locale} controlIds={relatedControlIds[pillarId]} filterable={false} /><div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-accent-blue"><Link href={securityHref(locale, "validation") + "#acceptance"} className="inline-flex items-center gap-2">{ui.acceptance}<Icon name="arrowRight" className="h-4 w-4" /></Link><Link href={securityHref(locale)}>{ui.overview}</Link></div></div>
      </section>

      <SecurityContact locale={locale} />
    </div>
  );
}
