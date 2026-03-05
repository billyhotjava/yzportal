"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const products = [
  { key: "automation", icon: "⚡" },
  { key: "agent", icon: "🤖" },
  { key: "copilot", icon: "🧠" },
] as const;

export default function ProductsSection() {
  const t = useTranslations("products");

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text"
        >
          {t("sectionTitle")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-card glow-border backdrop-blur-sm"
            >
              <div className="text-4xl mb-6">{product.icon}</div>
              <h3 className="text-xl font-semibold mb-3">
                {t(`${product.key}.title`)}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {t(`${product.key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
