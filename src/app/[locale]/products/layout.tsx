import type { Metadata } from "next";

const meta: Record<string, { title: string; description: string }> = {
  zh: { title: "产品与服务", description: "AI 自动化、AI Agent、企业 Copilot — YZCloud 全栈企业 AI 产品。" },
  en: { title: "Products", description: "AI Automation, AI Agent, Enterprise Copilot — full-stack enterprise AI products by YZCloud." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = meta[locale] ?? meta.zh;
  return { title: m.title, description: m.description };
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
