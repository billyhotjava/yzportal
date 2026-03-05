"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const values = [
  { icon: "🚀", title: "Innovation First", description: "Pushing the boundaries of what AI can do for enterprises." },
  { icon: "🤝", title: "Customer Success", description: "Your success is our mission. We partner deeply with every client." },
  { icon: "🔒", title: "Trust & Security", description: "Enterprise-grade security and data privacy at every layer." },
  { icon: "🌍", title: "Global Vision", description: "Building AI solutions that work across languages and cultures." },
];

const timeline = [
  { year: "2022", event: "Company founded with a vision for enterprise AI" },
  { year: "2023", event: "Launched AI Agent platform, first enterprise clients" },
  { year: "2024", event: "Series A funding, expanded to 100+ enterprise customers" },
  { year: "2025", event: "Multi-Agent platform launch, global expansion" },
  { year: "2026", event: "Industry-leading AI automation platform" },
];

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
          <p className="text-muted text-xl leading-relaxed">{t("missionText")}</p>
        </motion.section>

        {/* Values */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card glow-border text-center"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                <p className="text-muted text-sm">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-16"
          >
            Our Journey
          </motion.h2>
          <div className="max-w-2xl mx-auto space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="text-lg font-bold gradient-text whitespace-nowrap">{item.year}</div>
                <div className="flex-1 pb-8 border-l border-white/10 pl-6 relative">
                  <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-accent-blue" />
                  <p className="text-muted">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="contact"
          className="max-w-2xl mx-auto text-center p-12 rounded-2xl bg-card glow-border"
        >
          <h2 className="text-3xl font-bold mb-4">{t("contact")}</h2>
          <p className="text-muted mb-8">Get in touch with our team to learn how we can help transform your business.</p>
          <div className="space-y-3 text-muted">
            <p>Email: contact@yzcloud.ai</p>
            <p>Phone: +86 400-XXX-XXXX</p>
            <p>Address: Shanghai, China</p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
