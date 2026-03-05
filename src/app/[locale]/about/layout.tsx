import type { Metadata } from "next";

const meta: Record<string, { title: string; description: string }> = {
  zh: { title: "关于我们", description: "以 AI 原生解决方案赋能企业 — 了解 YZCloud 的使命、团队与愿景。" },
  en: { title: "About Us", description: "Empowering enterprises with AI-native solutions — learn about YZCloud's mission, team, and vision." },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = meta[locale] ?? meta.zh;
  return { title: m.title, description: m.description };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
