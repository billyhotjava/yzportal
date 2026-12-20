"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";

const items = [
  { key: "email", icon: "mail" },
  { key: "phone", icon: "phone" },
  { key: "address", icon: "mapPin" },
] as const;

export default function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto p-10 rounded-2xl bg-surface"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-1">{t("title")}</h2>
            <p className="text-subtle">{t("subtitle")}</p>
          </div>
          <a
            href={`mailto:${t("emailValue")}`}
            className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 text-white bg-primary hover:bg-primary-hover rounded-full font-medium transition-colors"
          >
            {t("action")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item.key} className="flex items-center gap-4 p-4 rounded-xl bg-white">
              <IconBadge name={item.icon} />
              <div>
                <div className="text-xs text-subtle">{t(item.key)}</div>
                <div className="font-medium">{t(`${item.key}Value`)}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
