"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import { navItems } from "./nav";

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
          className="lg:hidden border-t border-line bg-white"
        >
          <nav className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={`/${locale}${item.path}`}
                onClick={onClose}
                className="text-lg text-muted hover:text-primary transition-colors"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="pt-4 flex items-center gap-4">
              <LanguageSwitcher />
              <Link
                href={`/${locale}#contact`}
                onClick={onClose}
                className="px-4 py-2 text-sm text-white bg-primary hover:bg-primary-hover rounded-full transition-colors"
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
