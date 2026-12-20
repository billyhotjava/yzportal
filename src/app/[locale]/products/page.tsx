import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Icon from "@/components/ui/Icon";
import IconBadge from "@/components/ui/IconBadge";
import SectionHeader from "@/components/ui/SectionHeader";
import ProductNavigation from "@/components/products/ProductNavigation";
import ContactSection from "@/components/sections/ContactSection";
import { getProductPagesContent, productSlugs } from "@/content/products-pages";
import { productColor } from "@/content/palette";

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  const c = getProductPagesContent(locale);

  return (
    <div className="pt-28">
      <div className="max-w-7xl mx-auto px-6">
        <ProductNavigation locale={locale} />
        <SectionHeader as="h1" eyebrow={t("sectionTitle")} title={t("headline")} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {productSlugs.map((slug) => {
            const product = c.products[slug];
            return (
              <Link key={slug} href={`/${locale}/products/${slug}`} className="card group p-8 flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <IconBadge name={product.icon} color={productColor[slug]} size="lg" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-primary">{product.name}</p>
                    <h2 className="text-2xl font-bold">{product.title}</h2>
                  </div>
                </div>
                <p className="text-muted mb-5">{product.subtitle}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((f) => (
                    <span key={f.title} className="px-3 py-1 text-xs text-muted bg-white rounded-full">
                      {f.title}
                    </span>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:text-primary-hover">
                  {c.labels.explore}
                  <Icon name="arrowRight" className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
