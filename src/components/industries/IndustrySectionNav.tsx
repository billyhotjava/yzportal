import Link from "next/link";
import { getIndustryLabels, getIndustryPlan, industrySectors, type IndustrySector } from "@/content/industry-plans";

export default function IndustrySectionNav({ locale, current }: { locale: string; current?: IndustrySector | "cases" }) {
  const c = getIndustryLabels(locale);
  const items = [
    { key: "overview", href: `/${locale}/industries`, label: c.overview },
    ...industrySectors.map((sector) => ({ key: sector, href: `/${locale}/industries/${sector}`, label: getIndustryPlan(locale, sector).industry })),
    { key: "cases", href: `/${locale}/cases`, label: locale === "en" ? "Implementation Cases" : "实施案例" },
  ];

  return (
    <nav aria-label={c.navigation} className="mb-10 border-b border-accent-blue/15">
      <ul className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-9">
        {items.map((item) => (
          <li key={item.key}>
            <Link href={item.href} aria-current={(current ?? "overview") === item.key ? "page" : undefined} className={`inline-block border-b-2 py-4 text-sm font-semibold leading-6 transition-colors ${(current ?? "overview") === item.key ? "border-accent-blue text-accent-blue" : "border-transparent text-muted hover:border-accent-blue/30 hover:text-accent-blue"}`}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
