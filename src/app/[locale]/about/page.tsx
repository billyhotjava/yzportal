"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import IconBadge from "@/components/ui/IconBadge";
import ColorBar from "@/components/ui/ColorBar";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactSection from "@/components/sections/ContactSection";

const values = [
  { icon: "target", color: "bg-primary" },
  { icon: "users", color: "bg-accent-green" },
  { icon: "shield", color: "bg-accent-purple" },
  { icon: "clock", color: "bg-accent-orange" },
] as const;

export default function AboutPage() {
  const t = useTranslations("about");
  const items = t.raw("values") as { title: string; description: string }[];

  return (
    <div className="pt-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader as="h1" eyebrow={t("title")} title={t("missionText")} />
        <ColorBar className="-mt-4 mb-16" />

        <h2 className="text-xl font-bold mb-6">{t("valuesTitle")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-6"
            >
              <div className="mb-4">
                <IconBadge name={values[i].icon} color={values[i].color} />
              </div>
              <h3 className="font-bold mb-1">{v.title}</h3>
              <p className="text-sm text-subtle">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
