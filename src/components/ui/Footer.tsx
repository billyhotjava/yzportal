"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">YZCloud</h3>
            <p className="text-sm text-muted">
              Enterprise AI Agent Platform
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("products")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">AI Automation</Link></li>
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">AI Agent</Link></li>
              <li><Link href={`/${locale}/products`} className="hover:text-foreground transition-colors">Enterprise Copilot</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("technology")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/technology`} className="hover:text-foreground transition-colors">Multi-Agent</Link></li>
              <li><Link href={`/${locale}/technology`} className="hover:text-foreground transition-colors">RAG</Link></li>
              <li><Link href={`/${locale}/technology`} className="hover:text-foreground transition-colors">LLM</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("company")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href={`/${locale}/about`} className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link href={`/${locale}/cases`} className="hover:text-foreground transition-colors">Cases</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-muted">
          {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
