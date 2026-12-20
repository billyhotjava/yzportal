import Link from "next/link";
import { getProductPagesContent, productSlugs, type ProductSlug } from "@/content/products-pages";

export default function ProductNavigation({ locale, current }: { locale: string; current?: ProductSlug }) {
  const c = getProductPagesContent(locale);

  return (
    <nav aria-label={c.labels.navigation} className="mb-10 flex flex-wrap gap-2 border-b border-accent-blue/15 pb-5">
      <Link href={`/${locale}/products`} aria-current={current === undefined ? "page" : undefined} className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${current === undefined ? "bg-accent-blue text-white" : "bg-white text-muted hover:text-accent-blue"}`}>
        {c.labels.overview}
      </Link>
      {productSlugs.map((slug) => (
        <Link key={slug} href={`/${locale}/products/${slug}`} aria-current={current === slug ? "page" : undefined} className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${current === slug ? "bg-accent-blue text-white" : "bg-white text-muted hover:text-accent-blue"}`}>
          {c.products[slug].title}
        </Link>
      ))}
    </nav>
  );
}
