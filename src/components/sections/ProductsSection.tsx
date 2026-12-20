"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import { getProductPagesContent, productSlugs } from "@/content/products-pages";
import { productColor } from "@/content/palette";

export default function ProductsSection() {
  const t = useTranslations("products");
  const locale = useLocale();
  const c = getProductPagesContent(locale);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="01" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productSlugs.map((slug, i) => {
            const product = c.products[slug];
            return (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={`/${locale}/products/${slug}`} className="card group h-full p-7 flex flex-col">
                  <IconBadge name={product.icon} color={productColor[slug]} />
                  <p className="mt-5 text-xs font-semibold tracking-wider text-primary">{product.name}</p>
                  <h3 className="text-lg font-bold mb-2">{product.title}</h3>
                  <p className="text-sm text-muted mb-5">{product.subtitle}</p>
                  <Icon name="arrowRight" className="mt-auto w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href={`/${locale}/products`}
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium"
          >
            {t("viewAll")}
            <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
