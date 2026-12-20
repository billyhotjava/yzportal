"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  return (
    <button
      onClick={() => switchLocale(locale === "zh" ? "en" : "zh")}
      className="px-3 py-1 text-sm border border-accent-blue/25 rounded-full text-muted hover:text-foreground hover:border-accent-blue transition-colors"
    >
      {locale === "zh" ? "EN" : "中文"}
    </button>
  );
}
