import { ComponentType } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Project } from "@/types/project";
import { Accent } from "@/types/accent";
import GenericProjectDetail from "@/components/projects/GenericProjectDetail";
import TlonaCaseStudy from "@/components/projects/case-studies/TlonaCaseStudy";
import AliceAdminCaseStudy from "@/components/projects/case-studies/AliceAdminCaseStudy";
import StockfolioCaseStudy from "@/components/projects/case-studies/StockfolioCaseStudy";
import RegrooveCaseStudy from "@/components/projects/case-studies/RegrooveCaseStudy";
import MinihubCaseStudy from "@/components/projects/case-studies/MinihubCaseStudy";
import AutoFillCaseStudy from "@/components/projects/case-studies/AutoFillCaseStudy";
import WobbleDoodleCaseStudy from "@/components/projects/case-studies/WobbleDoodleCaseStudy";
import PortfolioCaseStudy from "@/components/projects/case-studies/PortfolioCaseStudy";
import TwentyTwoPercentCaseStudy from "@/components/projects/case-studies/22PercentCaseStudy";
import MangoPeaceCaseStudy from "@/components/projects/case-studies/MangoPeaceCaseStudy";

// Every project now has an approved, bespoke case-study design (see
// docs/references/projects/) — a lookup, not one giant conditional.
// GenericProjectDetail stays as the fallback layout for any future project
// added without one yet.
const CASE_STUDIES: Record<string, ComponentType<{ project: Project }>> = {
  tlona: TlonaCaseStudy,
  "alice-admin": AliceAdminCaseStudy,
  stockfolio: StockfolioCaseStudy,
  regroove: RegrooveCaseStudy,
  minihub: MinihubCaseStudy,
  "googleform-autofill": AutoFillCaseStudy,
  "wobble-doodle": WobbleDoodleCaseStudy,
  portfolio: PortfolioCaseStudy,
  "22percent": TwentyTwoPercentCaseStudy,
  "mango-peace": MangoPeaceCaseStudy,
};

// Fallback accent for any future project outside the curated case studies.
const GENERIC_ACCENT: Record<string, Accent> = {
  "wobble-doodle": "peach",
  portfolio: "lavender",
  "22percent": "lime",
  "mango-peace": "butter",
};

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return { title: project ? `${project.title} | Portfolio` : "Not Found" };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const CaseStudy = CASE_STUDIES[id];
  if (CaseStudy) return <CaseStudy project={project} />;

  return (
    <GenericProjectDetail
      project={project}
      accent={GENERIC_ACCENT[id] ?? "lavender"}
    />
  );
}
