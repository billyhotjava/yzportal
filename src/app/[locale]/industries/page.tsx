import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import IndustrySectionNav from "@/components/industries/IndustrySectionNav";
import ContactSection from "@/components/sections/ContactSection";
import { getIndustryLabels, getIndustryPlan, industrySectors } from "@/content/industry-plans";
import { industryColor } from "@/content/palette";

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industries" });
  const c = getIndustryLabels(locale);

  return (
    <div className="pt-28">
      <div className="max-w-7xl mx-auto px-6">
        <IndustrySectionNav locale={locale} />
        <SectionHeader as="h1" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industrySectors.map((sector) => {
            const plan = getIndustryPlan(locale, sector);
            return (
              <Link key={sector} href={`/${locale}/industries/${sector}`} className="card group p-8 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <IconBadge name={plan.icon} color={industryColor[sector]} size="lg" />
                  <h2 className="text-2xl font-bold">{plan.industry}</h2>
                </div>
                <p className="font-semibold mb-4">{plan.focus}</p>
                <ul className="space-y-2 mb-6">
                  {plan.outputs.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-muted">
                      <Icon name="check" className="w-4 h-4 mt-0.5 shrink-0 text-accent-green" />
                      {o}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:text-primary-hover">
                  {c.explore}
                  <Icon name="arrowRight" className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
