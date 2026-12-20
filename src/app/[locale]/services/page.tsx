"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/sections/ContactSection";
import SectionNavigation from "@/components/ui/SectionNavigation";

const secondary = [
  { key: "delivery", icon: "layers", color: "bg-accent-cyan" },
  { key: "training", icon: "book", color: "bg-accent-green" },
] as const;

export default function ServicesPage() {
  const t = useTranslations("services");
  const locale = useLocale();

  return (
    <div className="pt-28">
      <div className="max-w-7xl mx-auto px-6">
        <SectionNavigation locale={locale} section="services" current="/services" />
        <SectionHeader as="h1" eyebrow={t("sectionTitle")} title={t("headline")} />

        {/* FDE flagship */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-10 rounded-2xl bg-primary text-white mb-6"
        >
          <div className="flex items-center gap-4 mb-2">
            <IconBadge name="compass" color="bg-white/15" size="lg" />
            <h2 className="text-2xl md:text-3xl font-bold">{t("fde.title")}</h2>
          </div>
          <p className="text-white/80 mb-8">{t("fde.description")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((phase) => (
              <div key={phase} className="p-5 rounded-xl bg-white text-foreground">
                <span className="inline-flex w-8 h-8 mb-3 rounded-md bg-primary text-white text-sm font-bold items-center justify-center">
                  {phase + 1}
                </span>
                <h3 className="font-bold mb-1">{t(`fde.phases.${phase}.title`)}</h3>
                <p className="text-sm text-subtle">{t(`fde.phases.${phase}.description`)}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Secondary services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-8 flex items-center gap-5"
            >
              <IconBadge name={s.icon} color={s.color} size="lg" />
              <div>
                <h3 className="text-xl font-bold mb-1">{t(`${s.key}.title`)}</h3>
                <p className="text-sm text-subtle">{t(`${s.key}.description`)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
