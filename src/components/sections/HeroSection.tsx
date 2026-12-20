"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import ColorBar from "@/components/ui/ColorBar";

const Scene = dynamic(() => import("@/components/3d/Scene"), { ssr: false });

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-surface to-white">
      <div className="absolute inset-0 bg-grid" />
      <Scene />
      {/* 文字区域提亮，保证网络背景上的可读性 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0)_60%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 mb-8"
        >
          <span className="text-xs tracking-widest text-subtle">{t("eyebrow")}</span>
          <ColorBar />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6 text-foreground"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-muted mb-10"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="#contact"
            className="px-8 py-3 text-white bg-primary hover:bg-primary-hover rounded-full font-medium transition-colors text-center"
          >
            {t("cta1")}
          </Link>
          <Link
            href={`/${locale}/products`}
            className="px-8 py-3 border border-primary/30 bg-white rounded-full font-medium text-primary hover:border-primary transition-colors text-center"
          >
            {t("cta2")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
