import Link from "next/link";
import SectionNavigation from "@/components/ui/SectionNavigation";
import Icon from "@/components/ui/Icon";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

export default async function ServicePages({ locale, delivery = false }: { locale: string; delivery?: boolean }) {
  const en = locale === "en";
  const c = en ? {
    title: delivery ? "Project Delivery and Handover" : "Projects Organized Around Defined Business Goals",
    intro: delivery ? "Each stage has defined deliverables and verification methods. The product, configuration and operating guidance are handed over to the client team." : "Based on the business problem, data conditions and first-phase scope, we deliver DTS-based solutions through design, implementation, verification and handover.",
    offers: [
      { icon: "compass", title: "Business and technical discovery", detail: "Clarify users, questions, systems and data. Agree on the first scope and an implementation plan." },
      { icon: "layers", title: "Platform implementation", detail: "Configure DTS data, AI and knowledge capabilities, connect the required interfaces and check the agreed workflows." },
      { icon: "book", title: "Training and handover", detail: "Training covers configuration, common tasks and troubleshooting, with the operating documents agreed for the project." },
    ],
    stagesTitle: "Work and Deliverables by Stage",
    phases: [
      { title: "Agree on scope", detail: "Choose users and business questions. Review data availability and agree on acceptance samples.", output: "Scope, data sources, roles and acceptance checklist" },
      { title: "Design the solution", detail: "Define models, interfaces, deployment conditions and access rules before implementation.", output: "Solution design, interface definitions and integration plan" },
      { title: "Implement and check", detail: "Develop and configure the agreed features. Record checks, findings and corrections.", output: "Code and configuration, verification records and open items" },
      { title: "Release and hand over", detail: "Check the released version and common tasks. Explain configuration, operations and maintenance.", output: "Release record, operating guides and team walkthroughs" },
    ],
    output: "Deliverables", conditionsTitle: "Conditions to Confirm Before Implementation",
    conditions: [
      { title: "Data and accounts", detail: "Source interfaces, available records, user roles and permitted access." },
      { title: "Runtime environment", detail: "Model hosting, network destinations, deployment conditions and operating ownership." },
      { title: "Acceptance and maintenance", detail: "Acceptance samples, checks, known limitations and responsibility for follow-up work." },
    ],
    nextTitle: "Delivery Process", nextDetail: "Stages, deliverables and the conditions to confirm before implementation.", nextAction: "Delivery and team handover",
    process: "Development process", validation: "Security acceptance targets", contact: "Request a project consultation", contactText: "Share your business problem and related systems, and we will help define the first-phase scope.",
  } : {
    title: delivery ? "项目交付与能力移交" : "以明确的业务目标组织项目建设",
    intro: delivery ? "明确各阶段的交付内容与核验方式，并向客户团队移交产品、配置及使用维护方法。" : "根据业务问题、数据条件与首期范围，分阶段完成方案设计、开发实施、验证与移交。",
    offers: [
      { icon: "compass", title: "业务与技术咨询", detail: "梳理使用角色、业务问题、系统和数据，确定首期范围与实施路径。" },
      { icon: "layers", title: "平台实施与集成", detail: "配置 DTS 的数据、AI 和知识能力，开发必要接口，按约定场景检查功能。" },
      { icon: "book", title: "培训与维护移交", detail: "结合日常操作讲解配置方法、常见问题与维护要点，交付约定的使用文档。" },
    ],
    stagesTitle: "各阶段工作内容与交付物",
    phases: [
      { title: "确定范围", detail: "选定角色和业务问题，检查数据条件，约定验收样本。", output: "范围清单、数据来源、使用角色与验收清单" },
      { title: "设计方案", detail: "明确模型、接口、部署条件和权限规则，再开始实施。", output: "方案说明、接口定义与集成计划" },
      { title: "开发与验证", detail: "开发、配置约定功能，记录检查结果、发现的问题和修正。", output: "代码与配置、验证记录和待处理事项" },
      { title: "发布与移交", detail: "核对发布版本与常用流程，说明配置、操作与维护方法。", output: "发布记录、操作文档与团队培训" },
    ],
    output: "交付内容", conditionsTitle: "实施前需确认的条件",
    conditions: [
      { title: "数据与账号", detail: "来源接口、可用记录、使用角色和访问范围。" },
      { title: "运行环境", detail: "模型部署、网络访问目标、部署条件和运维责任。" },
      { title: "验收与维护", detail: "验收样本、检查方法、已知限制及后续问题的处理责任。" },
    ],
    nextTitle: "交付流程", nextDetail: "了解各阶段的工作内容、交付物，以及实施前需确认的条件。", nextAction: "项目交付与能力移交",
    process: "查看研发流程", validation: "查看安全验收目标", contact: "咨询项目需求", contactText: "请告知业务问题与相关系统情况，我们将协助确定首期建设范围。",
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
