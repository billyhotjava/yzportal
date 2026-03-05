import { routing } from "@/i18n/routing";
import HeroSection from "@/components/sections/HeroSection";
import ProductsSection from "@/components/sections/ProductsSection";
import TechnologySection from "@/components/sections/TechnologySection";
import CasesSection from "@/components/sections/CasesSection";
import CTASection from "@/components/sections/CTASection";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <TechnologySection />
      <CasesSection />
      <CTASection />
    </>
  );
}
