import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/retro/BreadcrumbBar";
import CraftPlayground from "@/components/playground/CraftPlayground";

export const metadata: Metadata = {
  title: "Playground",
  description: "A React and TypeScript editor that runs in the browser.",
};

export default function PlaygroundPage() {
  return (
    <div className="flex h-[100dvh] min-h-screen flex-col overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <BreadcrumbBar items={[{ label: "playground" }]} />
      <main className="min-h-0 flex-1">
        <CraftPlayground
          storageKey="global-playground"
          initialPreset="react-ts"
          fillHeight
          fullPageChrome
          className="h-full"
        />
      </main>
    </div>
  );
}
