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
    description: "整合项目进展、预算执行与管理资料，支持项目负责人和管理部门跟踪进度、分析差异并查阅相关依据。",
    audience: "适用对象：科研管理部门、项目负责人、财务与数据团队。",
    questions: ["识别需重点跟进的项目及所处阶段", "按统一口径分析预算与实际支出差异", "将分析结论与相关制度和项目资料关联"],
    data: [
      { title: "数据来源", detail: "项目台账、组织信息、已授权的预算与经费记录，以及管理文档。" },
      { title: "统一口径", detail: "项目编号、负责人、阶段、资金科目与统计周期。" },
      { title: "首期范围", detail: "选定一类项目、一个管理问题和统计周期，据此确定所需字段。" },
    ],
    steps: [
      { title: "需求确认", detail: "明确查看角色、项目范围和经费口径。" },
      { title: "数据核对", detail: "核对来源、项目编号和资金科目。" },
      { title: "配置实施", detail: "配置模型、指标、看板和资料入口。" },
      { title: "样本验收", detail: "对照原始记录，检查筛选、权限和日常操作。" },
    ],
    acceptance: ["指标的来源与计算方法清晰可查。", "项目、组织和时间筛选与样本一致。", "不同角色只能看到约定的字段和资料。"],
    boundaries: [
      "按项目、部门和角色划定范围，单独确定资金明细、人员信息的展示与导出权限。",
      "涉密研究内容和原始财务附件是否纳入，需要另行确认。进入检索或模型上下文的资料须核对权限。",
      "AI 用于辅助分析和生成查询草稿；经费调整、审批及业务数据写回须经业务系统授权。",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "自助分析功能示意，使用通用演示数据",
    capabilityTitle: "主要建设内容",
    capabilityDetail: "项目与经费数据模型、统一口径的分析看板，以及制度与说明资料空间。具体内容根据首期范围确定。",
  },
  manufacturing: {
    focus: "生产与质量数据管理",
    description: "关联工单、批次、设备与检验记录，使生产与质量部门基于同一数据开展问题分析与来源追溯。",
    audience: "适用对象：生产、质量、设备、工艺与数据团队。",
    questions: ["追溯质量问题涉及的批次、工序与设备", "统一不同系统间的字段含义与计量单位", "识别需优先处理的缺失、重复与关联错误"],
    data: [
      { title: "数据来源", detail: "已授权的生产工单、批次、设备台账和检验记录，接口条件按 MES、ERP 等实际系统确认。" },
      { title: "统一口径", detail: "产品、物料、批次、工序、设备编码，以及检验项和计量单位。" },
      { title: "首期范围", detail: "选定一条产线、一类产品或一组质量问题，明确数据粒度与责任人。" },
    ],
    steps: [
      { title: "需求确认", detail: "确定产线、产品、质量问题和验收样本。" },
      { title: "关系核对", detail: "核对工单、批次、设备与检验记录的关联。" },
      { title: "治理与看板配置", detail: "配置目录、质量规则、血缘和分析内容。" },
      { title: "样本验收", detail: "检查关联、计算结果与角色权限，移交规则和说明。" },
    ],
    acceptance: ["样本中的批次、设备和检验记录能按规则关联。", "质量规则的输入、判定方法和结果可以复查。", "产线范围、敏感字段与导出权限符合约定。"],
    boundaries: [
      "按工厂、产线、部门和角色确定读取范围，保护工艺参数、商业信息与人员字段。",
      "分析与生产控制分开设计。看板和建议不直接授权设备指令或工艺变更。",
      "系统写回、业务动作和模型外发，需另行设计权限、确认流程与验收条件。",
    ],
    image: "/products/data-governance.svg",
    imageTitle: "数据治理功能示意，使用通用演示数据",
    capabilityTitle: "主要建设内容",
    capabilityDetail: "生产与设备目录、质量检查规则、数据血缘，以及围绕批次和质量问题展开的看板。",
  },
  energy: {
    focus: "设备与运营分析",
    description: "统一设备台账、运行记录与运营指标的口径，支持按场站、设备和时间分析变化，并关联相关运行资料。",
    audience: "适用对象：设备管理、运行维护、运营分析与数据团队。",
    questions: ["核对台账、运行记录与报表中的设备对应关系", "识别需进一步分析的设备或场站数据变化", "在问题研判时查阅相关运行文档与管理说明"],
    data: [
      { title: "数据来源", detail: "已批准的设备台账、运行与检修记录、能耗及运营汇总，以及运行文档。" },
      { title: "统一口径", detail: "设备编码、场站、组织、时间与计量单位，说明事件和统计数据的关系。" },
      { title: "首期范围", detail: "选定场站或一类设备，确认历史数据跨度、更新频率与资料范围。" },
    ],
    steps: [
      { title: "范围确认", detail: "确定使用角色、设备或场站，以及要回答的问题。" },
      { title: "口径核对", detail: "核对设备、组织、时间、单位和指标定义。" },
      { title: "分析与资料配置", detail: "配置数据规则、运营看板和授权的文档入口。" },
      { title: "样本验收", detail: "按设备和时间核对结果，再移交配置与维护方法。" },
    ],
    acceptance: ["设备、场站和指标的定义与来源清晰。", "样本时间段的结果可与来源记录对照。", "角色、设备范围和运行资料权限符合约定。"],
    boundaries: [
      "按组织、场站、设备和密级确定范围，明确运行资料的阅读、导出与模型使用规则。",
      "运营分析与现场控制分开设计。分析结果不直接授权远程控制、调度或设备操作。",
      "知识检索、外部模型调用和业务写操作，需在项目中分别确认权限与验收条件。",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "运营分析功能示意，使用通用演示数据",
    capabilityTitle: "主要建设内容",
    capabilityDetail: "设备与运营模型、按层级查看的指标与看板，以及便于查阅运行资料的知识入口。",
  },
};

const en: Record<IndustrySector, IndustryPlanDetail> = {
  research: {
    focus: "Projects and funding analysis",
    description: "Integrates project progress, budget execution and management documents to help project leads and administrators track progress, analyze variances and reference supporting materials.",
    audience: "For research administrators, project leads, finance and data teams.",
    questions: ["Identify projects requiring follow-up and their current stage", "Analyze budget-versus-actual variances using consistent definitions", "Link analysis results to relevant policies and project documents"],
    data: [
      { title: "Data sources", detail: "Project registers, organizational data, authorized budget and spending records, and management documents." },
      { title: "Definitions", detail: "Project identifiers, owners, stages, funding categories and reporting periods." },
      { title: "First-phase scope", detail: "Select one project category, one management question and a reporting period, then define the required fields." },
    ],
    steps: [
      { title: "Requirements confirmation", detail: "Agree on users, projects and funding definitions." },
      { title: "Data review", detail: "Align sources, project identifiers and funding categories." },
      { title: "Configuration", detail: "Configure models, metrics, dashboards and document access." },
      { title: "Sample-based acceptance", detail: "Compare source records, filters, permissions and common tasks." },
    ],
    acceptance: ["Metrics identify their sources and calculation rules.", "Project, organization and date filters match the samples.", "Roles see only the agreed fields and documents."],
    boundaries: [
      "Define project, department and role access, including separate display and export rules for funding details and personal information.",
      "Agree separately on sensitive research and original finance attachments. Check permissions before documents enter retrieval or model context.",
      "AI assists analysis and drafts queries; funding changes, approvals and data write-back require business-system authorization.",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "Self-service analytics illustration using generic demo data",
    capabilityTitle: "Key deliverables",
    capabilityDetail: "Project and funding data models, dashboards based on shared definitions, and a document space for policies and guidance. Details are defined by the first-phase scope.",
  },
  manufacturing: {
    focus: "Production and quality data",
    description: "Links work orders, batches, equipment and inspection records so production and quality teams can analyze issues and trace sources from a single data set.",
    audience: "For production, quality, equipment, process engineering and data teams.",
    questions: ["Trace batches, processes and equipment related to quality issues", "Align field definitions and units across systems", "Identify missing, duplicate or mismatched records to address first"],
    data: [
      { title: "Data sources", detail: "Authorized work orders, batches, equipment registers and inspections. Review actual MES, ERP and other interface conditions." },
      { title: "Definitions", detail: "Products, materials, batches, processes, equipment codes, inspection items and measurement units." },
      { title: "First-phase scope", detail: "Select one production line, product category or set of quality issues, and define data granularity and ownership." },
    ],
    steps: [
      { title: "Requirements confirmation", detail: "Agree on the line, product, quality issue and sample records." },
      { title: "Relationship review", detail: "Align work orders, batches, equipment and inspections." },
      { title: "Rules and dashboard configuration", detail: "Configure catalogs, quality rules, lineage and dashboards." },
      { title: "Sample-based acceptance", detail: "Check relationships, calculations and roles, then hand over rules and guides." },
    ],
    acceptance: ["Sample batches, equipment and inspections connect by the agreed rules.", "Quality-rule inputs, logic and results can be reviewed.", "Line scope, sensitive fields and export access match the agreement."],
    boundaries: [
      "Define access by factory, line, department and role. Protect process parameters, commercial data and personal fields.",
      "Keep analysis separate from production control. Dashboards and recommendations do not authorize equipment commands or process changes.",
      "System writes, business actions and model transfers need their own permissions, confirmation flows and acceptance criteria.",
    ],
    image: "/products/data-governance.svg",
    imageTitle: "Data-governance illustration using generic demo data",
    capabilityTitle: "Key deliverables",
    capabilityDetail: "Production and equipment catalogs, quality rules, lineage and dashboards built around batches and quality questions.",
  },
  energy: {
    focus: "Equipment and operational analysis",
    description: "Applies consistent definitions to equipment registers, operating records and metrics, supporting analysis by site, equipment and period with linked operating documents.",
    audience: "For equipment management, operations, maintenance, analysts and data teams.",
    questions: ["Reconcile equipment across registers, operating records and reports", "Identify equipment or site changes that require further analysis", "Access relevant operating documents and guidance during issue analysis"],
    data: [
      { title: "Data sources", detail: "Approved equipment registers, operating and maintenance records, energy and business summaries, and operating documents." },
      { title: "Definitions", detail: "Equipment codes, sites, organizations, time and units, including how events relate to aggregated metrics." },
      { title: "First-phase scope", detail: "Select specific sites or an equipment category, and confirm historical range, update frequency and document scope." },
    ],
    steps: [
      { title: "Scope confirmation", detail: "Identify users, equipment or sites and the questions to answer." },
      { title: "Definition review", detail: "Check identifiers, organizations, time, units and metrics." },
      { title: "Analysis and document configuration", detail: "Configure data rules, dashboards and authorized document access." },
      { title: "Sample-based acceptance", detail: "Check equipment and period results, then hand over configuration and guidance." },
    ],
    acceptance: ["Equipment, site and metric definitions have clear sources.", "Sample-period results can be compared with source records.", "Roles, equipment scope and document access match the agreement."],
    boundaries: [
      "Define access by organization, site, equipment and classification, including document reading, export and model-use rules.",
      "Keep operational analysis separate from field control. Results do not authorize remote control, dispatch or equipment operations.",
      "Knowledge retrieval, external model calls and writes need project-specific permissions and acceptance criteria.",
    ],
    image: "/products/data-analytics.svg",
    imageTitle: "Operational analytics illustration using generic demo data",
    capabilityTitle: "Key deliverables",
    capabilityDetail: "Equipment and operational models, metrics and dashboards by organizational level, and an entry point for operating documents.",
  },
};

export function isIndustrySector(value: string): value is IndustrySector {
  return industrySectors.some((sector) => sector === value);
}

export function getIndustryLabels(locale: string) {
  return locale === "en" ? {
    eyebrow: "INDUSTRY SOLUTIONS", title: "Define Scope from a Clear Business Problem", description: "Solutions cover research projects and funding, manufacturing production and quality, and energy equipment and operations. Each project defines its first phase from a specific business problem.",
    navigation: "Industry solution navigation", overview: "Solutions overview", direction: "Solution design", note: "The following are solution directions. For delivered projects, see Implementation Cases. Scope and acceptance criteria are agreed per project.",
    explore: "View solution details", questions: "Key business questions", data: "Data and first-phase scope", steps: "Implementation steps", outputs: "Deliverables", acceptance: "Acceptance criteria", acceptanceNote: "Acceptance samples and checks are agreed before implementation.", boundaries: "Data and operating boundaries", boundariesNote: "Data, tool and model permissions are confirmed and verified for each project.", productView: "View a related product illustration",
    contactTitle: "Discuss an Industry Solution", contactText: "Share your business problem and current systems, and we will help assess data readiness, user roles and implementation scope.", contact: "Request a consultation", services: "Explore delivery services", security: "Data & AI security", products: "Explore product capabilities",
  } : {
    eyebrow: "行业解决方案", title: "以明确的业务问题确定建设范围", description: "覆盖科研项目与经费、制造生产与质量、能源设备与运营三类场景，项目从明确的业务问题出发确定首期范围。",
    navigation: "行业方案栏目导航", overview: "方案总览", direction: "方案设计", note: "以下为解决方案建设方向，已交付项目请参见实施案例。具体范围与验收方式以项目约定为准。",
    explore: "查看方案详情", questions: "重点业务问题", data: "数据与首期范围", steps: "实施步骤", outputs: "交付内容", acceptance: "验收要点", acceptanceNote: "验收样本与检查方法在实施前确定。", boundaries: "数据与运行边界", boundariesNote: "数据、工具与模型调用权限按实际项目确认与验证。", productView: "查看相关产品功能图",
    contactTitle: "咨询行业解决方案", contactText: "请告知业务问题与现有系统情况，我们将协助评估数据条件、使用角色与实施范围。", contact: "咨询方案", services: "了解交付服务", security: "数据与 AI 安全", products: "查看产品能力",
  };
}

export function getIndustryPlan(locale: string, sector: IndustrySector) {
  const messages = locale === "en" ? enMessages : zhMessages;
  const detail = (locale === "en" ? en : zh)[sector];
  const scenario = messages.products.presentation.scenarios[scenarioIndex[sector]];
  return { sector, icon: sectorIcons[sector], industry: messages.industries[sector].title, ...scenario, ...detail };
}
