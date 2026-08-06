"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import ContactSection from "@/components/sections/ContactSection";

const valueIcons = ["target", "users", "shield", "clock"] as const;

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <div className="pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-center mb-20 gradient-text"
        >
          {t("title")}
        </motion.h1>

        {/* Mission */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-32"
        >
          <h2 className="text-3xl font-bold mb-6">{t("mission")}</h2>
          <p className="text-muted text-xl leading-relaxed">
            {t("missionText")}
          </p>
        </motion.section>

        {/* Values */}
        <section className="mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-16"
          >
            {t("valuesTitle")}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(t.raw("values") as { title: string; description: string }[]).map(
              (v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-card glow-border text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-cyan">
                    <Icon name={valueIcons[i]} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="text-muted text-sm">{v.description}</p>
                </motion.div>
              )
            )}
          </div>
        </section>
      </div>
      <ContactSection />
    </div>
  );
}
