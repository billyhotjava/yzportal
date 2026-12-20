import { routing } from "@/i18n/routing";
import HeroSection from "@/components/sections/HeroSection";
import ProductsSection from "@/components/sections/ProductsSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import HomeEngineeringSection from "@/components/sections/HomeEngineeringSection";
import SecuritySection from "@/components/sections/SecuritySection";
import HomeContactSection from "@/components/sections/HomeContactSection";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <HomeEngineeringSection />
      <SecuritySection />
      <IndustriesSection />
      <HomeContactSection />
    </>
  );
}
