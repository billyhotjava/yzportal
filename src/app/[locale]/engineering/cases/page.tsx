import EngineeringCases from "@/components/engineering/EngineeringCases";

export default async function EngineeringCasesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <EngineeringCases locale={locale} />;
}
