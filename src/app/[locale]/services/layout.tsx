import type { Metadata } from "next";
import { sectionTitle } from "@/content/brand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: sectionTitle(locale, locale === "en" ? "Consulting & Delivery" : "咨询与交付"), description: locale === "en" ? "Plan a useful first scope, implement DTS capabilities and help your team take ownership." : "从业务问题出发，确定首期范围，实施 DTS 能力，并向团队移交使用与维护方法。" };
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
