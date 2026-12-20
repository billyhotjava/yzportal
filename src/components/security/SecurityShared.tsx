import Link from "next/link";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";
import { getSecurityContent, type SecurityStatus } from "@/content/security";
import { getSecurityNavigation, getSecurityUI, securityHref, type SecurityPageKey } from "./navigation";

const statusClasses: Record<SecurityStatus, string> = {
  implemented: "border-accent-green/20 bg-accent-green/5 text-accent-green",
  integration: "border-[#B47A20]/20 bg-[#FFF7E8] text-[#895A10]",
  verification: "border-[#64748B]/20 bg-[#F1F5F9] text-[#52667B]",
};

export function SecurityStatusBadge({ status, children }: { status: SecurityStatus; children: React.ReactNode }) {
  return <span className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold leading-5 ${statusClasses[status]}`}><span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />{children}</span>;
}

export function SecuritySectionNav({ locale, current }: { locale: string; current: SecurityPageKey }) {
  const ui = getSecurityUI(locale);
  return (
    <nav aria-label={ui.sectionNav} className="mb-10 flex flex-wrap gap-2 border-b border-accent-blue/15 pb-5">
      {getSecurityNavigation(locale).map((item) => (
        <Link key={item.key} href={securityHref(locale, item.key)} aria-current={item.key === current ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${item.key === current ? "bg-accent-blue text-white" : "text-muted hover:bg-white hover:text-accent-blue"}`}>{item.label}</Link>
      ))}
    </nav>
  );
}

export function SecurityFlow({ locale }: { locale: string }) {
  const c = getSecurityContent(locale);
  const ui = getSecurityUI(locale);
  return (
    <section className="border-y border-accent-blue/10 bg-white px-6 py-14" aria-labelledby="security-flow-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl"><p className="mb-3 text-sm font-semibold text-accent-blue">{ui.flowGoal}</p><h2 id="security-flow-title" className="mb-4 text-2xl font-bold leading-tight md:text-3xl">{c.flow.title}</h2><p className="text-sm leading-7 text-muted">{c.flow.description}</p></div>
          <div className="shrink-0"><SecurityStatusBadge status="verification">{c.statusLabels.verification}</SecurityStatusBadge></div>
        </div>
        <div className="grid items-center gap-9 lg:grid-cols-2">
          <ExplainerVisual variant="security" locale={locale} compact />
          <ol aria-label={ui.flowLabel} className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
            {c.flow.steps.map((step, index) => <li key={step.title} className="border-t border-accent-blue/15 pt-4"><p className="mb-2 font-mono text-xs text-accent-blue">0{index + 1}</p><h3 className="mb-2 text-sm font-semibold leading-7">{step.title}</h3><p className="text-sm leading-7 text-muted">{step.detail}</p></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function SecurityReviewReference({ locale }: { locale: string }) {
  const c = getSecurityContent(locale);
  const date = c.reviewNote.match(/\d{4}-\d{2}-\d{2}/)?.[0];
  return <p className="mt-5 text-xs leading-7 text-muted">{locale === "en" ? "Source review" : "源码核对"}{date ? ` · ${date}` : ""}<span aria-hidden="true" className="mx-2">·</span><Link href={securityHref(locale) + "#review-note"} className="text-accent-blue underline underline-offset-4">{locale === "en" ? "Review scope" : "查看核对范围"}</Link></p>;
}

export function SecurityContact({ locale }: { locale: string }) {
  const c = getSecurityContent(locale);
  const ui = getSecurityUI(locale);
  return (
    <section className="border-t border-accent-blue/10 bg-accent-blue/5 px-6 py-16">
      <div className="mx-auto max-w-3xl text-center"><p className="mb-4 text-xs font-semibold tracking-widest text-accent-blue">{ui.contactEyebrow}</p><h2 className="mb-5 text-3xl font-bold leading-tight">{c.sectionLabels.contact}</h2><p className="mb-7 leading-8 text-muted">{c.sectionLabels.contactText}</p><Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-7 py-3 font-semibold text-white transition-colors hover:bg-accent-purple">{c.sectionLabels.contactAction}<Icon name="arrowRight" className="h-4 w-4" /></Link><div className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-semibold text-accent-blue"><Link href={`/${locale}/engineering`}>{c.sectionLabels.engineering}</Link><Link href={`/${locale}/products`}>{c.sectionLabels.products}</Link></div></div>
    </section>
  );
}
