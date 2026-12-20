"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import Image from "next/image";

const products = [
  { key: "dts", icon: "database", gradient: "from-accent-blue to-accent-purple" },
  { key: "agent", icon: "bot", gradient: "from-accent-purple to-accent-violet" },
  { key: "analytics", icon: "chart", gradient: "from-accent-cyan to-accent-green" },
] as const;

export default function ProductsSection() {
  const t = useTranslations("products");
  const locale = useLocale();

  return (
    <section className="py-20 px-6 md:py-24">
      <div className="max-w-7xl mx-auto">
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
          className="text-muted text-center mb-16 text-lg"
        >
          {t("sectionSubtitle")}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.article
              key={product.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-2xl bg-card glow-border backdrop-blur-sm flex flex-col"
            >
              <Link href={`/${locale}/products${product.key === "dts" ? "" : product.key === "agent" ? "/studio" : "/analytics"}`} className="block overflow-hidden border-b border-accent-blue/10 bg-accent-blue/5"><Image src={`/products/${product.key === "dts" ? "data-platform" : product.key === "agent" ? "ai-studio" : "data-analytics"}${locale === "en" ? ".en" : ""}.svg`} alt={t(`${product.key}.title`)} width={1440} height={900} sizes="(max-width: 767px) 100vw, 33vw" className="w-full h-auto transition-transform duration-500 hover:scale-[1.02]" /></Link>
              <div className="p-7 flex flex-1 flex-col">
              <div
                className={`w-12 h-12 mb-6 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-white`}
              >
                <Icon name={product.icon} />
              </div>
              <h3 className="text-xl font-semibold mb-1">
                {t(`${product.key}.title`)}
              </h3>
              <p className="text-sm text-accent-cyan mb-4">
                {t(`${product.key}.tagline`)}
              </p>
              <p className="text-muted text-sm leading-7 mb-6">
                {t(`${product.key}.description`)}
              </p>
              <ul className="mb-6 space-y-3">
                {(t.raw(`${product.key}.features`) as string[]).slice(0, 3).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted leading-6"><Icon name="check" className="mt-0.5 w-4 h-4 shrink-0 text-accent-green" />{feature}</li>
                ))}
              </ul>
              <Link href={`/${locale}/products${product.key === "dts" ? "" : product.key === "agent" ? "/studio" : "/analytics"}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-accent-purple transition-colors">
                {t("learnMore")}<Icon name="arrowRight" className="w-4 h-4" />
              </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 text-accent-cyan hover:text-foreground transition-colors font-medium"
          >
            {t("viewAll")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
