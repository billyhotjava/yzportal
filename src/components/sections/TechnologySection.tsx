"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const techNodes = [
  { key: "multiAgent", x: 10, y: 50, color: "#6366F1" },
  { key: "rag", x: 30, y: 25, color: "#8B5CF6" },
  { key: "llm", x: 50, y: 50, color: "#A855F7" },
  { key: "dataLake", x: 70, y: 25, color: "#06B6D4" },
  { key: "workflow", x: 90, y: 50, color: "#10B981" },
] as const;

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 2], [2, 4],
] as const;

export default function TechnologySection() {
  const t = useTranslations("technology");

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-50" />
      <div className="max-w-7xl mx-auto relative z-10">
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
          className="text-muted text-center mb-20 text-lg"
        >
          {t("subtitle")}
        </motion.p>

        {/* Architecture diagram */}
        <div className="relative w-full max-w-4xl mx-auto aspect-[2/1]">
          <svg viewBox="0 0 100 75" className="w-full h-full" fill="none">
            {/* Connection lines */}
            {connections.map(([from, to], i) => (
              <motion.line
                key={i}
                x1={techNodes[from].x}
                y1={techNodes[from].y}
                x2={techNodes[to].x}
                y2={techNodes[to].y}
                stroke="url(#lineGradient)"
                strokeWidth="0.3"
                strokeOpacity="0.4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.15 }}
              />
            ))}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            {/* Nodes */}
            {techNodes.map((node, i) => (
              <motion.g
                key={node.key}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3 }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="6"
                  fill={node.color}
                  fillOpacity="0.15"
                  stroke={node.color}
                  strokeWidth="0.5"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="2.5"
                  fill={node.color}
                />
              </motion.g>
            ))}
          </svg>

          {/* Labels positioned over SVG */}
          {techNodes.map((node, i) => (
            <motion.div
              key={node.key}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 + 0.5 }}
              className="absolute text-center"
              style={{
                left: `${node.x}%`,
                top: `${(node.y / 75) * 100 + 12}%`,
                transform: "translateX(-50%)",
              }}
            >
              <span className="text-sm md:text-base font-medium text-foreground whitespace-nowrap">
                {t(`items.${node.key}`)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
