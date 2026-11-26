import type { Metadata } from "next";
import { ResearchSection } from "../components/ResearchSection";

export const metadata: Metadata = {
  title: "Research · Lucille Wang",
  description: "Research projects by Lucille Wang.",
};

export default function Research() {
  return (
    <main className="flex flex-1 flex-col pb-24 pt-6">
      <ResearchSection />
    </main>
  );
}
