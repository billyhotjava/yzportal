import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const hero = await getTranslations({ locale, namespace: "hero" });
  const c = en ? {
    title: "About yuzhicloud", intro: "We build DTS data, AI and knowledge products, and help enterprise teams plan, implement and take ownership of them.",
    method: "The team defines requirements, architecture and acceptance. AI implements tasks within those decisions. Reviews and checks help us see what works and what still needs attention.",
    process: "How we build", productsTitle: "What we build",
    products: [
      { name: "DTS Stack", path: "/products/stack", detail: "Data ingestion, modeling, governance and services for a shared data foundation.", icon: "database" },
      { name: "DTS Studio", path: "/products/studio", detail: "An AI workspace connecting business questions, knowledge and analytical tools.", icon: "bot" },
      { name: "DTS Wiki", path: "/products/wiki", detail: "A place to maintain, find and reuse enterprise documents.", icon: "book" },
    ],
    valuesTitle: "How we work with your team", values: [
      { title: "Start with the work", detail: "Understand the users, business question and available data before choosing a solution.", icon: "target" },
      { title: "Be clear about scope", detail: "Separate existing capabilities, project work and items that still need validation.", icon: "shield" },
      { title: "Show the progress", detail: "Use code, configuration, documents and actual check records to explain what has been done.", icon: "gitBranch" },
      { title: "Make handover practical", detail: "Retain versions and operating guidance so the team can use and maintain the result.", icon: "users" },
    ],
    contactTitle: "Bring a business question", contactText: "We can discuss the product, data and delivery work needed for a useful first step.", contact: "Talk to us", services: "Delivery services",
  } : {
    title: "关于 yuzhicloud", intro: "我们研发 DTS 数据、AI 和知识产品，也帮助企业团队完成方案、实施与能力移交。",
    method: "团队确定需求、架构和验收标准，AI 按任务实现。通过审查和实际检查，说明做到了什么、还有哪些问题。",
    process: "了解我们怎样研发", productsTitle: "我们在做什么",
    products: [
      { name: "DTS Stack", path: "/products/stack", detail: "从数据接入、建模、治理到数据服务，建设共同的数据基础。", icon: "database" },
      { name: "DTS Studio", path: "/products/studio", detail: "连接业务问题、企业知识和分析工具的 AI 工作台。", icon: "bot" },
      { name: "DTS Wiki", path: "/products/wiki", detail: "让企业文档便于维护、查找和重复使用。", icon: "book" },
    ],
    valuesTitle: "我们怎样与团队协作", values: [
      { title: "先理解实际工作", detail: "先看使用角色、业务问题和可用数据，再确定方案。", icon: "target" },
      { title: "把范围讲清楚", detail: "区分已有能力、本次建设内容和仍需验证的事项。", icon: "shield" },
      { title: "用实际产物说进展", detail: "通过代码、配置、文档和检查记录，说明完成情况。", icon: "gitBranch" },
      { title: "让团队便于接手", detail: "保留版本和使用维护方法，支持日常操作与后续改进。", icon: "users" },
    ],
    contactTitle: "带着一个业务问题来", contactText: "一起讨论需要哪些产品、数据和交付工作，先迈出有用的一步。", contact: "联系我们", services: "了解交付服务",
  };

  return (
    <div className="pt-32">
      <header className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-5 text-sm font-semibold tracking-widest text-accent-blue">YZCLOUD</p>
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
          <p className="mb-5 text-xl leading-9">{c.intro}</p>
          <p className="mb-7 leading-8 text-muted">{c.method}</p>
          <Link href={`/${locale}/engineering`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{c.process}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          <p className="mt-7 text-xs leading-7 text-muted">{hero("claimNote")} <Link href={`/${locale}/engineering#scope`} className="font-semibold text-accent-blue underline underline-offset-4">{hero("scopeLink")}</Link></p>
        </div>
        <ExplainerVisual variant="engineering" locale={locale} />
      </header>

      <section className="border-y border-accent-blue/10 bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl"><h2 className="mb-9 text-3xl font-bold">{c.productsTitle}</h2><div className="grid gap-8 md:grid-cols-3">{c.products.map((product) => <article key={product.name} className="border-t-2 border-accent-blue/20 pt-6"><Icon name={product.icon} className="mb-5 h-7 w-7 text-accent-blue" /><h3 className="mb-3 text-xl font-semibold"><Link href={`/${locale}${product.path}`} className="inline-flex items-center gap-3 hover:text-accent-blue">{product.name}<Icon name="arrowRight" className="h-4 w-4 text-accent-blue" /></Link></h3><p className="text-sm leading-8 text-muted">{product.detail}</p></article>)}</div></div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <h2 className="mb-10 text-3xl font-bold">{c.valuesTitle}</h2>
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">{c.values.map((value) => <article key={value.title} className="flex items-start gap-5 border-t border-accent-blue/15 pt-6"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue"><Icon name={value.icon} className="h-5 w-5" /></div><div><h3 className="mb-3 text-lg font-semibold">{value.title}</h3><p className="text-sm leading-8 text-muted">{value.detail}</p></div></article>)}</div>
      </section>

      <section className="border-t border-accent-blue/10 bg-accent-blue/5 px-6 py-16"><div className="mx-auto max-w-3xl text-center"><h2 className="mb-5 text-3xl font-bold">{c.contactTitle}</h2><p className="mb-8 leading-8 text-muted">{c.contactText}</p><div className="flex flex-wrap items-center justify-center gap-6"><Link href={`/${locale}/contact`} className="rounded-full bg-accent-blue px-7 py-3 font-semibold text-white transition-colors hover:bg-accent-purple">{c.contact}</Link><Link href={`/${locale}/services/delivery`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{c.services}<Icon name="arrowRight" className="h-4 w-4" /></Link></div></div></section>
    </div>
  );
}
