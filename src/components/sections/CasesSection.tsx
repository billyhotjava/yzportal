"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

const cases = [
  { key: "manufacturing", icon: "factory", outcome: "outcomes.0" },
  { key: "energy", icon: "zap", outcome: "outcomes.0" },
  { key: "research", icon: "flask", outcome: "outcomes.0" },
] as const;

export default function CasesSection() {
  const t = useTranslations("cases");
  const locale = useLocale();

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-50" />
      <div className="max-w-7xl mx-auto relative z-10">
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
          {t("sectionSubtitle")}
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
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm flex flex-col"
            >
              <div className="w-12 h-12 mb-6 rounded-xl bg-accent-green/10 flex items-center justify-center text-accent-green">
                <Icon name={c.icon} />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t(`${c.key}.title`)}
              </h3>
              <p className="text-sm text-muted mb-4">
                {t(`${c.key}.client`)}
              </p>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {t(`${c.key}.scenario`)}
              </p>
              <div className="border-t border-accent-blue/15 pt-4 mt-auto">
                <span className="text-sm font-bold gradient-text">
                  {t(`${c.key}.${c.outcome}`)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/cases`}
            className="inline-flex items-center gap-2 text-accent-cyan hover:text-foreground transition-colors font-medium"
          >
            {t("sectionTitle")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
