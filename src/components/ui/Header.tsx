"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import BrandLogo from "./BrandLogo";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import { getNavigation, type NavigationGroup } from "@/content/navigation";

function isActive(pathname: string, locale: string, group: NavigationGroup) {
  const base = `/${locale}`;
  if (group.path === "") return pathname === base;
  const paths = [group.path, ...(group.children?.map((c) => c.path) ?? [])];
  return paths.some((p) => pathname === base + p || pathname.startsWith(`${base}${p}/`));
}

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const groups = getNavigation(locale);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/90 border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href={`/${locale}`} aria-label={locale === "en" ? "yuzhi home" : "煜知智能首页"} className="shrink-0">
          <BrandLogo locale={locale} compact priority />
        </Link>

        {/* Desktop nav：有子栏目的分组悬停/聚焦时展开 */}
        <nav className="hidden xl:flex items-center gap-1">
          {groups.map((group) => {
            const active = isActive(pathname, locale, group);
            return (
              <div key={group.id} className="group relative">
                <Link
                  href={`/${locale}${group.path}`}
                  className={`flex items-center gap-1 px-3 py-2 text-sm rounded-full transition-colors ${
                    active ? "text-primary font-semibold" : "text-muted hover:text-primary"
                  }`}
                >
                  {group.title}
                  {group.children && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                </Link>
                {group.children && (
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-2">
                    <ul className="min-w-52 rounded-xl border border-line bg-white p-2 shadow-[0_12px_32px_rgba(12,31,65,0.10)]">
                      {group.children.map((item) => {
                        const href = `/${locale}${item.path}`;
                        return (
                          <li key={item.path}>
                            <Link
                              href={href}
                              className={`block whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors ${
                                pathname === href ? "bg-surface text-primary font-medium" : "text-foreground hover:bg-surface hover:text-primary"
                              }`}
                            >
                              {item.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <Link
            href={`/${locale}/contact`}
            className="px-4 py-2 text-sm text-white bg-primary hover:bg-primary-hover rounded-full transition-colors"
          >
            {t("contactUs")}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="xl:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </motion.header>
  );
}
