"use client";

import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Icon from "@/components/ui/Icon";
import ProductFigure from "./ProductFigure";

type Capability = { title: string; description: string; features: string[] };
const capabilityIcons = ["database", "layers", "gitBranch", "chart", "zap", "shield"];
const capabilityImages = ["data-ingestion", "data-modeling", "data-governance", "data-analytics", "data-services", "data-operations"];

export default function DTSCapabilities() {
  const t = useTranslations("products.dtsDetails");
  const capabilities = t.raw("capabilities") as Capability[];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function selectTab(index: number) {
    const next = (index + capabilities.length) % capabilities.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="dts-stack" className="scroll-mt-24" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="mb-6 text-2xl font-semibold">{t("stackTitle")}</h2>
      <div role="tablist" aria-label={t("stackTitle")} aria-orientation="horizontal" className="mb-7 grid grid-cols-2 gap-2 rounded-2xl border border-accent-blue/15 bg-white p-2 md:grid-cols-3 lg:grid-cols-6">
        {capabilities.map((capability, index) => (
          <button key={capability.title} ref={(element) => { tabs.current[index] = element; }} id={`${id}-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls={`${id}-panel-${index}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => {
            if (["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) {
              event.preventDefault();
              selectTab(index + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1));
            } else if (event.key === "Home" || event.key === "End") {
              event.preventDefault();
              selectTab(event.key === "Home" ? 0 : capabilities.length - 1);
            }
          }} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-4 text-sm font-semibold transition-colors ${active === index ? "bg-accent-blue text-white shadow-md shadow-accent-blue/10" : "text-muted hover:bg-accent-blue/5 hover:text-accent-blue"}`}><Icon name={capabilityIcons[index]} className="h-4 w-4 shrink-0" />{capability.title}</button>
        ))}
      </div>
      {capabilities.map((capability, index) => (
        <div key={capability.title} hidden={active !== index} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} tabIndex={0}>
          <div className="grid items-center gap-8 lg:grid-cols-[0.75fr_1.4fr]">
            <div>
              <p className="mb-3 font-mono text-xs text-accent-blue">DTS STACK / 0{index + 1}</p>
              <h3 className="mb-4 text-2xl font-bold">{capability.title}</h3>
              <p className="mb-4 leading-8 text-muted">{capability.description}</p>
              <ul className="space-y-3">{capability.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-sm leading-6"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />{feature}</li>)}</ul>
            </div>
            <ProductFigure src={`/products/${capabilityImages[index]}.svg`} title={capability.title} />
          </div>
        </div>
      ))}
    </section>
  );
}
