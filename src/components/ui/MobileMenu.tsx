"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import { getNavigation } from "@/content/navigation";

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
          className="xl:hidden border-t border-line bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <nav className="flex flex-col p-6 gap-5">
            {getNavigation(locale).map((group) => (
              <div key={group.id}>
                <Link
                  href={`/${locale}${group.path}`}
                  onClick={onClose}
                  className="text-base font-semibold text-foreground hover:text-primary"
                >
                  {group.title}
                </Link>
                {group.children && (
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 pl-1">
                    {group.children
                      .filter((item) => item.path !== group.path)
                      .map((item) => (
                        <Link
                          key={item.path}
                          href={`/${locale}${item.path}`}
                          onClick={onClose}
                          className="text-sm text-muted hover:text-primary"
                        >
                          {item.title}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 flex items-center gap-4">
              <LanguageSwitcher />
              <Link
                href={`/${locale}/contact`}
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
