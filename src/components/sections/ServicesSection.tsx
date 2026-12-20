"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ServicesSection() {
  const t = useTranslations("services");
  const locale = useLocale();

  return (
    <section className="py-24 px-6 bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="02" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[0, 1, 2, 3].map((phase) => (
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: phase * 0.08 }}
              className="p-6 rounded-2xl bg-white border border-line"
            >
              <span className="inline-flex w-8 h-8 mb-4 rounded-md bg-primary text-white text-sm font-bold items-center justify-center">
                {phase + 1}
              </span>
              <h3 className="font-bold mb-2">{t(`fde.phases.${phase}.title`)}</h3>
              <p className="text-sm text-subtle">{t(`fde.phases.${phase}.description`)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 rounded-2xl bg-primary text-white"
        >
          <div>
            <h3 className="text-xl font-bold mb-1">{t("fde.title")}</h3>
            <p className="text-white/80 text-sm">{t("fde.description")}</p>
          </div>
          <Link
            href={`/${locale}/services`}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-primary hover:bg-surface rounded-full font-medium transition-colors"
          >
            {t("cta")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
