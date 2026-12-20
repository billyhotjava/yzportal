"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

export default function ServicesSection() {
  const t = useTranslations("services");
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[0, 1, 2, 3].map((phase, i) => (
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-bold text-accent-cyan">
                  0{phase + 1}
                </span>
                <span className="w-8 h-px bg-accent-blue/15" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                {t(`fde.phases.${phase}.title`)}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {t(`fde.phases.${phase}.description`)}
              </p>
              <div className="mt-5 border-t border-accent-blue/10 pt-4"><p className="mb-2 text-xs font-semibold text-accent-blue">{t("deliverableLabel")}</p><p className="text-sm leading-7 text-muted">{t(`fde.phases.${phase}.deliverable`)}</p></div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-2 lg:col-span-4 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl bg-white/90 border border-accent-blue/15"
          >
            <div>
              <h3 className="text-xl font-bold mb-2">{t("fde.title")}</h3>
              <p className="text-muted text-sm max-w-2xl">
                {t("fde.description")}
              </p>
            </div>
            <Link
              href={`/${locale}/services`}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-accent-blue hover:bg-accent-purple text-white rounded-full font-medium transition-colors"
            >
              {t("fde.tagline")}
              <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
