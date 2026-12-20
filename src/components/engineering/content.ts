export type EngineeringStage = {
  id: string;
  title: string;
  summary: string;
  team: string;
  ai: string;
  input: string[];
  execution: string[];
  checks: string[];
  outputs: string[];
};

type EngineeringContent = {
  eyebrow: string;
  title: string;
  description: string;
  casesLink: string;
  productsLink: string;
  processLink: string;
  overviewProcessTitle: string;
  overviewProcessIntro: string;
  processPageTitle: string;
  processPageDescription: string;
  processScopeNote: string;
  scopeLabel: string;
  scopeTitle: string;
  scopeNote: string;
  scopeItems: { title: string; detail: string }[];
  processTitle: string;
  processIntro: string;
  processNav: string;
  teamLabel: string;
  aiLabel: string;
  responsibilitiesLabel: string;
  detailLabels: { input: string; execution: string; checks: string; outputs: string };
  more: string;
  loop: string;
  stages: EngineeringStage[];
  valueTitle: string;
  values: { title: string; detail: string }[];
  evidenceTitle: string;
  evidenceIntro: string;
  contactTitle: string;
  contactText: string;
  contactAction: string;
};

const zh: EngineeringContent = {
  eyebrow: "研发体系 · ENGINEERING",
  title: "100% 自研代码由 AI 编写，依托规范工程体系交付",
  description: "以需求与架构设计为先导，由 AI 按规范编写代码，并通过敏捷迭代、独立审查、自动化验证与版本管理组织交付，形成可追溯的工程记录。",
  casesLink: "查看工程实践",
  productsLink: "了解产品与平台",
  processLink: "查看完整研发流程",
  overviewProcessTitle: "研发流程的六个阶段",
  overviewProcessIntro: "研发依次经过目标与架构设计、实现、验证和发布，各阶段均有明确的职责与产出。",
  processPageTitle: "从需求到运行反馈的研发流程",
  processPageDescription: "团队负责确定目标、约束与验收标准，AI 按任务完成实现。可按阶段查看分工、质量检查与交付物。",
  processScopeNote: "图示为研发方法，具体检查与结果以对应版本的工程记录和验收范围为准。",
  scopeLabel: "公司研发方式说明",
  scopeTitle: "代码范围与团队责任",
  scopeNote: "以上内容为公司研发方式说明，非第三方审计结论。",
  scopeItems: [
    { title: "自研产品代码由 AI 生成", detail: "100% 指公司自研产品代码的编写方式。开源框架与第三方依赖不计入该口径。" },
    { title: "团队组织需求、架构、审查与验收", detail: "团队明确业务目标、技术边界与验收标准，组织审查并作出交付决策。AI 在这些约束下实现和迭代。" },
    { title: "验证范围与发布状态分别说明", detail: "按任务风险组织独立审查和自动验证，分别记录源码检查、测试、发布与业务验收。" },
  ],
  processTitle: "以规范的工程体系组织 AI 研发",
  processIntro: "研发流程自需求验收至运行反馈共六个阶段，形成可追溯的迭代过程。可按阶段查看输入、AI 执行内容、质量检查与交付物。",
  processNav: "研发阶段",
  teamLabel: "团队组织与负责",
  aiLabel: "AI 执行与协作",
  responsibilitiesLabel: "六阶段职责分工",
  detailLabels: { input: "阶段输入", execution: "AI 执行", checks: "质量检查", outputs: "阶段交付物" },
  more: "查看完整研发流程",
  loop: "版本运行反馈纳入下一轮需求与验收标准，用于产品持续改进。",
  stages: [
    {
      id: "requirements", title: "需求与验收", summary: "先定义业务问题、边界与可判断的完成条件。", team: "确认业务目标与验收标准", ai: "整理场景、问题与验收草案",
      input: ["业务目标、使用角色与实际场景", "现状约束、数据边界与优先级"],
      execution: ["梳理用户旅程、需求和待确认问题", "将需求转为验收条件与可验证示例"],
      checks: ["业务目标与交付范围是否一致", "异常流程、权限及完成条件是否清楚"],
      outputs: ["需求说明与验收基线", "范围清单、约束与待决事项"],
    },
    {
      id: "architecture", title: "架构与契约", summary: "以模块职责与接口契约约束实现，保障系统各部分独立演进。", team: "确定架构边界与关键决策", ai: "分析依赖、设计契约与方案",
      input: ["需求与验收基线", "既有系统、技术规范与数据责任"],
      execution: ["分析模块、依赖和集成路径", "编写接口、数据契约与架构决策草案"],
      checks: ["服务边界与数据归属是否明确", "身份授权、失败处理与演进方案是否完整"],
      outputs: ["架构说明与关键决策记录", "接口契约、边界规则与风险清单"],
    },
    {
      id: "planning", title: "敏捷拆解", summary: "把目标分解为有依赖、有验收条件的可交付任务。", team: "组织优先级、节奏与任务范围", ai: "拆解任务并维护依赖与进度",
      input: ["需求、架构与接口契约", "交付优先级和已知风险"],
      execution: ["拆解工作项，标明依赖与阶段产物", "维护迭代记录和任务验收条件"],
      checks: ["任务是否有明确输入与完成条件", "依赖、验证与集成工作是否纳入计划"],
      outputs: ["迭代计划与任务清单", "任务依赖、验收条件与工作记录"],
    },
    {
      id: "implementation", title: "AI 实现", summary: "AI 在明确的规范与版本控制下完成代码及相关产物。", team: "提供规范、上下文与变更约束", ai: "生成代码、测试与实现文档",
      input: ["任务范围、契约与编码规范", "必要的授权上下文和已有实现"],
      execution: ["按任务实现代码并补充相关测试", "维护变更说明，修正检查发现的问题"],
      checks: ["实现是否遵守既定边界与契约", "变更范围、兼容性及验证条件是否清晰"],
      outputs: ["受版本控制的代码变更", "相关测试、实现说明与变更记录"],
    },
    {
      id: "verification", title: "独立审查与自动验证", summary: "组织独立审查与自动化检查，依据结果修正实现。", team: "组织独立评审与风险判断", ai: "执行检查、评审任务与修复",
      input: ["代码变更、契约与验收条件", "适用的测试范围与环境说明"],
      execution: ["执行独立审查任务与适用的自动化验证", "定位失败、修正问题并复核受影响范围"],
      checks: ["构建、测试和边界检查的实际结果", "未执行项目、失败项与剩余风险是否说明"],
      outputs: ["审查发现与修复记录", "验证结果、执行范围与明确限制"],
    },
    {
      id: "release", title: "版本发布与运行反馈", summary: "关联版本、验证结果与运行反馈，为后续迭代提供依据。", team: "组织发布决策与业务验收", ai: "准备版本产物并整理运行反馈",
      input: ["版本变更与验证记录", "发布范围、运行条件和回退方案"],
      execution: ["准备版本产物、发布说明与检查记录", "汇总运行反馈并形成下一轮改进事项"],
      checks: ["版本、制品与实际发布内容是否对应", "发布状态、运行验证与业务验收是否分别确认"],
      outputs: ["版本与发布记录", "运行反馈、回退依据与后续改进清单"],
    },
  ],
  valueTitle: "工程体系为客户交付带来的价值",
  values: [
    { title: "需求有共同基线", detail: "业务目标、交付边界与完成条件清晰，减少协作中的理解偏差。" },
    { title: "变更有据可查", detail: "任务、代码、验证与版本相互关联，便于核对范围、处理问题和持续迭代。" },
    { title: "产品可以持续演进", detail: "模块边界、接口与交付记录为后续维护和交接提供支撑。" },
  ],
  evidenceTitle: "工程实践与验证记录",
  evidenceIntro: "架构边界验证、持续集成控制与版本发布实践，分别展示执行范围、结果与边界。",
  contactTitle: "研发与交付咨询",
  contactText: "我们可结合您的产品场景、集成要求与验收方式，制定相应的实施路径。",
  contactAction: "咨询需求",
};

const en: EngineeringContent = {
  eyebrow: "OUR ENGINEERING",
  title: "100% AI-Written Proprietary Code, Delivered Through Structured Engineering",
  description: "Requirements and architecture design guide AI implementation. Agile iterations, independent review, automated verification and version control structure delivery and maintain traceable engineering records.",
  casesLink: "Explore engineering practice",
  productsLink: "Explore our products",
  processLink: "Explore the full development process",
  overviewProcessTitle: "Six Stages of the Development Process",
  overviewProcessIntro: "Define goals and architecture, then implement, verify and release. Each stage has clear responsibilities and outputs.",
  processPageTitle: "Our development process, from requirements to feedback",
  processPageDescription: "The team sets goals, constraints and acceptance criteria. AI implements the tasks. Select a stage to see responsibilities, checks and deliverables.",
  processScopeNote: "This illustrates our development method. Version-specific records establish the checks performed, results and acceptance scope.",
  scopeLabel: "Our development approach",
  scopeTitle: "Code scope and team responsibility",
  scopeNote: "This describes the company's development approach and is not a third-party audit.",
  scopeItems: [
    { title: "AI generates our proprietary product code", detail: "100% refers to the writing of our proprietary product code. Open-source frameworks and third-party dependencies are excluded from this claim." },
    { title: "The team organizes requirements, architecture, review and acceptance", detail: "The team defines goals, technical boundaries and acceptance criteria, organizes review and makes delivery decisions. AI implements within these constraints." },
    { title: "Verification and release status are reported separately", detail: "Task risk guides independent review and automated checks. Source checks, tests, release and business acceptance are recorded separately." },
  ],
  processTitle: "Structured Engineering for AI Development",
  processIntro: "Six stages connect requirements to operational feedback in a traceable iteration. Select a stage to explore its inputs, AI activities, quality checks and deliverables.",
  processNav: "Engineering stages",
  teamLabel: "Team accountability",
  aiLabel: "AI execution",
  responsibilitiesLabel: "Responsibilities across six stages",
  detailLabels: { input: "Inputs", execution: "AI activities", checks: "Quality checks", outputs: "Deliverables" },
  more: "Explore the full development process",
  loop: "Operational feedback → informs requirements and acceptance criteria for the next iteration.",
  stages: [
    {
      id: "requirements", title: "Requirements", summary: "Define the business problem, boundaries and observable acceptance criteria.", team: "Confirm goals and acceptance criteria", ai: "Draft scenarios, questions and criteria",
      input: ["Business goals, user roles and scenarios", "Current constraints, data boundaries and priorities"],
      execution: ["Organize user journeys, requirements and open questions", "Translate requirements into acceptance criteria and verifiable examples"],
      checks: ["Alignment of business goals and delivery scope", "Clarity of exceptions, permissions and completion criteria"],
      outputs: ["Requirements and acceptance baseline", "Scope, constraints and open decisions"],
    },
    {
      id: "architecture", title: "Architecture", summary: "Use module ownership and interface contracts to guide implementation and evolution.", team: "Set boundaries and key decisions", ai: "Analyze dependencies and draft contracts",
      input: ["Requirements and acceptance baseline", "Existing systems, standards and data ownership"],
      execution: ["Analyze modules, dependencies and integration paths", "Draft interfaces, data contracts and architecture decisions"],
      checks: ["Clear service boundaries and data ownership", "Identity, authorization, failure handling and evolution paths"],
      outputs: ["Architecture and decision records", "Interface contracts, boundary rules and identified risks"],
    },
    {
      id: "planning", title: "Agile planning", summary: "Break objectives into deliverable tasks with dependencies and acceptance criteria.", team: "Organize priorities, cadence and scope", ai: "Break down tasks and track dependencies",
      input: ["Requirements, architecture and contracts", "Delivery priorities and known risks"],
      execution: ["Break down work with dependencies and expected outputs", "Maintain iteration records and task acceptance criteria"],
      checks: ["Clear inputs and completion conditions for each task", "Inclusion of dependencies, validation and integration work"],
      outputs: ["Iteration plan and task list", "Dependencies, acceptance criteria and work records"],
    },
    {
      id: "implementation", title: "AI implementation", summary: "AI produces code and supporting artifacts within standards and version control.", team: "Provide standards, context and constraints", ai: "Generate code, tests and documentation",
      input: ["Task scope, contracts and coding standards", "Authorized context and existing implementation"],
      execution: ["Implement the task and add relevant tests", "Maintain change notes and address findings"],
      checks: ["Compliance with agreed boundaries and contracts", "Clear change scope, compatibility and verification needs"],
      outputs: ["Version-controlled code changes", "Relevant tests, implementation notes and change records"],
    },
    {
      id: "verification", title: "Review & verification", summary: "Independent review and automated checks inform corrections to the implementation.", team: "Organize independent review and risk decisions", ai: "Run checks, review tasks and corrections",
      input: ["Code changes, contracts and acceptance criteria", "Applicable test scope and environment information"],
      execution: ["Perform independent review tasks and applicable automated checks", "Investigate failures, correct issues and recheck affected areas"],
      checks: ["Actual build, test and boundary-check results", "Explicit unperformed checks, failures and remaining risks"],
      outputs: ["Review findings and correction records", "Verification results, execution scope and limitations"],
    },
    {
      id: "release", title: "Release & feedback", summary: "Connect versions, verification and operational feedback to support the next iteration.", team: "Organize release decisions and acceptance", ai: "Prepare release artifacts and feedback",
      input: ["Version changes and verification records", "Release scope, operating conditions and rollback plan"],
      execution: ["Prepare artifacts, release notes and check records", "Organize feedback into the next set of improvements"],
      checks: ["Alignment of versions, artifacts and released content", "Separate confirmation of release, runtime checks and business acceptance"],
      outputs: ["Version and release records", "Operational feedback, rollback references and follow-up work"],
    },
  ],
  valueTitle: "Value for Client Delivery",
  values: [
    { title: "A shared requirements baseline", detail: "Clear goals, boundaries and acceptance criteria help teams work from the same understanding." },
    { title: "Traceable changes", detail: "Connect tasks, code, checks and releases to inspect scope, resolve issues and continue iterating." },
    { title: "Products built to evolve", detail: "Module boundaries, interfaces and delivery records support maintenance and handover over time." },
  ],
  evidenceTitle: "Engineering practice and verification records",
  evidenceIntro: "Architecture validation, CI controls and release practice show their execution scope, results and limitations separately.",
  contactTitle: "Engineering and Delivery Consultation",
  contactText: "We can define an implementation path based on your product scenarios, integration requirements and acceptance approach.",
  contactAction: "Request a consultation",
};

export function getEngineeringContent(locale: string): EngineeringContent {
  return locale === "en" ? en : zh;
}
