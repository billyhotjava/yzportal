"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

const industries = [
  { key: "energy", icon: "zap" },
  { key: "research", icon: "flask" },
  { key: "manufacturing", icon: "factory" },
] as const;

export default function IndustriesSection() {
  const t = useTranslations("industries");
  const locale = useLocale();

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
          {t("sectionSubtitle")}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm flex flex-col"
            >
              <div className="w-12 h-12 mb-6 rounded-xl bg-accent-purple/10 flex items-center justify-center text-accent-violet">
                <Icon name={industry.icon} />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t(`${industry.key}.title`)}
              </h3>
              <p className="text-sm text-accent-cyan mb-3">
                {t(`${industry.key}.tagline`)}
              </p>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {t(`${industry.key}.description`)}
              </p>
              <ul className="space-y-2 mt-auto">
                {[0, 1, 2].map((j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <Icon
                      name="check"
                      className="w-4 h-4 mt-0.5 shrink-0 text-accent-green"
                    />
                    {t(`${industry.key}.scenarios.${j}`)}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/industries`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan hover:text-foreground transition-colors"
              >
                {t("learnMore")}
                <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
