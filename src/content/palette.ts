import type { ProductSlug } from "./products-pages";
import type { IndustrySector } from "./industry-plans";

/** 产品、行业在全站使用的图标底色（PPT 色板） */
export const productColor: Record<ProductSlug, string> = {
  stack: "bg-primary",
  studio: "bg-accent-purple",
  analytics: "bg-accent-green",
  wiki: "bg-accent-cyan",
};

export const industryColor: Record<IndustrySector, string> = {
  energy: "bg-accent-orange",
  research: "bg-accent-purple",
  manufacturing: "bg-primary",
};
