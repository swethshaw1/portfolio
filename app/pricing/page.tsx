import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import PricingContent from "./PricingContent";

export const metadata: Metadata = {
  title: "Investment & Packages | Portfolio",
  description: "Bespoke wedding photography packages and investment details by Dibakar Debnath. Tailored collections for local and destination weddings.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Investment"
        title="Packages & Process"
        subtitle="Tailored collections for your legacy"
      />
      <PricingContent />
    </>
  );
}