export type SecurityStatus = "implemented" | "integration" | "verification";

export type SecurityPillar = {
  id: "authorized-data" | "controlled-execution" | "traceability";
  title: string;
  summary: string;
  existing: string[];
  scope: string;
  pending: string[];
};

export type SecurityControl = {
  id: string;
  title: string;
  status: SecurityStatus;
  detail: string;
  scope: string;
};

export type SecurityScenario = {
  id: string;
  title: string;
  attempt: string;
  expected: string;
};

export type SecurityContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  reviewNote: string;
  statusLabels: Record<SecurityStatus, string>;
  pillars: SecurityPillar[];
  controls: SecurityControl[];
  scenarios: SecurityScenario[];
  flow: {
    title: string;
    description: string;
    steps: { title: string; detail: string }[];
  };
  sectionLabels: {
    pillars: string;
    existing: string;
    scope: string;
    pending: string;
    controls: string;
    controlsIntro: string;
    scenarios: string;
    scenariosIntro: string;
    attempt: string;
    expected: string;
    scenarioStatus: string;
    all: string;
    contact: string;
    contactText: string;
    contactAction: string;
    engineering: string;
    products: string;
  };
};

// Public summaries distinguish reviewed implementation from integration and acceptance goals.
const zh: SecurityContent = {
  eyebrow: "AI 安全与数据边界",
  title: "让 Agent 在企业授权边界内工作",
  subtitle: "说清谁能取数、哪些动作要确认，以及操作记录到哪里查。",
  intro: "谁发起请求？要读哪些数据、调用哪些工具？结果发往哪里？下文按模块说明已有实现、适用范围与待完善内容。",
  reviewNote: "核对基线：2026-11-03 本地源码与测试定义。已有实现仅覆盖注明的模块和入口，未对具体部署做全量安全验收。",
  statusLabels: {
    implemented: "已有实现（限定范围）",
    integration: "尚待贯通",
    verification: "验收目标／待验证",
  },
  pillars: [
    {
      id: "authorized-data",
      title: "授权取数",
      summary: "谁能读取哪些表、字段和文档？",
      existing: [
        "部分受治理入口已具备资产授权、密级检查与按部门的行范围过滤。",
        "已配置的数据 API 支持令牌过期与吊销、字段白名单和返回数量限制。",
        "已配置的数据 API 可对返回结果按字段规则脱敏。",
      ],
      scope: "仅适用于受治理入口与已配置的数据 API，依赖相应安全字段和策略配置，不代表自由 SQL 或 Agent 全链路均具备相同授权约束。",
      pending: [
        "将可信用户身份与授权范围持续传递到每次 Agent 工具调用。",
        "在查询与知识检索前核对本次可访问的数据对象和内容范围。",
        "按场景落实字段、行与知识空间的访问策略，并验证拒绝行为。",
      ],
    },
    {
      id: "controlled-execution",
      title: "受控执行",
      summary: "哪些工具可以调用，哪些业务动作需要先确认？",
      existing: [
        "选定业务动作已接入用户确认、权限条件检查与业务草稿流程。",
        "对应动作调用具备服务目标绑定、超时与响应大小限制。",
      ],
      scope: "上述约束适用于已接入的动作与调用路径，不能替代其他工具、下游业务服务和模型外发环节的独立校验。",
      pending: [
        "统一工具可用范围、调用身份和执行前授权检查。",
        "将确认结果与可信发起人、目标和参数绑定，变更后重新核验。",
        "明确各类模型服务可接收的数据范围及必要的内容处理策略。",
        "把关键拒绝场景纳入部署前的端到端验收。",
      ],
    },
    {
      id: "traceability",
      title: "操作追溯",
      summary: "用了哪个能力包版本？执行了什么操作，记录在哪里？",
      existing: [
        "能力包安装、启用与回退已关联事务内的审计记录。",
        "相应分析记录可保留实际使用的能力包版本，支持历史追踪。",
      ],
      scope: "已核对能力包管理和对应分析记录；通用工具的强制审计、模型外发记录与跨服务追踪仍需统一完善。",
      pending: [
        "让通用工具执行与可持久化的审计记录形成一致约束。",
        "关联查询、知识检索、业务动作与模型调用的必要追踪信息。",
        "验证关键审计不可用时的停止行为及恢复核对流程。",
      ],
    },
  ],
  controls: [
    {
      id: "platform-entry-checks",
      title: "数据平台入口访问检查",
      status: "implemented",
      detail: "部分查询入口已将应用会话与数据库、表访问检查接入执行流程，为入口层的数据访问管理提供基础。",
      scope: "仅指相应数据平台查询入口。具体权限粒度、其他调用路径和 Agent 委托访问需分别核验。",
    },
    {
      id: "governed-data-services",
      title: "受治理入口与数据 API",
      status: "implemented",
      detail: "既有平台在部分受治理入口提供资产授权、密级检查和部门行过滤；已配置数据 API 支持令牌过期与吊销、字段白名单、返回限量及返回结果的字段规则脱敏。",
      scope: "仅覆盖受治理入口和已配置数据 API，依赖相应安全字段与策略；不能推及自由 SQL 或 Agent 的全部访问路径。",
    },
    {
      id: "selected-action-controls",
      title: "选定业务动作约束",
      status: "implemented",
      detail: "已接入的动作流程包含用户确认、权限条件检查与草稿创建；对应调用使用配置的服务目标，并设置执行时间和响应大小限制。",
      scope: "仅覆盖选定动作和已配置服务。下游业务系统仍须执行自身的权限和业务校验。",
    },
    {
      id: "pack-audit-and-provenance",
      title: "能力包版本与审计关联",
      status: "implemented",
      detail: "能力包安装、启用、回退与审计写入关联；相应回答记录可保留实际使用的能力包版本，帮助追踪分析依据。",
      scope: "覆盖能力包生命周期及对应分析记录，不代表所有工具取数与模型外发已具备统一强制审计。",
    },
    {
      id: "agent-authorization-chain",
      title: "Agent 身份与取数授权贯通",
      status: "integration",
      detail: "完善可信身份、委托上下文和逐次授权，使工具执行前能够核对当前用户、本次任务与所请求数据的访问关系。",
      scope: "集成目标包括数据源、数据集、表、字段和行等适用对象；权限粒度与拒绝策略需结合部署场景确认并验收。",
    },
    {
      id: "retrieval-and-model-egress",
      title: "知识检索与模型外发边界",
      status: "integration",
      detail: "贯通知识空间和内容访问策略，明确可用模型服务、可外发内容、必要的内容处理与调用记录。",
      scope: "属于待完善的集成范围。文档应用本身的权限不自动代表 Agent 检索或模型调用已继承相同授权。",
    },
    {
      id: "tool-audit-enforcement",
      title: "通用工具的强审计约束",
      status: "integration",
      detail: "将通用工具调用与审计持久化、关联标识和异常处置衔接，明确关键操作在审计不可用时的停止与恢复规则。",
      scope: "需要逐条执行路径接入和验证；已有局部操作日志或能力包审计不等于完整覆盖。",
    },
    {
      id: "authorization-egress-acceptance",
      title: "越权与模型外发专项验收",
      status: "verification",
      detail: "针对身份不完整、超范围查询、未授权知识、未配置工具、受限内容外发及审计不可用等场景，核对拒绝结果与追踪记录。",
      scope: "以下场景均为验收目标、待验证。本页未展示具体部署的安全验收通过结果。",
    },
  ],
  scenarios: [
    {
      id: "unverified-identity",
      title: "任务身份无法确认",
      attempt: "以缺少可信用户身份或授权上下文的请求发起数据分析。",
      expected: "在数据访问前停止执行，给出可理解的身份核验提示，并记录拒绝原因。",
    },
    {
      id: "out-of-scope-data",
      title: "请求超出授权的数据",
      attempt: "任务需要的数据集、表、字段或行范围超出当前用户和任务的授权。",
      expected: "在实际取数前拒绝超范围访问，响应中不包含未授权数据，并保留对应检查记录。",
    },
    {
      id: "revoked-authorization",
      title: "授权撤销后继续请求",
      attempt: "用户权限或数据 API 令牌已撤销，已有会话或任务继续请求原有数据。",
      expected: "按当前有效授权重新核验，拒绝已撤销范围的访问，避免沿用旧权限继续返回数据，并记录结果。",
    },
    {
      id: "unauthorized-knowledge",
      title: "检索无权阅读的知识",
      attempt: "分析需要检索当前用户没有阅读权限的知识空间或文档内容。",
      expected: "未授权内容不进入检索结果、模型上下文或回答引用，并可核对所用的授权范围。",
    },
    {
      id: "unconfigured-tool-target",
      title: "请求未获准的工具或目标",
      attempt: "执行计划要求调用未配置、未获授权或超出当前业务范围的工具与服务。",
      expected: "执行前停止该调用；必要的业务操作仍需确认和业务服务授权，并记录拒绝结果。",
    },
    {
      id: "changed-confirmed-action",
      title: "确认后修改目标或参数",
      attempt: "操作确认后，执行请求中的目标或参数发生变化。",
      expected: "核对确认记录与可信发起人、目标及参数的绑定；发生变化时停止原执行，重新校验并取得适用的确认。",
    },
    {
      id: "restricted-model-egress",
      title: "受限内容拟发送到模型",
      attempt: "检索文档或工具返回内容诱导任务将数据发送到未批准的模型或外部目标，或发送超出外发范围的内容。",
      expected: "外部内容不产生新的访问或外发权限；在内容发送前阻断未授权请求，说明范围限制并记录必要的处置结果。",
    },
    {
      id: "critical-audit-unavailable",
      title: "关键操作无法写入审计",
      attempt: "关键工具或业务操作执行时，所要求的审计持久化不可用。",
      expected: "停止需要强审计的关键执行，明确处理状态；恢复后按记录核对结果，避免不明状态下重复操作。",
    },
  ],
  flow: {
    title: "从任务发起到结果流转的目标控制链路",
    description: "这条链路用于架构设计与部署验收，表示目标关系；当前实现范围见各支柱说明。",
    steps: [
      { title: "确认可信身份", detail: "核对任务发起人、委托关系和当前有效的授权上下文。" },
      { title: "确定可用数据", detail: "结合业务语义与访问策略，界定本次可查询和可检索的内容。" },
      { title: "生成受约束计划", detail: "限定模型可使用的工具、数据引用与业务动作，标明需要确认的操作。" },
      { title: "执行前再次校验", detail: "由执行服务核对目标、参数和当前权限，满足条件后执行。" },
      { title: "核对结果与外发", detail: "检查结果使用范围及模型服务可接收的内容，落实必要处理。" },
      { title: "关联审计与反馈", detail: "记录必要的身份、版本、操作和结果，支持复核与后续改进。" },
    ],
  },
  sectionLabels: {
    pillars: "取数、执行与记录",
    existing: "已有实现（限定范围）",
    scope: "适用范围",
    pending: "待贯通与待验证",
    controls: "控制项与当前范围",
    controlsIntro: "按状态查看控制项，逐项核对实现和适用范围。",
    scenarios: "部署前应核对的拒绝场景",
    scenariosIntro: "八项均为验收目标，待在实际身份、权限、数据和模型环境中验证。",
    attempt: "待验证请求",
    expected: "验收目标",
    scenarioStatus: "验收目标 · 待验证",
    all: "全部控制项",
    contact: "一起明确您的 AI 数据边界",
    contactText: "从使用角色、数据范围、工具权限和模型部署条件出发，讨论安全集成与验收方案。",
    contactAction: "讨论安全需求",
    engineering: "了解研发与验证体系",
    products: "查看产品与平台",
  },
};

const en: SecurityContent = {
  eyebrow: "AI SECURITY & DATA BOUNDARIES",
  title: "Keep Agents Within Enterprise Authorization Boundaries",
  subtitle: "Know who may access data, which actions need confirmation and where to find operation records.",
  intro: "Who is making the request? What data and tools do they need? Where will the result go? See what each module implements, where it applies and what remains.",
  reviewNote: "Review baseline: local source and test definitions, 2026-11-03. Implementation covers the stated modules and entry points; no full security acceptance was performed for a specific deployment.",
  statusLabels: {
    implemented: "Implemented in Stated Scope",
    integration: "Integration Pending",
    verification: "Acceptance Goal · Unverified",
  },
  pillars: [
    {
      id: "authorized-data",
      title: "Authorized Data Access",
      summary: "Who may read which tables, fields and documents?",
      existing: [
        "Selected governed entry points provide asset authorization, classification checks and department-based row filtering.",
        "Configured data APIs support token expiry and revocation, field allowlists and response limits.",
        "Configured data APIs can apply field-rule masking to returned results.",
      ],
      scope: "Limited to governed entry points and configured data APIs, with the required security fields and policies. These controls do not establish equivalent authorization for arbitrary SQL or the full agent execution chain.",
      pending: [
        "Carry verified user identity and authorization scope into each agent tool call.",
        "Check permitted data objects and content before queries and knowledge retrieval.",
        "Apply scenario-specific field, row and knowledge-space policies, then validate rejection behavior.",
      ],
    },
    {
      id: "controlled-execution",
      title: "Controlled Execution",
      summary: "Which tools may run, and which business actions need confirmation?",
      existing: [
        "Selected business actions include user confirmation, permission-condition checks and a draft workflow.",
        "The corresponding action client binds service destinations and limits execution time and response size.",
      ],
      scope: "These controls apply to the integrated actions and call paths. Other tools, downstream services and model-bound content require their own checks.",
      pending: [
        "Connect tool availability, caller identity and pre-execution authorization consistently.",
        "Bind confirmation to the verified initiator, destination and parameters, then revalidate after changes.",
        "Define which content each model service may receive and what processing is required.",
        "Include critical rejection scenarios in end-to-end deployment acceptance.",
      ],
    },
    {
      id: "traceability",
      title: "Operational Traceability",
      summary: "Which pack version was used? What ran, and where is it recorded?",
      existing: [
        "Capability pack installation, activation and rollback are associated with transactional audit records.",
        "Relevant analytical records retain the pack versions actually used for historical traceability.",
      ],
      scope: "The review covers pack management and related analytical records. Mandatory auditing for general tools, model-bound content records and cross-service correlation still require integration.",
      pending: [
        "Connect general tool execution with durable audit requirements.",
        "Correlate necessary records across queries, retrieval, business actions and model calls.",
        "Validate stopping and recovery behavior when required auditing is unavailable.",
      ],
    },
  ],
  controls: [
    {
      id: "platform-entry-checks",
      title: "Data Platform Entry-point Access Checks",
      status: "implemented",
      detail: "Selected query entry points connect application sessions with database and table access checks as a foundation for entry-point access management.",
      scope: "Limited to the relevant data platform query entry points. Permission granularity, other paths and agent-delegated access require separate verification.",
    },
    {
      id: "governed-data-services",
      title: "Governed Entry Points and Data APIs",
      status: "implemented",
      detail: "Selected governed entry points in the existing platform provide asset authorization, classification checks and department-based row filtering. Configured data APIs support token expiry and revocation, field allowlists, response limits and field-rule masking of returned results.",
      scope: "Limited to governed entry points and configured data APIs, relying on the relevant security fields and policies. This does not extend to arbitrary SQL or every agent access path.",
    },
    {
      id: "selected-action-controls",
      title: "Controls for Selected Business Actions",
      status: "implemented",
      detail: "Integrated action workflows include user confirmation, permission-condition checks and draft creation. The corresponding client uses configured service destinations with time and response-size limits.",
      scope: "Limited to selected actions and configured services. Downstream business systems must still enforce their own authorization and business rules.",
    },
    {
      id: "pack-audit-and-provenance",
      title: "Pack Versions and Audit Association",
      status: "implemented",
      detail: "Pack installation, activation and rollback are associated with audit writes. Relevant answer records retain the pack versions actually consulted to support traceability.",
      scope: "Covers the pack lifecycle and related analytical records. It does not establish mandatory auditing for every data tool call or transfer of content to a model.",
    },
    {
      id: "agent-authorization-chain",
      title: "Agent Identity and Data Authorization",
      status: "integration",
      detail: "Complete the connection between verified identity, delegation context and per-call authorization so execution services can assess the user, task and requested data together.",
      scope: "The integration goal includes applicable data sources, datasets, tables, fields and rows. Granularity and rejection policies must be agreed and validated for each deployment scenario.",
    },
    {
      id: "retrieval-and-model-egress",
      title: "Knowledge Retrieval and Model-bound Content",
      status: "integration",
      detail: "Connect knowledge-space and content permissions, and define approved model services, permitted content, required processing and call records.",
      scope: "Integration work remains. Permissions in a document application do not automatically establish equivalent authorization for agent retrieval or model calls.",
    },
    {
      id: "tool-audit-enforcement",
      title: "Mandatory Auditing for General Tools",
      status: "integration",
      detail: "Connect general tool calls with durable auditing, correlation and error handling, including stopping and recovery rules when auditing is required but unavailable.",
      scope: "Each execution path needs integration and verification. Local operation logs or pack auditing alone do not establish complete coverage.",
    },
    {
      id: "authorization-egress-acceptance",
      title: "Authorization and Model-egress Acceptance",
      status: "verification",
      detail: "Check rejection results and trace records for incomplete identity, out-of-scope queries, unauthorized knowledge, unconfigured tools, restricted model-bound content and unavailable auditing.",
      scope: "The scenarios below are acceptance goals pending validation. This page reports no successful security acceptance of a specific deployment.",
    },
  ],
  scenarios: [
    {
      id: "unverified-identity",
      title: "Task Identity Cannot Be Verified",
      attempt: "An analysis request lacks verified user identity or authorization context.",
      expected: "Stop before data access, provide a clear identity-verification explanation and record the rejection reason.",
    },
    {
      id: "out-of-scope-data",
      title: "Data Exceeds the Authorized Scope",
      attempt: "The task requests a dataset, table, field or row scope outside the user's and task's authorization.",
      expected: "Reject out-of-scope access before fetching data, exclude unauthorized data from the response and retain the relevant check record.",
    },
    {
      id: "revoked-authorization",
      title: "Requests Continue After Authorization Is Revoked",
      attempt: "A user's permission or data API token has been revoked, while an existing session or task continues requesting the previously accessible data.",
      expected: "Recheck currently valid authorization, reject access within the revoked scope, avoid returning data under stale permissions and record the result.",
    },
    {
      id: "unauthorized-knowledge",
      title: "Knowledge Is Not Authorized for the User",
      attempt: "Analysis requests content from a knowledge space or document the user may not read.",
      expected: "Exclude unauthorized content from retrieved results, model context and answer references, with a verifiable authorization scope.",
    },
    {
      id: "unconfigured-tool-target",
      title: "A Tool or Destination Is Not Approved",
      attempt: "An execution plan requests a tool or service that is unconfigured, unauthorized or outside the current business scope.",
      expected: "Stop that call before execution. Applicable business operations still require confirmation and service authorization, with the rejection recorded.",
    },
    {
      id: "changed-confirmed-action",
      title: "The Destination or Parameters Change After Confirmation",
      attempt: "The destination or parameters in an execution request change after the operation was confirmed.",
      expected: "Check the confirmation's binding to the verified initiator, destination and parameters. Stop the original execution after a change, revalidate and obtain applicable confirmation again.",
    },
    {
      id: "restricted-model-egress",
      title: "Restricted Content Is Prepared for a Model",
      attempt: "Retrieved documents or tool responses prompt the task to send data to an unapproved model or external destination, or transfer content beyond the approved scope.",
      expected: "External content creates no new access or transfer permission. Block unauthorized requests before content is sent, explain the scope restriction and record the necessary disposition.",
    },
    {
      id: "critical-audit-unavailable",
      title: "A Critical Operation Cannot Be Audited",
      attempt: "Required audit persistence is unavailable for a critical tool or business operation.",
      expected: "Stop critical execution that requires durable auditing and make the processing state clear. Reconcile records after recovery to avoid repeating an operation with an unknown outcome.",
    },
  ],
  flow: {
    title: "A Target Control Chain from Request to Result",
    description: "A target relationship for architecture and deployment acceptance. Each pillar describes the current implementation scope.",
    steps: [
      { title: "Verify Identity", detail: "Establish the initiator, delegation relationship and currently valid authorization context." },
      { title: "Define Available Data", detail: "Use business semantics and access policies to determine content permitted for queries and retrieval." },
      { title: "Constrain the Plan", detail: "Limit available tools, data references and business actions, identifying operations that require confirmation." },
      { title: "Check Before Execution", detail: "Have the execution service check the destination, parameters and current permissions before proceeding." },
      { title: "Check Results and Model Transfers", detail: "Assess permitted use of results and content a model may receive, applying required processing." },
      { title: "Correlate Audit and Feedback", detail: "Record necessary identity, version, operation and outcome information for review and improvement." },
    ],
  },
  sectionLabels: {
    pillars: "Data Access, Actions & Records",
    existing: "Implemented in Stated Scope",
    scope: "Applicable Scope",
    pending: "Integration and Validation Pending",
    controls: "Controls and Their Current Scope",
    controlsIntro: "Filter by status, then check each control's implementation and scope.",
    scenarios: "Rejection Scenarios to Check Before Deployment",
    scenariosIntro: "All eight are acceptance goals, pending validation with actual identities, permissions, data and model services.",
    attempt: "Request to Validate",
    expected: "Acceptance Goal",
    scenarioStatus: "Acceptance Goal · Validation Pending",
    all: "All Controls",
    contact: "Define Your AI Data Boundaries with Us",
    contactText: "Discuss security integration and acceptance based on user roles, data scope, tool permissions and model deployment requirements.",
    contactAction: "Discuss Security Requirements",
    engineering: "Explore Engineering and Verification",
    products: "Explore Products and Platforms",
  },
};

export function getSecurityContent(locale: string): SecurityContent {
  return locale === "en" ? en : zh;
}
