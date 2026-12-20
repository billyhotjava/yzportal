import type { Metadata } from "next";
import { sectionTitle } from "@/content/brand";
import { getIndustryLabels } from "@/content/industry-plans";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = getIndustryLabels(locale);
  const title = locale === "en" ? "Industry Solutions" : "行业解决方案";
  return { title: sectionTitle(locale, title), description: c.description, openGraph: { title, description: c.description } };
}

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
