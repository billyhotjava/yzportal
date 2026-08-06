"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import ContactSection from "@/components/sections/ContactSection";

const industries = [
  { key: "energy", icon: "zap", gradient: "from-accent-cyan to-accent-green" },
  { key: "research", icon: "flask", gradient: "from-accent-blue to-accent-purple" },
  { key: "manufacturing", icon: "factory", gradient: "from-accent-purple to-accent-violet" },
] as const;

export default function IndustriesPage() {
  const t = useTranslations("industries");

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
          className="text-muted text-center text-lg mb-20"
        >
          {t("sectionSubtitle")}
        </motion.p>

        <div className="space-y-24">
          {industries.map((industry, i) => (
            <motion.section
              key={industry.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div
                  className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center`}
                >
                  <Icon name={industry.icon} />
                </div>
                <h2 className="text-3xl font-bold mb-1">
                  {t(`${industry.key}.title`)}
                </h2>
                <p className="text-accent-cyan mb-4">
                  {t(`${industry.key}.tagline`)}
                </p>
                <p className="text-muted text-lg leading-relaxed">
                  {t(`${industry.key}.description`)}
                </p>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="space-y-4">
                  {[0, 1, 2].map((j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.08 }}
                      className="p-5 rounded-xl bg-card glow-border flex items-start gap-3"
                    >
                      <Icon
                        name="check"
                        className="w-5 h-5 shrink-0 mt-0.5 text-accent-green"
                      />
                      <span className="text-muted">
                        {t(`${industry.key}.scenarios.${j}`)}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
