import Link from "next/link";
import EngineeringProcess from "@/components/engineering/EngineeringProcess";
import EngineeringSectionNav from "@/components/engineering/EngineeringSectionNav";
import { getEngineeringContent } from "@/components/engineering/content";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

export default async function EngineeringProcessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = getEngineeringContent(locale);

  return (
    <div className="pb-20 pt-32">
      <header className="mx-auto max-w-7xl px-6">
        <EngineeringSectionNav locale={locale} current="process" />
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div><p className="mb-5 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p><h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{c.processPageTitle}</h1><p className="text-lg leading-9 text-muted">{c.processPageDescription}</p></div>
          <ExplainerVisual variant="engineering" locale={locale} compact />
        </div>
      </header>

      <EngineeringProcess withIntro={false} />

      <aside className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl border border-accent-blue/15 bg-white p-6 md:p-8">
          <p className="max-w-4xl text-sm leading-8 text-muted">{c.processScopeNote}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-accent-blue">
            <Link href={`/${locale}/engineering/cases`} className="inline-flex items-center gap-2">{c.casesLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
            <Link href={`/${locale}/engineering#scope`} className="inline-flex items-center gap-2">{c.scopeLabel}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
