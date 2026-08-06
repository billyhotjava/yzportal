"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import ContactSection from "@/components/sections/ContactSection";

const products = [
  {
    key: "dts",
    icon: "database",
    gradient: "from-accent-blue to-accent-purple",
  },
  {
    key: "agent",
    icon: "bot",
    gradient: "from-accent-purple to-accent-violet",
  },
  {
    key: "analytics",
    icon: "chart",
    gradient: "from-accent-cyan to-accent-green",
  },
] as const;

export default function ProductsPage() {
  const t = useTranslations("products");

  return (
    <div className="pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-center mb-4 gradient-text"
        >
          {t("sectionTitle")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-muted text-center text-lg mb-20"
        >
          {t("sectionSubtitle")}
        </motion.p>

        <div className="space-y-24">
          {products.map((product, i) => (
            <motion.section
              key={product.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div
                  className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center`}
                >
                  <Icon name={product.icon} />
                </div>
                <h2 className="text-3xl font-bold mb-1">
                  {t(`${product.key}.title`)}
                </h2>
                <p className="text-accent-cyan mb-4">
                  {t(`${product.key}.tagline`)}
                </p>
                <p className="text-muted text-lg leading-relaxed">
                  {t(`${product.key}.description`)}
                </p>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(t.raw(`${product.key}.features`) as string[]).map(
                    (feature, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.08 }}
                        className="p-4 rounded-xl bg-card glow-border flex items-start gap-3"
                      >
                        <Icon
                          name="check"
                          className="w-5 h-5 shrink-0 mt-0.5 text-accent-green"
                        />
                        <span className="text-sm text-muted">{feature}</span>
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
