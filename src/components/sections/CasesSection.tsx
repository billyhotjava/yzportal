"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const cases = [
  { key: "manufacturing", icon: "🏭", metric: "99.5%", metricLabel: "Accuracy" },
  { key: "energy", icon: "⚡", metric: "40%", metricLabel: "Cost Reduction" },
  { key: "research", icon: "🔬", metric: "10x", metricLabel: "Faster Analysis" },
] as const;

export default function CasesSection() {
  const t = useTranslations("cases");

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-4 gradient-text"
        >
          {t("sectionTitle")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted text-center mb-16 text-lg"
        >
          {t("subtitle")}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm"
            >
              <div className="text-4xl mb-4">{c.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{t(`${c.key}.title`)}</h3>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {t(`${c.key}.description`)}
              </p>
              <div className="border-t border-white/10 pt-4">
                <span className="text-3xl font-bold gradient-text">{c.metric}</span>
                <span className="text-muted text-sm ml-2">{c.metricLabel}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
