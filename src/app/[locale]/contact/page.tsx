import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import SectionNavigation from "@/components/ui/SectionNavigation";
import Icon from "@/components/ui/Icon";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Contact & Product Demo" : "联系与预约演示", description: locale === "en" ? "Discuss a business question, explore DTS and plan a useful first scope." : "沟通业务问题，了解 DTS 产品，一起确定首期范围。" };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const t = await getTranslations({ locale, namespace: "contact" });
  const c = en ? {
    title: "What would you like to solve?", intro: "Tell us about your goal, data and working environment. We can discuss a relevant product demo and a useful first scope.",
    emailTitle: "Start with an email", emailText: "A short introduction is enough. The button opens a draft in your mail application.", action: "Write an enquiry", subject: "DTS product demo and project enquiry",
    topicsTitle: "Three useful things to share", topics: [
      { title: "The question", detail: "Who needs help, what do they do today, and what would a useful result look like?" },
      { title: "The data and systems", detail: "Which sources, access limits, model hosting or deployment conditions matter?" },
      { title: "The first conversation", detail: "Which product capabilities would you like to see, and what should we discuss first?" },
    ],
    afterTitle: "From an introduction to a first plan", after: ["Understand the question", "Choose a relevant demo", "Discuss a first scope"],
    products: "Explore products", security: "Data & AI security", services: "Delivery services",
    body: ["Business question:", "", "Data and systems:", "", "Demo interests:", ""].join("\n"),
  } : {
    title: "介绍一下，您想解决什么问题", intro: "从业务目标、数据范围和运行环境开始，一起确认合适的产品演示和首期工作。",
    emailTitle: "发封邮件，聊聊需求", emailText: "简单介绍即可。下方按钮会在您的邮件客户端打开一份咨询草稿。", action: "撰写咨询邮件", subject: "DTS 产品演示与项目咨询",
    topicsTitle: "可以先说这三件事", topics: [
      { title: "业务问题", detail: "谁在使用，现在怎么做，希望看到什么结果？" },
      { title: "数据与系统", detail: "有哪些数据来源、权限限制、模型部署和运行条件？" },
      { title: "交流重点", detail: "想先看哪些产品能力，哪些事项需要一起讨论？" },
    ],
    afterTitle: "从一次交流，到初步方向", after: ["了解业务问题", "选择演示重点", "讨论首期范围"],
    products: "了解产品", security: "数据与 AI 安全", services: "交付服务",
    body: ["业务问题：", "", "数据与系统：", "", "希望演示的内容：", ""].join("\n"),
  };
  const email = t("emailValue");
  const enquiry = `mailto:${email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}`;

  return (
    <div className="px-6 pb-20 pt-28">
      <div className="mx-auto max-w-7xl">
        <SectionNavigation locale={locale} section="services" current="/contact" />
        <header className="mb-12 max-w-4xl"><p className="mb-4 text-sm font-semibold tracking-widest text-accent-blue">{locale === "en" ? "CONTACT YUZHI" : "联系煜知智能"}</p><h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1><p className="text-lg leading-9 text-muted">{c.intro}</p></header>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="self-start rounded-3xl border border-accent-blue/15 bg-white p-7 shadow-[0_12px_40px_rgba(20,111,188,0.05)] md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-blue/10 text-accent-blue"><Icon name="mail" className="h-7 w-7" /></div>
            <h2 className="mb-4 text-2xl font-bold">{c.emailTitle}</h2>
            <a href={`mailto:${email}`} className="break-all text-lg font-semibold text-accent-blue underline underline-offset-4">{email}</a>
            <p className="mb-8 mt-5 text-sm leading-8 text-muted">{c.emailText}</p>
            <a href={enquiry} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-purple">{c.action}<Icon name="arrowRight" className="h-4 w-4" /></a>
          </section>
          <section>
            <h2 className="mb-6 text-2xl font-bold">{c.topicsTitle}</h2>
            <ol className="divide-y divide-accent-blue/10 border-y border-accent-blue/10">{c.topics.map((topic, index) => <li key={topic.title} className="flex gap-5 py-6"><span className="mt-1 font-mono text-sm text-accent-blue">0{index + 1}</span><div><h3 className="mb-2 text-lg font-semibold">{topic.title}</h3><p className="text-sm leading-8 text-muted">{topic.detail}</p></div></li>)}</ol>
          </section>
        </div>

        <section className="mt-14 rounded-2xl border border-accent-blue/15 bg-accent-blue/5 p-6 md:p-8"><h2 className="mb-6 text-xl font-semibold">{c.afterTitle}</h2><ol className="grid gap-4 sm:grid-cols-3">{c.after.map((step, index) => <li key={step} className="flex items-center gap-3 rounded-xl border border-accent-blue/10 bg-white px-4 py-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-blue/10 font-mono text-xs text-accent-blue">{index + 1}</span><span className="text-sm font-medium leading-6">{step}</span></li>)}</ol></section>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-accent-blue/15 pt-8 text-sm font-semibold text-accent-blue"><Link href={`/${locale}/products`}>{c.products} →</Link><Link href={`/${locale}/services/delivery`}>{c.services} →</Link><Link href={`/${locale}/security`}>{c.security} →</Link></div>
      </div>
    </div>
  );
}
