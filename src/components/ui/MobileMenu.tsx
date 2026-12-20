"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { getNavigation } from "@/content/navigation";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const locale = useLocale();
  const en = locale === "en";
  const t = useTranslations("nav");
  const pathname = usePathname();
  const groups = getNavigation(locale);
  const initial = groups.find((group) => group.path && pathname.startsWith(`/${locale}${group.path}`))?.id ?? null;
  const [expanded, setExpanded] = useState<string | null>(initial);
  if (!open) return null;
  return (
    <div id="mobile-navigation" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-accent-blue/10 bg-white xl:hidden">
      <nav aria-label={en ? "Mobile navigation" : "手机导航"} className="mx-auto max-w-7xl px-6 py-4">
        <ul className="divide-y divide-accent-blue/10">
          {groups.map((group) => <li key={group.id}>
            <div className="flex items-center justify-between gap-3"><Link href={`/${locale}${group.path}`} onClick={onClose} aria-current={pathname === `/${locale}${group.path}` ? "page" : undefined} className="flex-1 py-4 font-semibold text-foreground">{group.title}</Link>{group.children && <button type="button" aria-label={`${expanded === group.id ? (en ? "Close" : "收起") : (en ? "Open" : "展开")} ${group.title}${en ? " submenu" : "子菜单"}`} aria-expanded={expanded === group.id} aria-controls={`mobile-${group.id}`} onClick={() => setExpanded(expanded === group.id ? null : group.id)} className="rounded-lg border border-accent-blue/15 p-2.5 text-accent-blue"><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={`h-4 w-4 ${expanded === group.id ? "rotate-180" : ""}`}><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>}</div>
            {group.children && <ul id={`mobile-${group.id}`} hidden={expanded !== group.id} className="mb-3 rounded-xl bg-accent-blue/5 p-2">{group.children.map((item) => <li key={item.path}><Link href={`/${locale}${item.path}`} onClick={onClose} aria-current={pathname === `/${locale}${item.path}` ? "page" : undefined} className="block rounded-lg px-3 py-3 text-sm text-muted hover:bg-white hover:text-accent-blue aria-[current=page]:font-semibold aria-[current=page]:text-accent-blue">{item.title}</Link></li>)}</ul>}
          </li>)}
        </ul>
        <div className="flex items-center gap-4 border-t border-accent-blue/10 py-5"><LanguageSwitcher /><Link href={`/${locale}/contact`} onClick={onClose} className="rounded-full bg-accent-blue px-5 py-3 text-sm text-white">{t("contactUs")}</Link></div>
      </nav>
    </div>
  );
}
