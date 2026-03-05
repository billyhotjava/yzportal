import type { Metadata } from "next";

const meta: Record<string, { title: string; description: string }> = {
  zh: { title: "核心技术", description: "多智能体、RAG、大语言模型、数据湖、工作流 — YZCloud 前沿 AI 技术栈。" },
  en: { title: "Technology", description: "Multi-Agent, RAG, LLM, Data Lake, Workflow — cutting-edge AI infrastructure by YZCloud." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = meta[locale] ?? meta.zh;
  return { title: m.title, description: m.description };
}

export default function TechnologyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
