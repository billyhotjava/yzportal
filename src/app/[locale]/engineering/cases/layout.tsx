import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === "en" ? "Engineering Practice" : "工程实践";
  const description = locale === "en"
    ? "Architecture validation, CI controls and traceable releases, documented through engineering records and downloadable sanitized evidence."
    : "架构边界验证、持续集成控制与版本发布实践的工程记录，包含做法、范围、结果及脱敏证据下载。";
  return { title, description, openGraph: { title, description } };
}

export default function EngineeringCasesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
