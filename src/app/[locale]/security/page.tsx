import type { Metadata } from "next";
import SecurityExperience from "@/components/security/SecurityExperience";
import { getSecurityPageMetadata } from "@/components/security/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const metadata = getSecurityPageMetadata(locale, "overview");
  return { ...metadata, openGraph: metadata };
}

export default async function SecurityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <SecurityExperience locale={locale} />;
}
