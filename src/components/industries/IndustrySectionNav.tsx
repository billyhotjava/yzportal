import Link from "next/link";
import { getIndustryLabels, getIndustryPlan, industrySectors, type IndustrySector } from "@/content/industry-plans";

export default function IndustrySectionNav({ locale, current }: { locale: string; current?: IndustrySector }) {
  const c = getIndustryLabels(locale);
  const items = [
    { key: "overview", path: "", label: c.overview },
    ...industrySectors.map((sector) => ({ key: sector, path: `/${sector}`, label: getIndustryPlan(locale, sector).industry })),
  ];

  return (
    <nav aria-label={c.navigation} className="mb-10 border-b border-accent-blue/15">
      <ul className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-9">
        {items.map((item) => (
          <li key={item.key}>
            <Link href={`/${locale}/industries${item.path}`} aria-current={(current ?? "overview") === item.key ? "page" : undefined} className={`inline-block border-b-2 py-4 text-sm font-semibold leading-6 transition-colors ${(current ?? "overview") === item.key ? "border-accent-blue text-accent-blue" : "border-transparent text-muted hover:border-accent-blue/30 hover:text-accent-blue"}`}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
