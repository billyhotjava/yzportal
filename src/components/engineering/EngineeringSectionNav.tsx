import Link from "next/link";

type EngineeringSection = "overview" | "process" | "cases";

export default function EngineeringSectionNav({ locale, current }: { locale: string; current: EngineeringSection }) {
  const english = locale === "en";
  const items: { key: EngineeringSection; path: string; label: string }[] = [
    { key: "overview", path: "", label: english ? "Approach overview" : "研发方法概览" },
    { key: "process", path: "/process", label: english ? "Development process" : "完整研发流程" },
    { key: "cases", path: "/cases", label: english ? "Engineering practice" : "工程实践" },
  ];

  return (
    <nav aria-label={english ? "Engineering section navigation" : "研发栏目导航"} className="mb-10 border-b border-accent-blue/15">
      <ul className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-9">
        {items.map((item) => (
          <li key={item.key}>
            <Link
              href={`/${locale}/engineering${item.path}`}
              aria-current={current === item.key ? "page" : undefined}
              className={`inline-block border-b-2 py-4 text-sm font-semibold leading-6 transition-colors ${current === item.key ? "border-accent-blue text-accent-blue" : "border-transparent text-muted hover:border-accent-blue/30 hover:text-accent-blue"}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
