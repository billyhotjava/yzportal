"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

const products = [
  { key: "dts", icon: "database", gradient: "from-accent-blue to-accent-purple" },
  { key: "agent", icon: "bot", gradient: "from-accent-purple to-accent-violet" },
  { key: "analytics", icon: "chart", gradient: "from-accent-cyan to-accent-green" },
] as const;

export default function ProductsSection() {
  const t = useTranslations("products");
  const locale = useLocale();

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm flex flex-col"
            >
              <div
                className={`w-12 h-12 mb-6 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-foreground`}
              >
                <Icon name={product.icon} />
              </div>
              <h3 className="text-xl font-semibold mb-1">
                {t(`${product.key}.title`)}
              </h3>
              <p className="text-sm text-accent-cyan mb-4">
                {t(`${product.key}.tagline`)}
              </p>
              <p className="text-muted text-sm leading-relaxed">
                {t(`${product.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 text-accent-cyan hover:text-foreground transition-colors font-medium"
          >
            {t("viewAll")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
