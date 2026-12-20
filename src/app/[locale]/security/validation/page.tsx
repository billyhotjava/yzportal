import type { Metadata } from "next";
import SecurityValidationPage from "@/components/security/SecurityValidationPage";
import { getSecurityPageMetadata } from "@/components/security/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const metadata = getSecurityPageMetadata(locale, "validation");
  return { ...metadata, openGraph: metadata };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <SecurityValidationPage locale={locale} />;
}
