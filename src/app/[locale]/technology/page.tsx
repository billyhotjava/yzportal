"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const techCapabilities = [
  {
    key: "multiAgent",
    icon: "🔗",
    description: "Orchestrate multiple specialized agents that collaborate to solve complex enterprise problems. Agents communicate via structured protocols with built-in conflict resolution.",
    metrics: [
      { label: "Agent Types", value: "20+" },
      { label: "Concurrent Tasks", value: "1000+" },
    ],
  },
  {
    key: "rag",
    icon: "📚",
    description: "Advanced retrieval-augmented generation with hybrid search, reranking, and dynamic chunk strategies. Supports enterprise knowledge bases at scale.",
    metrics: [
      { label: "Retrieval Accuracy", value: "98.5%" },
      { label: "Latency (p99)", value: "<200ms" },
    ],
  },
  {
    key: "llm",
    icon: "🧠",
    description: "Multi-model orchestration supporting GPT-4, Claude, open-source models, and custom fine-tuned models. Automatic routing based on task complexity and cost optimization.",
    metrics: [
      { label: "Models Supported", value: "50+" },
      { label: "Cost Savings", value: "60%" },
    ],
  },
  {
    key: "dataLake",
    icon: "🗄️",
    description: "Unified data lake connecting structured databases, document stores, APIs, and real-time streams. AI-native data governance with automated classification and lineage tracking.",
    metrics: [
      { label: "Data Sources", value: "100+" },
      { label: "Processing", value: "PB-scale" },
    ],
  },
  {
    key: "workflow",
    icon: "⚙️",
    description: "Visual workflow designer with AI-powered step suggestions. Supports conditional branching, parallel execution, human-in-the-loop, and error recovery.",
    metrics: [
      { label: "Workflow Templates", value: "200+" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
];

export default function TechnologyPage() {
  const t = useTranslations("technology");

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
          {t("subtitle")}
        </motion.p>

        <div className="space-y-12">
          {techCapabilities.map((tech, i) => (
            <motion.div
              key={tech.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 md:p-12 rounded-2xl bg-card glow-border"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl">{tech.icon}</span>
                    <h2 className="text-2xl font-bold">{t(`items.${tech.key}`)}</h2>
                  </div>
                  <p className="text-muted leading-relaxed">{tech.description}</p>
                </div>
                <div className="flex flex-col gap-4 justify-center">
                  {tech.metrics.map((metric, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.1 }}
                      className="text-center p-4 rounded-xl bg-white/5"
                    >
                      <div className="text-2xl font-bold gradient-text">{metric.value}</div>
                      <div className="text-sm text-muted mt-1">{metric.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
