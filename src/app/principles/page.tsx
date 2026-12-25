import type { Metadata } from "next";
import { PrinciplesLanding } from "@/components/principles/PrinciplesLanding";
import { getKnowledgeGraphData } from "@/lib/principles";
import { CATEGORIES, LEARNING_PATHS } from "@/lib/principle-data";

export const metadata: Metadata = {
  title: "Principles",
  description: "A map of the principles behind composable components, state and motion, and how they connect.",
};

export default async function PrinciplesLandingPage() {
  const graphData = await getKnowledgeGraphData();

  return (
    <PrinciplesLanding
      graphData={graphData}
      learningPaths={LEARNING_PATHS}
      categories={CATEGORIES}
    />
  );
}
