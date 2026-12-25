import type { Metadata } from "next";
import { FrontendDesignLanding } from "@/components/frontend-design/FrontendDesignLanding";
import { getMetroMapData } from "@/lib/frontend-design";

export const metadata: Metadata = {
  title: "Frontend design map",
  description: "The browser, from box model to system design, as a metro map with an article at every stop.",
};

export default async function FrontendDesignPage() {
  const mapData = await getMetroMapData();

  return <FrontendDesignLanding mapData={mapData} />;
}
