"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";

const products = [
  { key: "dts", icon: "database", color: "bg-primary" },
  { key: "agent", icon: "bot", color: "bg-accent-purple" },
  { key: "analytics", icon: "chart", color: "bg-accent-green" },
] as const;

export default function ProductsSection() {
  const t = useTranslations("products");
  const locale = useLocale();

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="01" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-8 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-5">
                <IconBadge name={product.icon} color={product.color} />
                <h3 className="text-lg font-bold">{t(`${product.key}.title`)}</h3>
              </div>
              <p className="font-semibold text-foreground mb-5">{t(`${product.key}.tagline`)}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {(t.raw(`${product.key}.features`) as string[]).slice(0, 3).map((f) => (
                  <span key={f} className="px-3 py-1 text-xs text-muted bg-white rounded-full">
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={`/${locale}/products`}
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
