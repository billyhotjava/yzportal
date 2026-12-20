import Link from "next/link";
import SectionNavigation from "@/components/ui/SectionNavigation";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

export default async function ServicePages({ locale, delivery = false }: { locale: string; delivery?: boolean }) {
  const en = locale === "en";
  const c = en ? {
    title: delivery ? "From project scope to team handover" : "Build around a useful business goal",
    intro: delivery ? "Agree on what each stage delivers and how to check it. Hand over the product, configuration and guidance the team needs to use it." : "Start with the problem, available data and a manageable first scope. We help plan, implement and hand over DTS-based solutions.",
    offers: [
      { icon: "compass", title: "Business and technical discovery", detail: "Clarify users, questions, systems and data. Agree on the first scope and an implementation plan." },
      { icon: "layers", title: "Platform implementation", detail: "Configure DTS data, AI and knowledge capabilities, connect the required interfaces and check the agreed workflows." },
      { icon: "book", title: "Training and handover", detail: "Walk through configuration, common tasks and troubleshooting. Provide the operating documents agreed for the project." },
    ],
    stagesTitle: "What happens at each stage",
    phases: [
      { title: "Agree on scope", detail: "Choose users and business questions. Review data availability and agree on acceptance samples.", output: "Scope, data sources, roles and acceptance checklist" },
      { title: "Design the solution", detail: "Define models, interfaces, deployment conditions and access rules before implementation.", output: "Solution design, interface definitions and integration plan" },
      { title: "Implement and check", detail: "Develop and configure the agreed features. Record checks, findings and corrections.", output: "Code and configuration, verification records and open items" },
      { title: "Release and hand over", detail: "Check the released version and common tasks. Explain configuration, operations and maintenance.", output: "Release record, operating guides and team walkthroughs" },
    ],
    output: "Deliverables", conditionsTitle: "What we need to agree together",
    conditions: [
      { title: "Data and accounts", detail: "Source interfaces, available records, user roles and permitted access." },
      { title: "The running environment", detail: "Model hosting, network destinations, deployment conditions and operating ownership." },
      { title: "Acceptance and maintenance", detail: "Samples, checks, known limitations and how the team will handle follow-up work." },
    ],
    nextTitle: "See the delivery path", nextDetail: "Review the stages, what your team receives and the conditions to settle before work begins.", nextAction: "Delivery and team handover",
    process: "Development process", validation: "Security acceptance targets", contact: "Discuss a project", contactText: "Bring one business question and the systems around it. We can work out a useful first step.",
  } : {
    title: delivery ? "从项目范围，到团队接手" : "围绕一个有用的业务目标开展建设",
    intro: delivery ? "先说清每阶段交什么、怎么核对，再把产品、配置和使用维护方法交给团队。" : "先看要解决的问题、可用数据和首期范围，再按阶段完成方案、开发、验证与移交。",
    offers: [
      { icon: "compass", title: "业务与技术咨询", detail: "梳理使用角色、业务问题、系统和数据，确定首期范围与实施路径。" },
      { icon: "layers", title: "平台实施与集成", detail: "配置 DTS 的数据、AI 和知识能力，开发必要接口，按约定场景检查功能。" },
      { icon: "book", title: "培训与维护移交", detail: "用日常操作讲清配置、常见问题和维护方法，交付约定的使用文档。" },
    ],
    stagesTitle: "每阶段做什么，交什么",
    phases: [
      { title: "确定范围", detail: "选定角色和业务问题，检查数据条件，约定验收样本。", output: "范围清单、数据来源、使用角色与验收清单" },
      { title: "设计方案", detail: "明确模型、接口、部署条件和权限规则，再开始实施。", output: "方案说明、接口定义与集成计划" },
      { title: "开发与验证", detail: "开发、配置约定功能，记录检查结果、发现的问题和修正。", output: "代码与配置、验证记录和待处理事项" },
      { title: "发布与移交", detail: "核对发布版本和常用流程，讲清配置、操作与维护方法。", output: "发布记录、操作文档与团队培训" },
    ],
    output: "交付内容", conditionsTitle: "需要一起确认的条件",
    conditions: [
      { title: "数据与账号", detail: "来源接口、可用记录、使用角色和访问范围。" },
      { title: "运行环境", detail: "模型部署、网络访问目标、部署条件和运维责任。" },
      { title: "验收与维护", detail: "样本、检查方法、已知边界，以及后续问题由谁处理。" },
    ],
    nextTitle: "看看具体怎样交付", nextDetail: "了解各阶段的工作和产出，以及动手前需要共同确认的条件。", nextAction: "项目交付与能力移交",
    process: "查看研发流程", validation: "查看安全验收目标", contact: "讨论项目需求", contactText: "带着一个业务问题和相关系统情况来，一起确定有用的第一步。",
  };

  return (
    <div className="px-6 pb-20 pt-28">
      <div className="mx-auto max-w-7xl">
        <SectionNavigation locale={locale} section="services" current={delivery ? "/services/delivery" : "/services"} />
        <header className="mb-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-widest text-accent-blue">FDE · {en ? "CONSULTING & DELIVERY" : "咨询与交付"}</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h1>
            <p className="max-w-3xl text-lg leading-9 text-muted">{c.intro}</p>
          </div>
          <ExplainerVisual variant="delivery" locale={locale} compact={!delivery} />
        </header>

        {delivery ? (
          <>
            <section aria-labelledby="delivery-stages">
              <h2 id="delivery-stages" className="mb-8 text-2xl font-bold md:text-3xl">{c.stagesTitle}</h2>
              <ol className="grid gap-6 md:grid-cols-2">
                {c.phases.map((phase, index) => <li key={phase.title} className="rounded-2xl border border-accent-blue/15 bg-white p-7"><p className="mb-4 font-mono text-sm text-accent-blue">0{index + 1}</p><h3 className="mb-3 text-xl font-semibold">{phase.title}</h3><p className="leading-8 text-muted">{phase.detail}</p><p className="mt-5 border-t border-accent-blue/10 pt-5 text-sm leading-7"><span className="mb-2 block font-semibold text-accent-blue">{c.output}</span>{phase.output}</p></li>)}
              </ol>
            </section>
            <section className="my-12 border-y border-accent-blue/15 py-10">
              <h2 className="mb-7 text-2xl font-bold">{c.conditionsTitle}</h2>
              <dl className="grid gap-7 md:grid-cols-3">{c.conditions.map((item) => <div key={item.title}><dt className="mb-3 font-semibold">{item.title}</dt><dd className="text-sm leading-8 text-muted">{item.detail}</dd></div>)}</dl>
            </section>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-accent-blue"><Link href={`/${locale}/engineering/process`}>{c.process} →</Link><Link href={`/${locale}/security/validation`}>{c.validation} →</Link></div>
          </>
        ) : (
          <>
            <section className="mb-12 grid gap-7 md:grid-cols-3">{c.offers.map((offer) => <article key={offer.title} className="border-t-2 border-accent-blue/20 pt-6"><Icon name={offer.icon} className="mb-5 h-7 w-7 text-accent-blue" /><h2 className="mb-4 text-xl font-semibold">{offer.title}</h2><p className="text-sm leading-8 text-muted">{offer.detail}</p></article>)}</section>
            <section className="rounded-2xl border border-accent-blue/15 bg-accent-blue/5 p-7 md:p-10"><h2 className="mb-4 text-2xl font-bold">{c.nextTitle}</h2><p className="mb-6 max-w-3xl leading-8 text-muted">{c.nextDetail}</p><Link href={`/${locale}/services/delivery`} className="inline-flex items-center gap-2 font-semibold text-accent-blue">{c.nextAction}<Icon name="arrowRight" className="h-4 w-4" /></Link></section>
          </>
        )}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-accent-blue/15 pt-8"><p className="max-w-2xl leading-8 text-muted">{c.contactText}</p><Link href={`/${locale}/contact`} className="rounded-full bg-accent-blue px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-purple">{c.contact}</Link></div>
      </div>
    </div>
  );
}
