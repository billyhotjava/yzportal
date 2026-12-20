import type { Metadata } from "next";
import { sectionTitle } from "@/content/brand";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return { title: sectionTitle(locale, t("sectionTitle")), description: t("sectionSubtitle") };
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
