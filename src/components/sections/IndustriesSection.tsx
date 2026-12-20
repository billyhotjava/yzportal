"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";

const industries = [
  { key: "energy", icon: "zap", color: "bg-accent-orange" },
  { key: "research", icon: "flask", color: "bg-accent-purple" },
  { key: "manufacturing", icon: "factory", color: "bg-primary" },
] as const;

export default function IndustriesSection() {
  const t = useTranslations("industries");
  const locale = useLocale();

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="03" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-8 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-5">
                <IconBadge name={industry.icon} color={industry.color} />
                <h3 className="text-lg font-bold">{t(`${industry.key}.title`)}</h3>
              </div>
              <p className="font-semibold mb-4">{t(`${industry.key}.tagline`)}</p>
              <ul className="space-y-2 mb-6">
                {(t.raw(`${industry.key}.scenarios`) as string[]).map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-muted">
                    <Icon name="check" className="w-4 h-4 mt-0.5 shrink-0 text-accent-green" />
                    {s}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/industries/${industry.key}`}
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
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
