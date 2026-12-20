"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import ColorBar from "./ColorBar";
import { getNavigation } from "@/content/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const icp = t("icp");

  return (
    <footer className="bg-navy text-white/70">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <BrandLogo locale={locale} white className="h-10 w-auto mb-3 -ml-1" />
            <p className="text-sm mb-4">{t("tagline")}</p>
            <ColorBar />
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {getNavigation(locale)
              .filter((group) => group.path !== "")
              .map((group) => (
                <Link key={group.id} href={`/${locale}${group.path}`} className="hover:text-white transition-colors">
                  {group.title}
                </Link>
              ))}
            <Link href={`/${locale}/contact`} className="hover:text-white transition-colors">
              {tNav("contactUs")}
            </Link>
          </nav>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col sm:flex-row gap-2 sm:justify-between">
          <p>{t("copyright")}</p>
          {icp && <p>{icp}</p>}
        </div>
      </div>
    </footer>
  );
}
