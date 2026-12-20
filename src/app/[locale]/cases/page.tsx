"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/sections/ContactSection";
import IndustrySectionNav from "@/components/industries/IndustrySectionNav";

const filters = ["all", "manufacturing", "energy", "research"] as const;

const caseStudies = [
  { key: "manufacturing", icon: "factory", color: "bg-primary" },
  { key: "energy", icon: "zap", color: "bg-accent-orange" },
  { key: "research", icon: "flask", color: "bg-accent-purple" },
] as const;

export default function CasesPage() {
  const t = useTranslations("cases");
  const tIndustry = useTranslations("industries");
  const locale = useLocale();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const filtered =
    filter === "all" ? caseStudies : caseStudies.filter((c) => c.key === filter);

  return (
    <div className="pt-32">
      <div className="max-w-7xl mx-auto px-6">
        <IndustrySectionNav locale={locale} current="cases" />
        <SectionHeader as="h1" eyebrow={t("sectionTitle")} title={t("headline")} />

        {/* 按行业筛选 */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm transition-colors ${
                filter === f
                  ? "bg-primary text-white"
                  : "bg-surface text-muted hover:text-primary"
              }`}
            >
              {f === "all" ? t("all") : tIndustry(`${f}.title`)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((c) => (
              <div key={c.key} className="card p-8 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <IconBadge name={c.icon} color={c.color} />
                  <div>
                    <h2 className="font-bold">{t(`${c.key}.title`)}</h2>
                    <p className="text-xs text-subtle">{t(`${c.key}.client`)}</p>
                  </div>
                </div>
                <p className="text-sm text-muted mb-6">{t(`${c.key}.scenario`)}</p>
                <ul className="space-y-2 border-t border-line pt-4 mt-auto">
                  {(t.raw(`${c.key}.outcomes`) as string[]).map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm font-medium">
                      <Icon name="check" className="w-4 h-4 mt-0.5 shrink-0 text-accent-green" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <ContactSection />
    </div>
  );
}
