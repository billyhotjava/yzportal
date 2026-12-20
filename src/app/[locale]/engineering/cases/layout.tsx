import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === "en" ? "Engineering Practice" : "工程实践";
  const description = locale === "en"
    ? "Architecture validation, CI controls and traceable releases, documented through engineering records and downloadable sanitized evidence."
    : "通过真实工程记录了解架构边界验证、持续集成控制与版本发布实践，查看做法、范围和结果，并下载公开脱敏证据。";
  return { title: { absolute: `${title} | yuzhicloud` }, description, openGraph: { title, description } };
}

export default function EngineeringCasesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
