import type { Metadata } from "next";
import SecurityPillarPage from "@/components/security/SecurityPillarPage";
import { getSecurityPageMetadata } from "@/components/security/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const metadata = getSecurityPageMetadata(locale, "execution");
  return { ...metadata, openGraph: metadata };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <SecurityPillarPage locale={locale} pillarId="controlled-execution" />;
}
