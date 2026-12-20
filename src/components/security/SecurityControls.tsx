"use client";

import { useId, useState } from "react";
import { getSecurityContent, type SecurityStatus } from "@/content/security";
import { getSecurityUI } from "./navigation";
import { SecurityStatusBadge } from "./SecurityShared";

export default function SecurityControls({ locale, controlIds, filterable = true }: { locale: string; controlIds?: string[]; filterable?: boolean }) {
  const c = getSecurityContent(locale);
  const ui = getSecurityUI(locale);
  const [filter, setFilter] = useState<SecurityStatus | "all">("all");
  const id = useId();
  const controls = controlIds ? c.controls.filter((control) => controlIds.includes(control.id)) : c.controls;
  const visible = filterable && filter !== "all" ? controls.filter((control) => control.status === filter) : controls;

  return (
    <div>
      {filterable && <><div role="group" aria-label={ui.filter} className="mb-6 flex flex-wrap gap-3">{(["all", "implemented", "integration", "verification"] as const).map((status) => <button key={status} type="button" aria-pressed={filter === status} aria-controls={`${id}-results`} onClick={() => setFilter(status)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${filter === status ? "border-accent-blue bg-accent-blue text-white" : "border-accent-blue/20 bg-background text-muted hover:text-accent-blue"}`}>{status === "all" ? c.sectionLabels.all : c.statusLabels[status]}</button>)}</div><p role="status" aria-live="polite" className="mb-6 text-sm text-muted">{visible.length} {ui.visible}</p></>}
      <div id={`${id}-results`} className={`border-t border-accent-blue/15 ${filterable ? "grid gap-x-9 md:grid-cols-2" : ""}`}>
        {visible.length === 0 && <p className="py-8 text-muted">{ui.noControls}</p>}
        {visible.map((control) => <article key={control.id} id={control.id} data-status={control.status} className={`scroll-mt-24 grid gap-4 border-b border-accent-blue/15 py-6 ${filterable ? "content-start" : "md:grid-cols-[1fr_2fr] md:gap-10"}`}><div><div className="mb-3"><SecurityStatusBadge status={control.status}>{c.statusLabels[control.status]}</SecurityStatusBadge></div><h3 className="text-base font-semibold leading-7">{control.title}</h3></div><div><p className="mb-4 text-sm leading-7">{control.detail}</p><p className="border-l-2 border-accent-blue/15 pl-4 text-sm leading-7 text-muted"><span className="mr-2 font-semibold">{c.sectionLabels.scope}</span>{control.scope}</p></div></article>)}
      </div>
    </div>
  );
}
