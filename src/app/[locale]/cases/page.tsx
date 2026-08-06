"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import ContactSection from "@/components/sections/ContactSection";

const industries = ["all", "manufacturing", "energy", "research"] as const;

const caseStudies = [
  {
    key: "manufacturing",
    industry: "manufacturing",
    icon: "factory",
    gradient: "from-accent-purple to-accent-violet",
  },
  {
    key: "energy",
    industry: "energy",
    icon: "zap",
    gradient: "from-accent-cyan to-accent-green",
  },
  {
    key: "research",
    industry: "research",
    icon: "flask",
    gradient: "from-accent-blue to-accent-purple",
  },
];

export default function CasesPage() {
  const t = useTranslations("cases");
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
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
          {t("sectionSubtitle")}
        </motion.p>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 mb-16 flex-wrap">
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
              {ind === "all" ? t("all") : t(`${ind}.title`)}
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
                className="p-8 rounded-2xl bg-card glow-border flex flex-col"
              >
                <div
                  className={`w-12 h-12 mb-5 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center`}
                >
                  <Icon name={c.icon} />
                </div>
                <h3 className="text-xl font-bold mb-2">{t(`${c.key}.title`)}</h3>
                <p className="text-sm text-muted mb-2">{t(`${c.key}.client`)}</p>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {t(`${c.key}.scenario`)}
                </p>
                <div className="space-y-2.5 border-t border-white/10 pt-4 mt-auto">
                  {[0, 1, 2].map((j) => (
                    <div
                      key={j}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <Icon
                        name="check"
                        className="w-4 h-4 mt-0.5 shrink-0 text-accent-green"
                      />
                      {t(`${c.key}.outcomes.${j}`)}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <ContactSection />
    </div>
  );
}
