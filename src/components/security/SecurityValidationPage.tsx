import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";
import { getSecurityContent } from "@/content/security";
import SecurityControls from "./SecurityControls";
import { getSecurityUI } from "./navigation";
import { SecurityContact, SecuritySectionNav, SecurityStatusBadge } from "./SecurityShared";

export default function SecurityValidationPage({ locale }: { locale: string }) {
  const c = getSecurityContent(locale);
  const ui = getSecurityUI(locale);

  return (
    <div className="pt-28">
      <header className="mx-auto max-w-7xl px-6 pb-12">
        <SecuritySectionNav locale={locale} current="validation" />
        <div className="grid items-center gap-9 lg:grid-cols-[0.85fr_1.15fr]">
          <div><p className="mb-4 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p><h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{ui.controlsTitle}</h1><p className="text-lg leading-9 text-muted">{ui.controlsDescription}</p><p className="mt-6 text-xs leading-7 text-muted">{c.reviewNote}</p><a href="#acceptance" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{ui.acceptance}<Icon name="arrowRight" className="h-4 w-4" /></a></div>
          <ExplainerVisual variant="security" locale={locale} compact />
        </div>
      </header>

      <section id="controls" className="scroll-mt-24 border-y border-accent-blue/10 bg-white px-6 py-14" aria-labelledby="security-controls-title"><div className="mx-auto max-w-7xl"><h2 id="security-controls-title" className="mb-4 text-3xl font-bold">{c.sectionLabels.controls}</h2><p className="mb-8 max-w-3xl text-sm leading-7 text-muted">{c.sectionLabels.controlsIntro}</p><SecurityControls locale={locale} /></div></section>

      <section id="acceptance" className="scroll-mt-24 px-6 py-16" aria-labelledby="security-acceptance-title">
        <div className="mx-auto max-w-7xl"><h2 id="security-acceptance-title" className="mb-4 text-3xl font-bold leading-tight">{c.sectionLabels.scenarios}</h2><p className="mb-8 max-w-3xl text-sm leading-7 text-muted">{c.sectionLabels.scenariosIntro}</p><div className="grid items-start gap-x-8 border-t border-accent-blue/15 md:grid-cols-2">
          {c.scenarios.map((scenario, index) => <details key={scenario.id} id={scenario.id} open={index === 0} className="group scroll-mt-24 border-b border-accent-blue/15"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 outline-offset-[-4px] [&::-webkit-details-marker]:hidden"><span className="flex min-w-0 items-start gap-4"><span aria-hidden="true" className="mt-0.5 font-mono text-sm text-accent-blue">0{index + 1}</span><span className="min-w-0"><span className="block text-base font-semibold leading-7">{scenario.title}</span><span className="mt-2 inline-flex"><SecurityStatusBadge status="verification">{c.sectionLabels.scenarioStatus}</SecurityStatusBadge></span></span></span><Icon name="arrowRight" className="mt-1 h-5 w-5 shrink-0 text-accent-blue transition-transform group-open:rotate-90" /></summary><div className="pb-6"><dl className="grid gap-5 border-t border-accent-blue/10 pt-5"><div><dt className="mb-3 text-sm font-semibold text-muted">{c.sectionLabels.attempt}</dt><dd className="text-sm leading-7">{scenario.attempt}</dd></div><div><dt className="mb-3 text-sm font-semibold text-accent-blue">{c.sectionLabels.expected}</dt><dd className="text-sm leading-7">{scenario.expected}</dd></div></dl></div></details>)}
        </div></div>
      </section>

      <SecurityContact locale={locale} />
    </div>
  );
}
