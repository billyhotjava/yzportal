import ServicePages from "@/components/services/ServicePages";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ServicePages locale={locale} />;
}
