import type { Metadata } from "next";
import { sectionTitle } from "@/content/brand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: sectionTitle(locale, locale === "en" ? "Consulting & Delivery" : "咨询与交付"), description: locale === "en" ? "First-phase scoping, DTS implementation, and handover of operation and maintenance to the client team." : "根据业务问题确定首期范围，实施 DTS 产品能力，并向客户团队移交使用与维护方法。" };
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
