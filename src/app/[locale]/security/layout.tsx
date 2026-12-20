import type { Metadata } from "next";
import { sectionTitle } from "@/content/brand";
import { getSecurityContent } from "@/content/security";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getSecurityContent(locale);
  return {
    title: sectionTitle(locale, locale === "en" ? "Data & AI Security" : "数据与 AI 安全"),
    description: c.subtitle,
    openGraph: { title: c.title, description: c.subtitle },
  };
}

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
