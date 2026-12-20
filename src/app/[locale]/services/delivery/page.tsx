import type { Metadata } from "next";
import ServicePages from "@/components/services/ServicePages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Project Delivery & Team Enablement" : "项目交付与能力移交", description: locale === "en" ? "From scope and solution design to implementation, checks and team handover. See what each stage delivers." : "从范围、方案到开发验证和团队移交，了解每阶段做什么、交什么。" };
}
export default async function DeliveryPage({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; return <ServicePages locale={locale} delivery />; }
