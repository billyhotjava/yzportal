import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustrySolution from "@/components/industries/IndustrySolution";
import { getIndustryPlan, industrySectors, isIndustrySector } from "@/content/industry-plans";
import { routing } from "@/i18n/routing";

type IndustryParams = { locale: string; sector: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => industrySectors.map((sector) => ({ locale, sector })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<IndustryParams> }): Promise<Metadata> {
  const { locale, sector } = await params;
  if (!isIndustrySector(sector)) notFound();
  const plan = getIndustryPlan(locale, sector);
  return {
    title: { absolute: `${plan.title} | yuzhicloud` },
    description: plan.description,
    openGraph: { title: plan.title, description: plan.description },
  };
}

export default async function IndustryPage({ params }: { params: Promise<IndustryParams> }) {
  const { locale, sector } = await params;
  if (!isIndustrySector(sector)) notFound();
  return <IndustrySolution locale={locale} sector={sector} />;
}
