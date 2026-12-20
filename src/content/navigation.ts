export type NavigationLink = { title: string; path: string; description?: string };
export type NavigationGroup = NavigationLink & { id: string; children?: NavigationLink[] };

export function getNavigation(locale: string): NavigationGroup[] {
  const en = locale === "en";
  return [
    { id: "home", title: en ? "Home" : "首页", path: "" },
    { id: "products", title: en ? "Products" : "产品与平台", path: "/products", children: [
      { title: en ? "DTS Product Overview" : "DTS 产品概览", path: "/products", description: en ? "The product ecosystem and architecture" : "产品体系与整体架构" },
      { title: en ? "DTS Stack · Data Platform" : "DTS Stack · 大数据平台", path: "/products/stack", description: en ? "Ingestion, modeling, governance and services" : "接入、建模、治理与数据服务" },
      { title: en ? "DTS Studio · AI Analysis" : "DTS Studio · AI 分析与编排", path: "/products/studio", description: en ? "Business questions, knowledge and tools" : "业务问数、企业知识与工具编排" },
      { title: en ? "DTS Analytics · Metrics & BI" : "DTS Analytics · 指标与 BI", path: "/products/analytics", description: en ? "Metrics, exploration and dashboards" : "统一指标、自助探索与经营看板" },
      { title: en ? "DTS Wiki · Knowledge Workspace" : "DTS Wiki · 企业知识空间", path: "/products/wiki", description: en ? "Maintain and reuse enterprise knowledge" : "知识组织、文档维护与版本管理" },
    ] },
    { id: "industries", title: en ? "Industries" : "行业方案", path: "/industries", children: [
      { title: en ? "Industry Overview" : "行业方案概览", path: "/industries", description: en ? "Start with a concrete business problem" : "从明确的业务问题确定建设范围" },
      { title: en ? "Research Institutes" : "科研院所", path: "/industries/research", description: en ? "Project, funding and research knowledge" : "项目、经费与科研知识管理" },
      { title: en ? "Manufacturing" : "制造业", path: "/industries/manufacturing", description: en ? "Production, equipment and quality" : "生产、设备与质量数据管理" },
      { title: en ? "Energy" : "能源行业", path: "/industries/energy", description: en ? "Asset and operational analysis" : "设备资产与运营分析" },
      { title: en ? "Implementation Cases" : "实施案例", path: "/cases", description: en ? "Delivered projects by industry" : "按行业查看落地项目" },
    ] },
    { id: "engineering", title: en ? "Engineering" : "研发体系", path: "/engineering", children: [
      { title: en ? "Engineering Approach" : "AI 研发方法", path: "/engineering", description: en ? "100% AI-written proprietary product code" : "100% AI 编写，成熟工程体系驱动" },
      { title: en ? "Development Process" : "研发流程与质量关卡", path: "/engineering/process", description: en ? "From requirements to verifiable releases" : "从需求、架构到验证和发布" },
      { title: en ? "Engineering Practice" : "工程实践", path: "/engineering/cases", description: en ? "Dated evidence and explicit scope" : "有日期、有范围的工程验证证据" },
    ] },
    { id: "security", title: en ? "Security" : "数据与 AI 安全", path: "/security", children: [
      { title: en ? "Security Overview" : "数据与 AI 安全概览", path: "/security", description: en ? "Security objectives and current boundaries" : "安全目标、当前边界与控制链路" },
      { title: en ? "Authorized Data Access" : "授权取数", path: "/security/data-access", description: en ? "Identity, data scope and access policies" : "可信身份、数据范围与访问策略" },
      { title: en ? "Controlled Execution" : "受控执行", path: "/security/execution", description: en ? "Tools, destinations and action checks" : "工具、服务目标与业务动作校验" },
      { title: en ? "Operational Traceability" : "操作追溯", path: "/security/traceability", description: en ? "Versions, audit and correlation" : "版本、审计与执行记录关联" },
      { title: en ? "Controls & Acceptance" : "控制范围与安全验收", path: "/security/validation", description: en ? "Implementation status and pending validation" : "实现状态与待验证的拒绝场景" },
    ] },
    { id: "services", title: en ? "Services" : "服务与支持", path: "/services", children: [
      { title: en ? "Service Overview" : "服务概览", path: "/services", description: en ? "FDE consulting, delivery and enablement" : "FDE 咨询、交付与团队赋能" },
      { title: en ? "Delivery & Enablement" : "项目交付与能力移交", path: "/services/delivery", description: en ? "Phases, deliverables and acceptance" : "实施阶段、交付产物与验收协作" },
      { title: en ? "Contact & Demo" : "联系与预约演示", path: "/contact", description: en ? "Discuss your scope and deployment needs" : "沟通业务范围、数据条件与部署需求" },
    ] },
    { id: "about", title: en ? "About" : "关于我们", path: "/about" },
  ];
}

export const sitePaths = [...new Set(getNavigation("zh").flatMap((group) => [group.path, ...(group.children?.map((item) => item.path) ?? [])]))];
