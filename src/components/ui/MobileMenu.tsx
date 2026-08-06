"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";

const navItems = ["home", "products", "services", "industries", "cases", "about"] as const;
const navPaths: Record<string, string> = {
  home: "",
  products: "/products",
  services: "/services",
  industries: "/industries",
  cases: "/cases",
  about: "/about",
};

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden border-t border-white/5 bg-background/95 backdrop-blur-md"
        >
          <nav className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`/${locale}${navPaths[item]}`}
                onClick={onClose}
                className="text-lg text-muted hover:text-foreground transition-colors"
              >
                {t(item)}
              </Link>
            ))}
            <div className="pt-4 flex items-center gap-4">
              <LanguageSwitcher />
              <Link
                href={`/${locale}#contact`}
                onClick={onClose}
                className="px-4 py-2 text-sm bg-accent-blue hover:bg-accent-purple rounded-full transition-colors"
              >
                {t("contactUs")}
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
