import Icon from "@/components/ui/Icon";
import type { ExplainerVariant } from "@/components/visuals/ExplainerVisual";

export default function ShowcaseMiniVisual({ variant, locale }: { variant: ExplainerVariant; locale: string }) {
  const en = locale === "en";
  const data = variant === "architecture" ? {
    title: en ? "DTS Product Family" : "DTS 产品分工",
    items: en ? [["database", "Data", "Stack"], ["bot", "AI & Knowledge", "Studio / Wiki"], ["chart", "Analytics", "Metrics & BI"]] : [["database", "数据建设", "Stack"], ["bot", "AI 与知识", "Studio / Wiki"], ["chart", "业务分析", "指标与 BI"]],
    note: en ? "Modules and integrations follow the project scope." : "按项目选择模块，确认集成范围。",
  } : variant === "security" ? {
    title: en ? "Target Security Chain" : "安全目标链路",
    items: en ? [["database", "Data Scope", "Check access"], ["shield", "Actions", "Check calls"], ["gitBranch", "Audit", "Keep records"]] : [["database", "授权取数", "限定数据范围"], ["shield", "受控执行", "核对工具与动作"], ["gitBranch", "操作追溯", "关联版本与记录"]],
    note: en ? "Target flow · Full agent integration is pending validation." : "目标示意 · Agent 全链路仍需完善、验证。",
  } : variant === "research" ? {
    title: en ? "Three Industry Directions" : "三类行业应用",
    items: en ? [["flask", "Research", "Projects & funding"], ["factory", "Manufacturing", "Production & quality"], ["zap", "Energy", "Assets & operations"]] : [["flask", "科研", "项目与经费"], ["factory", "制造", "生产与质量"], ["zap", "能源", "设备与运营"]],
    note: en ? "Application directions · Scope is agreed per project." : "应用方向示意 · 实施范围按项目确定。",
  } : {
    title: en ? "People, AI and Engineering" : "团队与 AI，各有分工",
    items: en ? [["target", "Define", "Requirements & design"], ["bot", "Implement", "AI writes code"], ["shield", "Review", "Checks & acceptance"]] : [["target", "明确任务", "需求与架构"], ["bot", "AI 实现", "代码与测试"], ["shield", "团队把关", "审查与验收"]],
    note: en ? "Development method · See the process and scoped evidence." : "研发方法示意 · 详情见流程与工程记录。",
  };
  return <figure className="min-w-0"><div className="overflow-hidden rounded-2xl border border-accent-blue/20 bg-white shadow-lg shadow-accent-blue/5"><p className="border-b border-accent-blue/10 px-4 py-3 text-xs font-semibold text-accent-blue">{data.title}</p><div className="grid grid-cols-3 gap-2 bg-blue-50/50 p-3">{data.items.map(([icon, title, detail], index) => <div key={title} className={`visual-step min-w-0 rounded-xl border px-2 py-4 text-center ${index === 1 ? "border-accent-blue bg-accent-blue text-white" : "border-accent-blue/10 bg-white"}`}><Icon name={icon} className="mx-auto mb-3 h-5 w-5" /><p className="text-xs font-semibold leading-5 [overflow-wrap:anywhere]">{title}</p><p className="mt-2 text-[10px] leading-5 opacity-75 [overflow-wrap:anywhere]">{detail}</p></div>)}</div></div><figcaption className="mt-3 text-[11px] leading-5 text-muted">{data.note}</figcaption></figure>;
}
