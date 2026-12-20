"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/sections/ContactSection";

const industries = [
  { key: "energy", icon: "zap", color: "bg-accent-orange" },
  { key: "research", icon: "flask", color: "bg-accent-purple" },
  { key: "manufacturing", icon: "factory", color: "bg-primary" },
] as const;

export default function IndustriesPage() {
  const t = useTranslations("industries");

  return (
    <div className="pt-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader as="h1" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="space-y-6">
          {industries.map((industry) => (
            <motion.section
              key={industry.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-8 md:p-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center"
            >
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-4">
                  <IconBadge name={industry.icon} color={industry.color} size="lg" />
                  <h2 className="text-2xl font-bold">{t(`${industry.key}.title`)}</h2>
                </div>
                <p className="font-semibold mb-2">{t(`${industry.key}.tagline`)}</p>
                <p className="text-muted">{t(`${industry.key}.description`)}</p>
              </div>
              <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(t.raw(`${industry.key}.scenarios`) as string[]).map((s) => (
                  <div key={s} className="p-4 rounded-xl bg-white flex items-center gap-2 text-sm">
                    <Icon name="check" className="w-4 h-4 shrink-0 text-accent-green" />
                    {s}
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
