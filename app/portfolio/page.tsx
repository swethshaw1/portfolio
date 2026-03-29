import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = {
  title: "Featured Weddings | Portfolio",
  description: "Explore the award-winning luxury Indian wedding photography portfolio of Dibakar Debnath. Featuring royal weddings in Tripura, destination weddings in Italy, and elegant ceremonies in London.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Archives"
        title="Featured Stories"
        subtitle="Heritage, Emotion, and Unscripted Beauty"
      />
      <PortfolioContent />
    </>
  );
}