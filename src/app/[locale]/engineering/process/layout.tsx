import type { Metadata } from "next";
import { getEngineeringContent } from "@/components/engineering/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getEngineeringContent(locale);
  const title = locale === "en" ? "Development Process" : "研发流程";
  return {
    title: { absolute: `${title} | yuzhicloud` },
    description: c.processPageDescription,
    openGraph: { title: c.processPageTitle, description: c.processPageDescription },
  };
}

export default function EngineeringProcessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
