import type { Metadata } from "next";
import { getEngineeringContent } from "@/components/engineering/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getEngineeringContent(locale);
  return {
    title: { absolute: locale === "en" ? "Engineering Approach | yuzhicloud" : "研发方法概览 | yuzhicloud" },
    description: c.description,
    openGraph: { title: c.title, description: c.description },
  };
}

export default function EngineeringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
