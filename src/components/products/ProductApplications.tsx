import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getProductPagesContent } from "@/content/products-pages";

export default function ProductApplications({ locale }: { locale: string }) {
  const c = getProductPagesContent(locale);

  return (
    <section id="product-scenarios" className="mt-12 flex scroll-mt-24 flex-col justify-between gap-6 rounded-2xl border border-accent-blue/15 bg-white p-6 md:p-8 lg:flex-row lg:items-center">
      <div className="max-w-3xl"><h2 className="mb-3 text-xl font-semibold">{c.overview.applicationsTitle}</h2><p className="text-sm leading-7 text-muted">{c.overview.applicationsDescription}</p></div>
      <Link href={`/${locale}/industries`} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-accent-blue/25 px-5 py-3 text-sm font-semibold text-accent-blue transition-colors hover:bg-background lg:self-center">{c.labels.industries}<Icon name="arrowRight" className="h-4 w-4" /></Link>
    </section>
  );
}