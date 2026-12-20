import zhMessages from "@/i18n/messages/zh.json";
import enMessages from "@/i18n/messages/en.json";

export const industrySectors = ["research", "manufacturing", "energy"] as const;
export type IndustrySector = (typeof industrySectors)[number];

type IndustryPlanDetail = {
  focus: string;
  description: string;
  audience: string;
  questions: string[];
  data: { title: string; detail: string }[];
  steps: { title: string; detail: string }[];
  acceptance: string[];
  boundaries: string[];
  image: string;
  imageTitle: string;
  capabilityTitle: string;
  capabilityDetail: string;
};

const scenarioIndex: Record<IndustrySector, number> = { research: 0, manufacturing: 1, energy: 2 };
const sectorIcons = { research: "flask", manufacturing: "factory", energy: "zap" } as const;

const zh: Record<IndustrySector, IndustryPlanDetail> = {
  research: {
    focus: "项目进展与经费分析",
    description: "把项目进展、预算执行和管理资料放到同一条业务线上，方便项目负责人和管理团队查进度、看差异、找依据。",
    audience: "适合科研管理、项目负责人、财务与数据团队。",
    questions: ["哪些项目需要跟进，卡在哪个阶段？", "预算与实际支出差在哪，采用什么口径？", "分析结论能找到对应的制度和项目资料吗？"],
    data: [
      { title: "数据从哪里来", detail: "项目台账、组织信息、已授权的预算与经费记录，以及管理文档。" },
      { title: "先对齐什么", detail: "项目编号、负责人、阶段、资金科目与统计周期。" },
      { title: "首期怎么选", detail: "从一类项目、一个管理问题和一段时间开始，再决定需要哪些字段。" },
    ],
    steps: [
      { title: "选问题", detail: "明确查看角色、项目范围和经费口径。" },
      { title: "对数据", detail: "核对来源、项目编号和资金科目。" },
      { title: "做内容", detail: "配置模型、指标、看板和资料入口。" },
      { title: "用样本验收", detail: "对照原始记录，检查筛选、权限和日常操作。" },
    ],
    acceptance: ["指标能说明来源与计算方法。", "项目、组织和时间筛选与样本一致。", "不同角色只能看到约定的字段和资料。"],
    boundaries: [
      "按项目、部门和角色划定范围，单独确定资金明细、人员信息的展示与导出权限。",
      "涉密研究内容和原始财务附件是否纳入，需要另行确认。进入检索或模型上下文的资料也要核对权限。",
      "AI 可辅助分析和起草查询。经费调整、审批和业务写回仍需业务系统授权。",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "自助分析功能示意，使用通用演示数据",
    capabilityTitle: "团队可以看到什么",
    capabilityDetail: "项目与经费模型、采用共同口径的看板，以及能找到制度和说明的资料空间。具体内容随首期范围确定。",
  },
  manufacturing: {
    focus: "生产与质量数据管理",
    description: "把工单、批次、设备和检验记录关联起来，让生产与质量团队围绕同一批数据查问题、找来源。",
    audience: "适合生产、质量、设备、工艺与数据团队。",
    questions: ["出现质量问题时，能追到哪些批次、工序和设备？", "不同系统中的字段和单位，含义一致吗？", "哪些缺失、重复和关联错误需要先处理？"],
    data: [
      { title: "数据从哪里来", detail: "已授权的生产工单、批次、设备台账和检验记录，接口条件按 MES、ERP 等实际系统确认。" },
      { title: "先对齐什么", detail: "产品、物料、批次、工序、设备编码，以及检验项和计量单位。" },
      { title: "首期怎么选", detail: "从一条产线、一类产品或一组质量问题开始，明确数据粒度和责任人。" },
    ],
    steps: [
      { title: "选问题", detail: "确定产线、产品、质量问题和验收样本。" },
      { title: "对关系", detail: "核对工单、批次、设备与检验记录的关联。" },
      { title: "做治理与看板", detail: "配置目录、质量规则、血缘和分析内容。" },
      { title: "追样本验收", detail: "检查关联、计算结果与角色权限，移交规则和说明。" },
    ],
    acceptance: ["样本中的批次、设备和检验记录能按规则关联。", "质量规则的输入、判定方法和结果可以复查。", "产线范围、敏感字段与导出权限符合约定。"],
    boundaries: [
      "按工厂、产线、部门和角色确定读取范围，保护工艺参数、商业信息与人员字段。",
      "分析与生产控制分开设计。看板和建议不直接授权设备指令或工艺变更。",
      "系统写回、业务动作和模型外发，需另行设计权限、确认流程与验收条件。",
    ],
    image: "/products/data-governance.svg",
    imageTitle: "数据治理功能示意，使用通用演示数据",
    capabilityTitle: "团队可以看到什么",
    capabilityDetail: "生产与设备目录、质量检查规则、数据血缘，以及围绕批次和质量问题展开的看板。",
  },
  energy: {
    focus: "设备与运营分析",
    description: "让设备台账、运行记录和运营指标使用共同口径，按场站、设备和时间看变化，并找到相关运行资料。",
    audience: "适合设备管理、运行维护、运营分析与数据团队。",
    questions: ["台账、运行记录和报表里的设备，能对应上吗？", "哪些设备或场站的数据变化值得进一步查看？", "研判问题时，能找到相关运行文档和管理说明吗？"],
    data: [
      { title: "数据从哪里来", detail: "已批准的设备台账、运行与检修记录、能耗及运营汇总，以及运行文档。" },
      { title: "先对齐什么", detail: "设备编码、场站、组织、时间与计量单位，说明事件和统计数据的关系。" },
      { title: "首期怎么选", detail: "从选定场站或一类设备开始，确认历史跨度、更新频率与资料范围。" },
    ],
    steps: [
      { title: "选对象", detail: "确定使用角色、设备或场站，以及要回答的问题。" },
      { title: "对口径", detail: "核对设备、组织、时间、单位和指标定义。" },
      { title: "做分析与资料入口", detail: "配置数据规则、运营看板和授权的文档入口。" },
      { title: "对照样本验收", detail: "按设备和时间核对结果，再移交配置与维护方法。" },
    ],
    acceptance: ["设备、场站和指标的定义与来源清晰。", "样本时间段的结果可与来源记录对照。", "角色、设备范围和运行资料权限符合约定。"],
    boundaries: [
      "按组织、场站、设备和密级确定范围，明确运行资料的阅读、导出与模型使用规则。",
      "运营分析与现场控制分开设计。分析结果不直接授权远程控制、调度或设备操作。",
      "知识检索、外部模型调用和业务写操作，需在项目中分别确认权限与验收条件。",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "运营分析功能示意，使用通用演示数据",
    capabilityTitle: "团队可以看到什么",
    capabilityDetail: "设备与运营模型、按层级查看的指标与看板，以及便于查阅运行资料的知识入口。",
  },
};

const en: Record<IndustrySector, IndustryPlanDetail> = {
  research: {
    focus: "Projects and funding analysis",
    description: "Connect project progress, spending and supporting documents so teams can review status, investigate differences and find the basis for an analysis.",
    audience: "For research administrators, project leads, finance and data teams.",
    questions: ["Which projects need attention, and at what stage?", "Where do budgets and spending differ, using which definitions?", "Can an analysis be traced to its policies and project documents?"],
    data: [
      { title: "Potential sources", detail: "Project registers, organizational data, authorized budget and spending records, and management documents." },
      { title: "Definitions to align", detail: "Project identifiers, owners, stages, funding categories and reporting periods." },
      { title: "A useful first scope", detail: "Choose a project category, a management question and a period, then agree on the fields needed." },
    ],
    steps: [
      { title: "Choose the question", detail: "Agree on users, projects and funding definitions." },
      { title: "Check the data", detail: "Align sources, project identifiers and funding categories." },
      { title: "Build the content", detail: "Configure models, metrics, dashboards and document access." },
      { title: "Verify with samples", detail: "Compare source records, filters, permissions and common tasks." },
    ],
    acceptance: ["Metrics identify their sources and calculation rules.", "Project, organization and date filters match the samples.", "Roles see only the agreed fields and documents."],
    boundaries: [
      "Define project, department and role access, including separate display and export rules for funding details and personal information.",
      "Agree separately on sensitive research and original finance attachments. Check permissions before documents enter retrieval or model context.",
      "AI may assist analysis or draft a query. Funding changes, approvals and writes still require business-system authorization.",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "Self-service analytics illustration using generic demo data",
    capabilityTitle: "What the team could see",
    capabilityDetail: "Project and funding models, dashboards with shared definitions, and a space for policies and explanations. The first project scope determines the details.",
  },
  manufacturing: {
    focus: "Production and quality data",
    description: "Connect work orders, batches, equipment and inspections so production and quality teams can investigate the same records and trace their sources.",
    audience: "For production, quality, equipment, process engineering and data teams.",
    questions: ["Which batches, processes and equipment relate to a quality issue?", "Do fields and units mean the same thing across systems?", "Which missing, duplicate or inconsistent records need attention first?"],
    data: [
      { title: "Potential sources", detail: "Authorized work orders, batches, equipment registers and inspections. Review actual MES, ERP and other interface conditions." },
      { title: "Definitions to align", detail: "Products, materials, batches, processes, equipment codes, inspection items and measurement units." },
      { title: "A useful first scope", detail: "Choose a line, product category or set of quality questions, then agree on data granularity and ownership." },
    ],
    steps: [
      { title: "Choose the question", detail: "Agree on the line, product, quality issue and sample records." },
      { title: "Check relationships", detail: "Align work orders, batches, equipment and inspections." },
      { title: "Build rules and analysis", detail: "Configure catalogs, quality rules, lineage and dashboards." },
      { title: "Trace the samples", detail: "Check relationships, calculations and roles, then hand over rules and guides." },
    ],
    acceptance: ["Sample batches, equipment and inspections connect by the agreed rules.", "Quality-rule inputs, logic and results can be reviewed.", "Line scope, sensitive fields and export access match the agreement."],
    boundaries: [
      "Define access by factory, line, department and role. Protect process parameters, commercial data and personal fields.",
      "Keep analysis separate from production control. Dashboards and recommendations do not authorize equipment commands or process changes.",
      "System writes, business actions and model transfers need their own permissions, confirmation flows and acceptance criteria.",
    ],
    image: "/products/data-governance.svg",
    imageTitle: "Data-governance illustration using generic demo data",
    capabilityTitle: "What the team could see",
    capabilityDetail: "Production and equipment catalogs, quality rules, lineage and dashboards built around batches and quality questions.",
  },
  energy: {
    focus: "Equipment and operational analysis",
    description: "Give equipment registers, operating records and metrics shared definitions. Review changes by site, equipment and time, with related operating documents close at hand.",
    audience: "For equipment management, operations, maintenance, analysts and data teams.",
    questions: ["Do registers, operating records and reports refer to the same equipment?", "Which equipment or site changes need a closer look?", "Can teams find the operating documents and guidance relevant to an issue?"],
    data: [
      { title: "Potential sources", detail: "Approved equipment registers, operating and maintenance records, energy and business summaries, and operating documents." },
      { title: "Definitions to align", detail: "Equipment codes, sites, organizations, time and units, including how events relate to aggregated metrics." },
      { title: "A useful first scope", detail: "Choose sites or an equipment category, then confirm history, update frequency and document scope." },
    ],
    steps: [
      { title: "Choose the scope", detail: "Identify users, equipment or sites and the questions to answer." },
      { title: "Align definitions", detail: "Check identifiers, organizations, time, units and metrics." },
      { title: "Build analysis and access", detail: "Configure data rules, dashboards and authorized document access." },
      { title: "Compare the samples", detail: "Check equipment and period results, then hand over configuration and guidance." },
    ],
    acceptance: ["Equipment, site and metric definitions have clear sources.", "Sample-period results can be compared with source records.", "Roles, equipment scope and document access match the agreement."],
    boundaries: [
      "Define access by organization, site, equipment and classification, including document reading, export and model-use rules.",
      "Keep operational analysis separate from field control. Results do not authorize remote control, dispatch or equipment operations.",
      "Knowledge retrieval, external model calls and writes need project-specific permissions and acceptance criteria.",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "Operational analytics illustration using generic demo data",
    capabilityTitle: "What the team could see",
    capabilityDetail: "Equipment and operational models, metrics and dashboards by organizational level, and an entry point for operating documents.",
  },
};

export function isIndustrySector(value: string): value is IndustrySector {
  return industrySectors.some((sector) => sector === value);
}

export function getIndustryLabels(locale: string) {
  return locale === "en" ? {
    eyebrow: "INDUSTRY SOLUTIONS", title: "Start with an industry question", description: "Projects and funding. Production and quality. Equipment and operations. Explore a focused first scope for your team.",
    navigation: "Industry solution navigation", overview: "Solutions overview", direction: "Solution design", note: "These are proposed solution directions, not completed customer cases. Scope and acceptance are agreed per project.",
    explore: "Explore this solution", questions: "Questions to answer", data: "The first scope", steps: "How the work could proceed", outputs: "Proposed deliverables", acceptance: "What to check at acceptance", acceptanceNote: "Agree on the samples and checks before implementation.", boundaries: "Data and operating boundaries", boundariesNote: "Verify data, tool and model permissions for the actual project.", productView: "View a related product illustration",
    contactTitle: "Choose a useful first step", contactText: "Bring a business question. We can work through the data, users and systems needed to answer it.", contact: "Discuss your solution", services: "Explore delivery services", security: "Data & AI security", products: "Explore product capabilities",
  } : {
    eyebrow: "行业解决方案", title: "从一项行业问题开始", description: "科研项目与经费、制造生产与质量、能源设备与运营。先选一个值得解决的问题，再确定首期范围。",
    navigation: "行业方案栏目导航", overview: "方案总览", direction: "方案设计", note: "以下为可设计的建设方向，不是客户实绩。具体范围与验收方式按项目约定。",
    explore: "了解建设方向", questions: "要回答哪些问题", data: "首期做多大", steps: "可以怎样开展", outputs: "拟定交付内容", acceptance: "验收时核对什么", acceptanceNote: "实施前共同确定样本与检查方法。", boundaries: "数据与运行边界", boundariesNote: "数据、工具与模型调用的权限，需要结合实际项目验证。", productView: "查看相关产品功能图",
    contactTitle: "先选一个有用的切入点", contactText: "带着业务问题来，一起看需要哪些数据、使用角色和系统条件。", contact: "讨论您的方案", services: "了解交付服务", security: "数据与 AI 安全", products: "查看产品能力",
  };
}

export function getIndustryPlan(locale: string, sector: IndustrySector) {
  const messages = locale === "en" ? enMessages : zhMessages;
  const detail = (locale === "en" ? en : zh)[sector];
  const scenario = messages.products.presentation.scenarios[scenarioIndex[sector]];
  return { sector, icon: sectorIcons[sector], industry: messages.industries[sector].title, ...scenario, ...detail };
}
