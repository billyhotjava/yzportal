"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";

const cases = [
  { key: "manufacturing", icon: "factory", color: "bg-primary" },
  { key: "energy", icon: "zap", color: "bg-accent-orange" },
  { key: "research", icon: "flask", color: "bg-accent-purple" },
] as const;

export default function CasesSection() {
  const t = useTranslations("cases");
  const locale = useLocale();

  return (
    <section className="py-24 px-6 bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="04" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white border border-line flex flex-col"
            >
              <div className="flex items-center gap-4 mb-5">
                <IconBadge name={c.icon} color={c.color} />
                <div>
                  <h3 className="font-bold">{t(`${c.key}.title`)}</h3>
                  <p className="text-xs text-subtle">{t(`${c.key}.client`)}</p>
                </div>
              </div>
              <div className="border-t border-line pt-4 mt-auto font-semibold text-primary">
                {t(`${c.key}.outcomes.0`)}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={`/${locale}/cases`}
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium"
          >
            {t("viewAll")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
