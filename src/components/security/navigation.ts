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
      ? "Security controls by status, with deployment acceptance items for rejection scenarios."
      : "按状态查看安全控制项及部署验收项，区分已提供、规划中与验收项。",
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
    implementation: "Available capabilities, scope and planned work",
    related: "Related control items",
    relatedIntro: "Relevant controls, with their current status and scope.",
    flowGoal: "Target data flow",
    flowLabel: "Target flow for authorized data and controlled AI execution",
    filter: "Filter controls by implementation status",
    visible: "controls in this view",
    noControls: "No controls in this status.",
    controlsTitle: "Security Controls & Acceptance",
    controlsDescription: "Coverage of each control and the rejection scenarios used in deployment acceptance.",
    pillarsNote: "Available capabilities, applicable scope and planned work for each module.",
    acceptanceSummary: "Control status and eight rejection scenarios for deployment acceptance.",
    contactEyebrow: "SECURITY CONSULTATION",
    scopeLink: "Scope and status",
  } : {
    sectionNav: "安全栏目导航",
    overview: "返回安全概览",
    explore: "查看实现与范围",
    validation: "查看控制项与验收",
    acceptance: "查看验收目标",
    implementation: "已提供能力、适用范围与后续规划",
    related: "相关控制项",
    relatedIntro: "查看相关控制项的当前状态与适用范围。",
    flowGoal: "目标数据流",
    flowLabel: "授权数据与受控 AI 执行的目标数据流",
    filter: "按实现状态筛选控制点",
    visible: "项控制点",
    noControls: "该状态下暂无控制点。",
    controlsTitle: "安全控制与验收目标",
    controlsDescription: "查看各控制项的覆盖范围，以及部署验收中需拒绝的请求场景。",
    pillarsNote: "分别说明已提供的能力、适用范围与后续规划。",
    acceptanceSummary: "汇总控制项状态与八项拒绝场景验收项。",
    contactEyebrow: "安全咨询",
    scopeLink: "实现状态与适用范围",
  };
}
