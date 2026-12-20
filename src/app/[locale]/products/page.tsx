import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Icon from "@/components/ui/Icon";
import ProductApplications from "@/components/products/ProductApplications";
import ProductFigure from "@/components/products/ProductFigure";
import ProductNavigation from "@/components/products/ProductNavigation";
import { getProductPagesContent, productSlugs } from "@/content/products-pages";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  const c = getProductPagesContent(locale);

  return (
    <div className="px-6 pb-20 pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <ProductNavigation locale={locale} />
        <section id="dts" className="grid scroll-mt-24 items-center gap-9 lg:grid-cols-[0.85fr_1.3fr]">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-accent-blue">{t("sectionTitle")} · DTS</p>
            <h1 className="mb-5 text-4xl font-bold leading-tight md:text-5xl">{t("dts.title")}</h1>
            <p className="mb-5 text-xl font-medium leading-8 text-accent-blue">{t("dts.tagline")}</p>
            <p className="leading-8 text-muted">{c.overview.description}</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link href={`/${locale}/products/stack`} className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white hover:bg-accent-purple">{t("dtsDetails.explore")}<Icon name="arrowRight" className="h-4 w-4" /></Link><Link href={`/${locale}/engineering`} className="rounded-full border border-accent-blue/25 bg-white px-5 py-3 text-sm font-semibold text-accent-blue">{c.labels.engineering}</Link></div>
          </div>
          <ProductFigure src="/products/data-platform.svg" title={t("presentation.overviewCaption")} priority />
        </section>

        <section id="dts-architecture" className="mt-12 scroll-mt-24 border-y border-accent-blue/15 py-9">
          <div className="mb-7 grid gap-4 lg:grid-cols-2 lg:gap-12"><h2 className="text-2xl font-semibold">{c.overview.architectureTitle}</h2><p className="text-sm leading-7 text-muted">{c.overview.architectureDescription}</p></div>
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.75fr]"><ExplainerVisual variant="architecture" locale={locale} compact /><ol className="space-y-6">{c.overview.layers.map((layer, index) => <li key={layer.title} className="flex gap-4"><span className="mt-1 font-mono text-xs text-accent-blue">0{index + 1}</span><div><h3 className="mb-2 text-base font-semibold">{layer.title}</h3><p className="text-sm leading-7 text-muted">{layer.detail}</p></div></li>)}</ol></div>
        </section>

        <section className="mt-12">
          <div className="mb-7"><h2 className="mb-3 text-2xl font-semibold">{c.overview.modulesTitle}</h2><p className="max-w-3xl text-sm leading-7 text-muted">{c.overview.modulesDescription}</p></div>
          <div className="grid gap-5 md:grid-cols-2">
            {productSlugs.map((slug) => {
              const product = c.products[slug];
              return <article id={product.anchor} key={slug} className="flex scroll-mt-24 flex-col rounded-2xl border border-accent-blue/15 bg-white p-6 md:p-7"><div className="mb-4 flex items-center gap-3"><Icon name={product.icon} className="h-6 w-6 text-accent-blue" /><p className="text-xs font-semibold tracking-wider text-accent-blue">{product.name}</p></div><h3 className="mb-3 text-xl font-semibold"><Link href={`/${locale}/products/${slug}`} className="hover:text-accent-blue">{product.title}</Link></h3><p className="mb-5 text-sm leading-7 text-muted">{product.description}</p><Link href={`/${locale}/products/${slug}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">{c.labels.explore}<Icon name="arrowRight" className="h-4 w-4" /></Link></article>;
            })}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">{c.overview.supporting.map((module, index) => <div key={module.name} className="border-l-2 border-accent-blue/20 py-1 pl-5"><h3 className="mb-2 text-xs font-semibold tracking-wider text-accent-blue">{module.name}</h3><p className="text-sm leading-7 text-muted">{module.description}</p><Link href={`/${locale}/${index === 0 ? "industries" : "engineering"}`} className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent-blue">{index === 0 ? c.labels.industries : c.labels.engineering}<Icon name="arrowRight" className="h-4 w-4" /></Link></div>)}</div>
        </section>

        <ProductApplications locale={locale} />

        <section className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-accent-blue/15 pt-8"><div><h2 className="mb-2 text-xl font-semibold">{c.overview.contactTitle}</h2><p className="text-sm leading-7 text-muted">{c.overview.contactDescription}</p></div><div className="flex flex-wrap gap-3"><Link href={`/${locale}/security`} className="rounded-full border border-accent-blue/25 bg-white px-5 py-3 text-sm font-semibold text-accent-blue">{c.labels.security}</Link><Link href={`/${locale}/contact`} className="rounded-full bg-accent-blue px-5 py-3 text-sm font-semibold text-white hover:bg-accent-purple">{c.labels.contact}</Link></div></section>
      </div>
    </div>
  );
}
