"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import BrandLogo from "./BrandLogo";
import { getNavigation } from "@/content/navigation";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const en = locale === "en";
  const pathname = usePathname();
  const groups = getNavigation(locale);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) { setExpanded(null); setMobileOpen(false); }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (mobileOpen) { setMobileOpen(false); menuRef.current?.focus(); }
      else if (expanded) { setExpanded(null); triggerRefs.current[expanded]?.focus(); }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", closeOutside); document.removeEventListener("keydown", escape); };
  }, [expanded, mobileOpen]);

  const close = () => { setExpanded(null); setMobileOpen(false); };
  const current = (path: string) => pathname === `/${locale}${path}`;
  const active = (path: string) => current(path) || (path !== "" && pathname.startsWith(`/${locale}${path}/`));

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-accent-blue/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-5 px-6">
        <Link href={`/${locale}`} onClick={close} className="shrink-0"><BrandLogo priority /></Link>
        <nav aria-label={en ? "Main navigation" : "主导航"} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {groups.map((group) => (
              <li key={`${pathname}-${group.id}`} className="relative" onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setExpanded(null); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(null); }}>
                <div className={`flex items-center rounded-lg ${active(group.path) ? "bg-accent-blue/5 text-accent-blue" : "text-muted"}`}>
                  <Link href={`/${locale}${group.path}`} onMouseEnter={() => { if (!document.activeElement?.closest("[data-desktop-panel]")) setExpanded(group.children ? group.id : null); }} onClick={close} aria-current={current(group.path) ? "page" : undefined} className={`whitespace-nowrap py-3 pl-3 text-sm font-medium hover:text-accent-blue ${group.children ? "pr-1" : "pr-3"}`}>{group.title}</Link>
                  {group.children && <button ref={(element) => { triggerRefs.current[group.id] = element; }} type="button" aria-label={`${expanded === group.id ? (en ? "Close" : "收起") : (en ? "Open" : "展开")} ${group.title}${en ? " submenu" : "子菜单"}`} aria-expanded={expanded === group.id} aria-controls={`desktop-${group.id}`} onClick={() => setExpanded(expanded === group.id ? null : group.id)} onKeyDown={(event) => {
                    if (event.key === "ArrowDown") { event.preventDefault(); setExpanded(group.id); requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(`#desktop-${group.id} a`)?.focus()); }
                  }} className="rounded-md p-2 hover:text-accent-blue"><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={`h-3 w-3 transition-transform ${expanded === group.id ? "rotate-180" : ""}`}><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>}
                </div>
                {group.children && <div data-desktop-panel id={`desktop-${group.id}`} hidden={expanded !== group.id} className={`absolute top-full z-50 w-80 pt-2 ${group.id === "services" ? "right-0" : "left-0"}`}><ul className="rounded-2xl border border-accent-blue/15 bg-white p-2 shadow-[0_16px_50px_rgba(15,70,110,0.14)]">
                  {group.children.map((item) => <li key={item.path}><Link href={`/${locale}${item.path}`} onClick={close} aria-current={current(item.path) ? "page" : undefined} className={`block rounded-xl px-4 py-3 hover:bg-accent-blue/5 focus-visible:bg-accent-blue/5 ${current(item.path) ? "bg-accent-blue/5" : ""}`}><span className="block text-sm font-semibold text-foreground">{item.title}</span><span className="mt-1 block text-xs leading-5 text-muted">{item.description}</span></Link></li>)}
                </ul></div>}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden shrink-0 items-center gap-3 xl:flex"><LanguageSwitcher /><Link href={`/${locale}/contact`} onClick={close} className="rounded-full bg-accent-blue px-4 py-2.5 text-sm text-white hover:bg-accent-purple">{t("contactUs")}</Link></div>
        <button ref={menuRef} type="button" className="rounded-lg p-2 text-foreground xl:hidden" onClick={() => { setMobileOpen(!mobileOpen); setExpanded(null); }} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 6h16M4 12h16M4 18h16" />}</svg></button>
      </div>
      <MobileMenu key={pathname} open={mobileOpen} onClose={close} />
    </header>
  );
}
