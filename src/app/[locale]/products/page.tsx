"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const products = [
  {
    key: "automation",
    icon: "⚡",
    gradient: "from-accent-blue to-accent-purple",
    features: [
      "Intelligent workflow orchestration",
      "Auto-scaling agent pipelines",
      "Real-time monitoring & alerts",
      "Custom trigger conditions",
      "Multi-system integration",
      "Audit trail & compliance",
    ],
  },
  {
    key: "agent",
    icon: "🤖",
    gradient: "from-accent-purple to-accent-violet",
    features: [
      "Multi-model LLM support",
      "Tool use & function calling",
      "Memory & context management",
      "Multi-agent collaboration",
      "Sandboxed execution environment",
      "Fine-tuning & optimization",
    ],
  },
  {
    key: "copilot",
    icon: "🧠",
    gradient: "from-accent-cyan to-accent-green",
    features: [
      "Business context awareness",
      "Knowledge base integration",
      "Natural language interface",
      "Code & document generation",
      "Team collaboration tools",
      "Role-based access control",
    ],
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
          className="text-4xl md:text-6xl font-bold text-center mb-6 gradient-text"
        >
          {t("sectionTitle")}
        </motion.h1>

        <div className="mt-24 space-y-32">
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
                <div className="text-5xl mb-6">{product.icon}</div>
                <h2 className="text-3xl font-bold mb-4">
                  {t(`${product.key}.title`)}
                </h2>
                <p className="text-muted text-lg leading-relaxed mb-8">
                  {t(`${product.key}.description`)}
                </p>
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.features.map((feature, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.08 }}
                      className="p-4 rounded-xl bg-card glow-border"
                    >
                      <span className="text-sm text-muted">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
