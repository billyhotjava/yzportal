import type { Metadata } from "next";
import { sectionTitle } from "@/content/brand";
import { getEngineeringContent } from "@/components/engineering/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getEngineeringContent(locale);
  return {
    title: sectionTitle(locale, locale === "en" ? "Engineering Approach" : "研发方法概览"),
    description: c.description,
    openGraph: { title: c.title, description: c.description },
  };
}

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
