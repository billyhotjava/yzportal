import Link from "next/link";
import { getNavigation } from "@/content/navigation";

export default function SectionNavigation({ locale, section, current }: { locale: string; section: string; current: string }) {
  const group = getNavigation(locale).find((item) => item.id === section);
  if (!group?.children) return null;
  return <nav aria-label={`${group.title}${locale === "en" ? " pages" : "栏目导航"}`} className="mb-10 border-b border-accent-blue/15 pb-5"><ul className="flex flex-wrap gap-2">{group.children.map((item) => <li key={item.path}><Link href={`/${locale}${item.path}`} aria-current={current === item.path ? "page" : undefined} className={`inline-flex rounded-full border px-4 py-2 text-sm leading-6 ${current === item.path ? "border-accent-blue bg-accent-blue text-white" : "border-accent-blue/15 bg-white text-muted hover:text-accent-blue"}`}>{item.title}</Link></li>)}</ul></nav>;
}
