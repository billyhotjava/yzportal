import architectureEvidence from "../../public/engineering/evidence/architecture-validation.json";
import ciEvidence from "../../public/engineering/evidence/ci-controls.json";
import releaseEvidence from "../../public/engineering/evidence/traceable-release.json";

export type EngineeringCase = {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  scope: string;
  result: string;
  limits: string;
  metrics: { value: string; label: string }[];
  steps: { title: string; detail: string }[];
  artifacts: { label: string; detail: string }[];
  evidenceUrl: string;
};

const evidenceRecords = [architectureEvidence, ciEvidence, releaseEvidence];

// Keep the public case copy and downloadable evidence summaries in one source.
export function getEngineeringCases(locale: string): EngineeringCase[] {
  const language = locale === "en" ? "en" : "zh";

  return evidenceRecords.map((record) => ({
    id: record.id,
    date: record.date,
    ...record.caseStudy[language],
    evidenceUrl: `/engineering/evidence/${record.id}.json`,
  }));
}
