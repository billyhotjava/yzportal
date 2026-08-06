import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "industries" });
  return { title: t("sectionTitle"), description: t("sectionSubtitle") };
}

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
