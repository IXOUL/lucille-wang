import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResearchSection } from "../components/ResearchSection";

export const metadata: Metadata = {
  title: "Research · Lucille Wang",
  description: "Research projects by Lucille Wang.",
};

export default function Research() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col pb-24 pt-6">
      <ResearchSection />
    </main>
  );
}
