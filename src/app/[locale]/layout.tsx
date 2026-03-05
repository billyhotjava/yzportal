import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

const meta: Record<string, { title: string; description: string }> = {
  zh: {
    title: "YZCloud - 企业 AI Agent 平台",
    description: "Agent 原生平台，赋能自动化、数据智能与企业 AI。构建企业 AI 大脑。",
  },
  en: {
    title: "YZCloud - Enterprise AI Agent Platform",
    description: "Agent-native platform for automation, data intelligence, and enterprise AI. Build your enterprise AI brain.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = meta[locale] ?? meta.zh;
  return {
    title: { default: m.title, template: `%s | YZCloud` },
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      siteName: "YZCloud",
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = (await import(`@/i18n/messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Header />
      <main>{children}</main>
      <Footer />
    </NextIntlClientProvider>
  );
}
