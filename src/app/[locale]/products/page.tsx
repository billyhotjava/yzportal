"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/sections/ContactSection";

const products = [
  { key: "dts", icon: "database", color: "bg-primary" },
  { key: "agent", icon: "bot", color: "bg-accent-purple" },
  { key: "analytics", icon: "chart", color: "bg-accent-green" },
] as const;

export default function ProductsPage() {
  const t = useTranslations("products");

  return (
    <div className="pt-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader as="h1" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="space-y-6">
          {products.map((product) => (
            <motion.section
              key={product.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-8 md:p-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center"
            >
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-4">
                  <IconBadge name={product.icon} color={product.color} size="lg" />
                  <h2 className="text-2xl font-bold">{t(`${product.key}.title`)}</h2>
                </div>
                <p className="font-semibold mb-2">{t(`${product.key}.tagline`)}</p>
                <p className="text-muted">{t(`${product.key}.description`)}</p>
              </div>
              <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {(t.raw(`${product.key}.features`) as string[]).map((feature) => (
                  <div key={feature} className="p-4 rounded-xl bg-white flex items-center gap-2 text-sm">
                    <Icon name="check" className="w-4 h-4 shrink-0 text-accent-green" />
                    {feature}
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
