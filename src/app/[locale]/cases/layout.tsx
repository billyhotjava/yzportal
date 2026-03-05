import type { Metadata } from "next";

const meta: Record<string, { title: string; description: string }> = {
  zh: { title: "客户案例", description: "智能制造、能源智能、科研机构 — 行业领军企业的 AI 转型实践。" },
  en: { title: "Case Studies", description: "Smart Manufacturing, Energy Intelligence, Research — AI transformation stories from industry leaders." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = meta[locale] ?? meta.zh;
  return { title: m.title, description: m.description };
}

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
