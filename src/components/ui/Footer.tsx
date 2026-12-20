"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { getNavigation } from "@/content/navigation";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const groups = getNavigation(locale).filter((group) => group.id !== "home");
  const icp = t("icp");
  return <footer className="border-t border-accent-blue/10 bg-accent-blue/5"><div className="mx-auto max-w-7xl px-6 py-12">
    <div className="mb-10 flex flex-wrap items-center justify-between gap-5 border-b border-accent-blue/10 pb-8"><div><Link href={`/${locale}`} className="inline-block"><BrandLogo className="h-14 w-auto sm:h-16" /></Link><p className="mt-3 text-sm text-muted">{t("tagline")}</p></div><Link href={`/${locale}/contact`} className="text-sm font-semibold text-accent-blue">{locale === "en" ? "Contact & Request a Demo →" : "联系与预约演示 →"}</Link></div>
    <nav aria-label={locale === "en" ? "Footer navigation" : "页脚导航"} className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-3 xl:grid-cols-6">{groups.map((group) => <div key={group.id}><h2 className="mb-4 text-sm font-semibold"><Link href={`/${locale}${group.path}`}>{group.title}</Link></h2><ul className="space-y-3 text-xs leading-6 text-muted">{(group.children ?? [{ title: locale === "en" ? "Company & Mission" : "公司与使命", path: "/about" }, { title: t("contact"), path: "/contact" }]).map((item) => <li key={item.path}><Link href={`/${locale}${item.path}`} className="hover:text-accent-blue">{item.title}</Link></li>)}</ul></div>)}</nav>
    <div className="mt-12 border-t border-accent-blue/10 pt-7 text-center text-xs leading-7 text-muted"><p>{t("copyright")}</p>{icp && <p className="mt-2">{icp}</p>}</div>
  </div></footer>;
}
