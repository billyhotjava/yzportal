import type { Metadata } from "next";
import ProductDetail from "@/components/products/ProductDetail";
import { getProductPagesContent } from "@/content/products-pages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const product = getProductPagesContent(locale).products.wiki;
  return { title: `${product.name} · ${product.title}`, description: product.description, openGraph: { title: `${product.name} · ${product.title}`, description: product.description } };
}

export default async function WikiPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ProductDetail locale={locale} slug="wiki" />;
}
