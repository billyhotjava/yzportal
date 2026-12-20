"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

const items = [
  { key: "email", icon: "mail" },
  { key: "phone", icon: "phone" },
  { key: "address", icon: "mapPin" },
] as const;

export default function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-50" />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-center mb-6 gradient-text"
        >
          {t("title")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted text-center text-lg mb-12"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="p-10 rounded-2xl bg-card glow-border backdrop-blur-sm"
        >
          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.key} className="flex items-center gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-cyan">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted">{t(`${item.key}`)}</div>
                  <div className="text-foreground font-medium">
                    {t(`${item.key}Value`)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-accent-blue/15 text-center">
            <a
              href={`mailto:${t("emailValue")}`}
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent-blue hover:bg-accent-purple text-white rounded-full font-medium transition-colors"
            >
              {t("action")}
              <Icon name="arrowRight" className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
