import { getSecurityContent, type SecurityPillar } from "@/content/security";

export type SecurityPageKey = "overview" | "data-access" | "execution" | "traceability" | "validation";
export type SecurityPillarId = SecurityPillar["id"];

export const pillarPages: Record<SecurityPillarId, SecurityPageKey> = {
  "authorized-data": "data-access",
  "controlled-execution": "execution",
  traceability: "traceability",
};

export const relatedControlIds: Record<SecurityPillarId, string[]> = {
  "authorized-data": ["platform-entry-checks", "governed-data-services", "agent-authorization-chain", "retrieval-and-model-egress"],
  "controlled-execution": ["selected-action-controls", "agent-authorization-chain", "retrieval-and-model-egress"],
  traceability: ["pack-audit-and-provenance", "tool-audit-enforcement"],
};

export function securityHref(locale: string, page: SecurityPageKey = "overview") {
  return `/${locale}/security${page === "overview" ? "" : `/${page}`}`;
}

export function getSecurityNavigation(locale: string) {
  const c = getSecurityContent(locale);
  return [
    { key: "overview" as const, label: locale === "en" ? "Security Overview" : "安全概览" },
    ...c.pillars.map((pillar) => ({ key: pillarPages[pillar.id], label: pillar.title })),
    { key: "validation" as const, label: locale === "en" ? "Controls & Acceptance" : "控制与验收" },
  ];
}

export function getSecurityPageMetadata(locale: string, page: SecurityPageKey) {
  const c = getSecurityContent(locale);
  if (page === "overview") return { title: locale === "en" ? "Data & AI Security" : "数据与 AI 安全", description: c.subtitle };
  if (page === "validation") return {
    title: locale === "en" ? "Security Controls & Acceptance" : "安全控制与验收目标",
    description: locale === "en"
      ? "Review security controls in their stated scope and explore rejection scenarios as acceptance goals pending deployment validation."
      : "按状态查看限定范围的安全控制项，核对部署前的拒绝验收目标，区分已有实现、尚待贯通和待验证场景。",
  };
  const pillar = c.pillars.find((item) => pillarPages[item.id] === page)!;
  return { title: pillar.title, description: pillar.summary };
}

export function getSecurityUI(locale: string) {
  return locale === "en" ? {
    sectionNav: "Security section navigation",
    overview: "Back to security overview",
    explore: "Explore implementation and scope",
    validation: "Explore controls and acceptance",
    acceptance: "Explore acceptance targets",
    implementation: "Implementation, scope and remaining work",
    related: "Related control items",
    relatedIntro: "Relevant controls, with their current status and scope.",
    flowGoal: "Target data flow",
    flowLabel: "Target flow for authorized data and controlled AI execution",
    filter: "Filter controls by implementation status",
    visible: "controls in this view",
    noControls: "No controls in this status.",
    controlsTitle: "Security Controls & Acceptance",
    controlsDescription: "Check what each control covers, then review the rejection scenarios for deployment acceptance.",
    pillarsNote: "Explore what each pillar implements, where it applies and what still needs integration or validation.",
    acceptanceSummary: "Control status and eight rejection scenarios, with each acceptance goal marked as unverified.",
    contactEyebrow: "DISCUSS YOUR DATA BOUNDARIES",
    scopeLink: "Scope and status",
  } : {
    sectionNav: "安全栏目导航",
    overview: "返回安全概览",
    explore: "查看实现与范围",
    validation: "查看控制项与验收",
    acceptance: "查看验收目标",
    implementation: "已有实现、适用范围与待完善项",
    related: "相关控制项",
    relatedIntro: "查看相关控制项的当前状态与适用范围。",
    flowGoal: "目标数据流",
    flowLabel: "授权数据与受控 AI 执行的目标数据流",
    filter: "按实现状态筛选控制点",
    visible: "项控制点",
    noControls: "该状态下暂无控制点。",
    controlsTitle: "安全控制与验收目标",
    controlsDescription: "核对控制项的覆盖范围，再检查目标部署应拒绝哪些请求。",
    pillarsNote: "分别了解已有实现、适用范围，以及尚待贯通和验证的能力。",
    acceptanceSummary: "集中查看控制状态与八项拒绝场景，每项验收目标均标明待验证。",
    contactEyebrow: "从您的数据与业务边界开始",
    scopeLink: "实现状态与适用范围",
  };
}
