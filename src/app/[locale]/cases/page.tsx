"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";

const industries = ["all", "manufacturing", "energy", "research"] as const;

const caseStudies = [
  {
    key: "manufacturing",
    industry: "manufacturing",
    icon: "🏭",
    client: "Top 500 Manufacturing Group",
    scenario: "AI-powered visual quality inspection on production lines",
    results: [
      { label: "Defect Detection Rate", value: "99.5%" },
      { label: "Inspection Speed", value: "3x faster" },
      { label: "Annual Savings", value: "$2M+" },
    ],
  },
  {
    key: "energy",
    industry: "energy",
    icon: "⚡",
    client: "National Energy Corporation",
    scenario: "Predictive maintenance for distributed power grid infrastructure",
    results: [
      { label: "Downtime Reduction", value: "40%" },
      { label: "Maintenance Cost", value: "-35%" },
      { label: "Equipment Lifespan", value: "+25%" },
    ],
  },
  {
    key: "research",
    industry: "research",
    icon: "🔬",
    client: "National Research Institute",
    scenario: "AI-accelerated literature analysis and knowledge graph construction",
    results: [
      { label: "Analysis Speed", value: "10x faster" },
      { label: "Knowledge Coverage", value: "95%+" },
      { label: "Research Output", value: "+60%" },
    ],
  },
];

export default function CasesPage() {
  const t = useTranslations("cases");
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all"
    ? caseStudies
    : caseStudies.filter((c) => c.industry === filter);

  return (
    <div className="pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-center mb-4 gradient-text"
        >
          {t("sectionTitle")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-muted text-center text-lg mb-12"
        >
          {t("subtitle")}
        </motion.p>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 mb-16">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              className={`px-5 py-2 rounded-full text-sm transition-colors ${
                filter === ind
                  ? "bg-accent-blue text-white"
                  : "bg-white/5 text-muted hover:text-foreground"
              }`}
            >
              {ind === "all" ? "All" : t(`${ind}.title`)}
            </button>
          ))}
        </div>

        {/* Case cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((c) => (
              <motion.div
                key={c.key}
                layout
                className="p-8 rounded-2xl bg-card glow-border"
              >
                <div className="text-4xl mb-4">{c.icon}</div>
                <h3 className="text-xl font-bold mb-2">{t(`${c.key}.title`)}</h3>
                <p className="text-sm text-muted mb-2">{c.client}</p>
                <p className="text-muted text-sm leading-relaxed mb-6">{c.scenario}</p>
                <div className="space-y-3 border-t border-white/10 pt-4">
                  {c.results.map((r, j) => (
                    <div key={j} className="flex justify-between items-center">
                      <span className="text-sm text-muted">{r.label}</span>
                      <span className="text-sm font-bold gradient-text">{r.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
