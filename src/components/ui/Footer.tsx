"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  const icp = t("icp");

  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-bold gradient-text mb-4">YZCloud</h3>
            <p className="text-sm text-muted">{t("tagline")}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("products")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">{t("products")}</Link></li>
              <li><Link href={`/${locale}/industries`} className="hover:text-foreground transition-colors">{t("industries")}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("services")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/services`} className="hover:text-foreground transition-colors">{t("services")}</Link></li>
              <li><Link href={`/${locale}/cases`} className="hover:text-foreground transition-colors">{t("cases")}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("company")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/about`} className="hover:text-foreground transition-colors">{t("about")}</Link></li>
              <li><Link href={`/${locale}#contact`} className="hover:text-foreground transition-colors">{t("contact")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-muted">
          <p>{t("copyright")}</p>
          {icp && <p className="mt-2">{icp}</p>}
        </div>
      </div>
    </footer>
  );
}
