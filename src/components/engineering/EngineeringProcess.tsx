"use client";

import { useId, useRef, useState } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getEngineeringContent } from "./content";

export default function EngineeringProcess({ compact = false, withIntro = true }: { compact?: boolean; withIntro?: boolean }) {
  const locale = useLocale();
  const c = getEngineeringContent(locale);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function selectTab(index: number) {
    const next = (index + c.stages.length) % c.stages.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section aria-labelledby={`${id}-heading`} className={`${compact ? "py-24" : withIntro ? "py-20" : "py-12"} px-6`}>
      <div className="mx-auto max-w-7xl">
        <div className={withIntro ? "mb-10 max-w-3xl" : "sr-only"}>
          <p className="mb-3 text-sm font-semibold tracking-widest text-accent-blue">{c.eyebrow}</p>
          <h2 id={`${id}-heading`} className="mb-5 text-3xl font-bold leading-tight md:text-4xl">{c.processTitle}</h2>
          <p className="leading-8 text-muted">{c.processIntro}</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-accent-blue/15 bg-white shadow-[0_12px_48px_rgba(20,111,188,0.05)]">
          <div role="tablist" aria-label={c.processNav} aria-orientation="horizontal" className="grid grid-cols-2 gap-px bg-accent-blue/10 md:grid-cols-3 xl:grid-cols-6">
            {c.stages.map((stage, index) => (
              <button
                key={stage.id}
                ref={(element) => { tabs.current[index] = element; }}
                id={`${id}-tab-${stage.id}`}
                role="tab"
                type="button"
                aria-selected={active === index}
                aria-controls={`${id}-panel-${stage.id}`}
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    selectTab(index + (event.key === "ArrowRight" ? 1 : -1));
                  } else if (event.key === "Home" || event.key === "End") {
                    event.preventDefault();
                    selectTab(event.key === "Home" ? 0 : c.stages.length - 1);
                  }
                }}
                className={`min-h-32 px-5 py-6 text-left transition-colors ${active === index ? "bg-accent-blue text-white" : "bg-white text-foreground hover:bg-background"}`}
              >
                <span className={`mb-3 block font-mono text-sm ${active === index ? "text-white/80" : "text-accent-blue"}`}>0{index + 1}</span>
                <span className="text-base font-semibold leading-6">{stage.title}</span>
              </button>
            ))}
          </div>

          {!compact && (
            <details className="group border-b border-accent-blue/10 bg-background/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-sm font-semibold text-accent-blue md:px-10 [&::-webkit-details-marker]:hidden">{c.responsibilitiesLabel}<Icon name="arrowRight" className="h-4 w-4 transition-transform group-open:rotate-90" /></summary>
              <div role="region" aria-label={c.responsibilitiesLabel} tabIndex={0} className="relative overflow-x-auto outline-offset-[-4px]">
              <table className="w-full min-w-[1080px] table-fixed text-left text-sm leading-6">
                <caption className="sr-only">{c.responsibilitiesLabel}</caption>
                <colgroup><col className="w-40" />{c.stages.map((stage) => <col key={stage.id} />)}</colgroup>
                <thead className="border-b border-accent-blue/10 bg-white/70"><tr><th scope="col" className="px-5 py-3 text-xs font-medium text-muted">{c.responsibilitiesLabel}</th>{c.stages.map((stage, index) => <th key={stage.id} scope="col" className="px-3 py-3 font-mono text-xs font-medium text-accent-blue">0{index + 1}<span className="sr-only"> {stage.title}</span></th>)}</tr></thead>
                <tbody>
                  <tr className="border-b border-accent-blue/10"><th scope="row" className="w-40 px-5 py-5 font-semibold text-accent-blue">{c.teamLabel}</th>{c.stages.map((stage) => <td key={stage.id} className="px-3 py-5 align-top text-muted">{stage.team}</td>)}</tr>
                  <tr><th scope="row" className="px-5 py-5 font-semibold text-accent-blue">{c.aiLabel}</th>{c.stages.map((stage) => <td key={stage.id} className="px-3 py-5 align-top text-muted">{stage.ai}</td>)}</tr>
                </tbody>
              </table>
              </div>
            </details>
          )}

          {c.stages.map((stage, index) => (
            <div
              key={stage.id}
              role="tabpanel"
              hidden={active !== index}
              id={`${id}-panel-${stage.id}`}
              aria-labelledby={`${id}-tab-${stage.id}`}
              tabIndex={0}
              className="p-6 outline-offset-[-4px] md:p-10"
            >
              <div className={`grid gap-8 ${compact ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1fr_2fr]"}`}>
                <div>
                  <p className="mb-3 font-mono text-sm text-accent-blue">0{index + 1} / 06</p>
                  <h3 className="mb-4 text-2xl font-semibold">{stage.title}</h3>
                  <p className="leading-8 text-muted">{stage.summary}</p>
                  {!compact && <dl className="mt-5 space-y-4 border-t border-accent-blue/15 pt-5 text-sm leading-7"><div><dt className="font-semibold text-accent-blue">{c.teamLabel}</dt><dd className="text-muted">{stage.team}</dd></div><div><dt className="font-semibold text-accent-blue">{c.aiLabel}</dt><dd className="text-muted">{stage.ai}</dd></div></dl>}
                </div>
                {compact ? (
                  <div className="border-l-2 border-accent-blue/20 pl-6">
                    <h4 className="mb-4 text-sm font-semibold text-accent-blue">{c.detailLabels.outputs}</h4>
                    <ul className="space-y-3">{stage.outputs.map((item) => <li key={item} className="flex items-start gap-3 leading-7"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-accent-green" />{item}</li>)}</ul>
                  </div>
                ) : (
                  <dl className="grid gap-x-8 gap-y-8 md:grid-cols-2">
                    {(["input", "execution", "checks", "outputs"] as const).map((key) => (
                      <div key={key} className="border-t border-accent-blue/15 pt-5">
                        <dt className="mb-3 font-semibold text-accent-blue">{c.detailLabels[key]}</dt>
                        <dd><ul className="space-y-2 text-sm leading-7 text-muted">{stage[key].map((item) => <li key={item} className="flex items-start gap-2"><span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />{item}</li>)}</ul></dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-5 border-t border-accent-blue/10 bg-background/70 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="flex items-start gap-3 text-sm leading-7 text-muted"><Icon name="gitBranch" className="mt-1 h-5 w-5 shrink-0 text-accent-blue" />{c.loop}</p>
            <Link href={`/${locale}/engineering/${compact ? "process" : "cases"}`} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent-blue hover:text-accent-purple">{compact ? c.more : c.casesLink}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
