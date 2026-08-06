"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import ContactSection from "@/components/sections/ContactSection";

const secondary = [
  { key: "delivery", icon: "layers", gradient: "from-accent-blue to-accent-purple" },
  { key: "training", icon: "book", gradient: "from-accent-cyan to-accent-green" },
] as const;

export default function ServicesPage() {
  const t = useTranslations("services");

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

        {/* FDE flagship */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-24"
        >
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-violet flex items-center justify-center">
            <Icon name="compass" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            {t("fde.title")}
          </h2>
          <p className="text-accent-cyan mb-4">{t("fde.tagline")}</p>
          <p className="text-muted text-lg leading-relaxed">
            {t("fde.description")}
          </p>
        </motion.section>

        {/* FDE phases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {[0, 1, 2, 3].map((phase, i) => (
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-card glow-border"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center font-bold text-accent-cyan">
                  0{phase + 1}
                </span>
                <h3 className="text-xl font-semibold">
                  {t(`fde.phases.${phase}.title`)}
                </h3>
              </div>
              <p className="text-muted leading-relaxed">
                {t(`fde.phases.${phase}.description`)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Secondary services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondary.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-card glow-border"
            >
              <div
                className={`w-12 h-12 mb-5 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center`}
              >
                <Icon name={s.icon} />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {t(`${s.key}.title`)}
              </h3>
              <p className="text-muted leading-relaxed">
                {t(`${s.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
