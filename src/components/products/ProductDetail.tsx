import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getProductPagesContent, type ProductSlug } from "@/content/products-pages";
import DTSCapabilities from "./DTSCapabilities";
import ProductFigure from "./ProductFigure";
import ProductNavigation from "./ProductNavigation";
import ExplainerVisual from "@/components/visuals/ExplainerVisual";

const visualVariants = { stack: "architecture", studio: "agent", analytics: "analytics", wiki: "knowledge" } as const;

export default function ProductDetail({ locale, slug }: { locale: string; slug: ProductSlug }) {
  const c = getProductPagesContent(locale);
  const product = c.products[slug];
  const industryNames = locale === "en"
    ? { research: "Research", manufacturing: "Manufacturing", energy: "Energy" }
    : { research: "科研院所", manufacturing: "制造企业", energy: "能源企业" };

  return (
    <div className="px-6 pb-20 pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <ProductNavigation locale={locale} current={slug} />
        <header className={slug === "stack" ? "max-w-4xl" : "grid items-center gap-9 lg:grid-cols-[0.85fr_1.35fr]"}>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-accent-blue">{product.name}</p>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">{product.title}</h1>
            <p className="mb-5 text-xl font-medium leading-8 text-accent-blue">{product.subtitle}</p>
            <p className="leading-8 text-muted">{product.description}</p>
            <p className="mt-5 text-sm leading-7 text-muted"><span className="font-semibold text-foreground">{c.labels.audience} · </span>{product.audience}</p>
            <Link href={`/${locale}/contact`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-purple">{c.labels.contact}<Icon name="arrowRight" className="h-4 w-4" /></Link>
          </div>
          {slug !== "stack" && <ProductFigure src={`/products/${product.image}.svg`} title={product.caption} priority />}
        </header>

        {slug === "stack" && <div className="mt-12"><DTSCapabilities /></div>}

        <section className="mt-12 border-y border-accent-blue/15 py-8">
          <div className="mb-6 max-w-3xl"><h2 className="mb-3 text-2xl font-semibold">{c.labels.collaboration}</h2><p className="text-sm leading-7 text-muted">{product.collaboration}</p></div>
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.75fr]">
            <ExplainerVisual variant={visualVariants[slug]} locale={locale} compact />
            <ol className="space-y-6">{product.features.map((feature, index) => <li key={feature.title} className="flex gap-4"><span className="mt-1 font-mono text-xs text-accent-blue">0{index + 1}</span><div><h3 className="mb-2 text-base font-semibold">{feature.title}</h3><p className="text-sm leading-7 text-muted">{feature.description}</p></div></li>)}</ol>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-6"><h2 className="mb-3 text-2xl font-semibold">{c.labels.examples}</h2><p className="text-xs leading-6 text-muted">{c.labels.examplesIntro}</p></div>
          <div className="grid gap-7 md:grid-cols-3">{product.examples.map((example, index) => <article key={example.industry} className="border-t border-accent-blue/20 pt-5"><Link href={`/${locale}/industries/${example.industry}`} className="mb-3 inline-flex items-center gap-2 text-xs font-semibold text-accent-blue"><Icon name={["flask", "factory", "zap"][index]} className="h-4 w-4" />{industryNames[example.industry]}</Link><h3 className="mb-3 text-lg font-semibold">{example.title}</h3><p className="mb-3 text-sm leading-7 text-muted">{example.task}</p><p className="text-sm leading-7"><span className="font-semibold">{c.labels.result} · </span>{example.output}</p></article>)}</div>
        </section>

        <section className="mt-10 grid gap-7 rounded-2xl border border-accent-blue/15 bg-white p-6 md:grid-cols-[1fr_1.35fr] md:gap-10 md:p-8">
          <div><h2 className="mb-5 text-lg font-semibold">{c.labels.outputs}</h2><ul className="space-y-3">{product.outputs.map((output) => <li key={output} className="flex items-start gap-3 text-sm leading-7"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-accent-green" />{output}</li>)}</ul></div>
          <div className="border-t border-accent-blue/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"><h2 className="mb-3 text-lg font-semibold">{c.labels.scope}</h2><p className="text-sm leading-7 text-muted">{product.scope}</p><Link href={`/${locale}/security#capabilities`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-accent-purple">{c.labels.security}<Icon name="arrowRight" className="h-4 w-4" /></Link></div>
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-accent-blue/15 pt-6">
          <Link href={`/${locale}/products`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue"><Icon name="arrowRight" className="h-4 w-4 rotate-180" />{c.labels.back}</Link>
          <nav aria-label={c.labels.related} className="flex flex-wrap gap-x-6 gap-y-3">{product.related.map((related) => <Link key={related} href={`/${locale}/products/${related}`} className="text-sm font-medium text-muted transition-colors hover:text-accent-blue">{c.products[related].name}</Link>)}</nav>
        </footer>
      </div>
    </div>
  );
}
