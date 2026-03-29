import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import ProposalsContent from "./ProposalsContent";

export const metadata: Metadata = {
  title: "Engagements & Proposals | Portfolio",
  description: "Luxury engagement and proposal photography by Dibakar Debnath. Capturing love stories in Agartala, London, and worldwide.",
};

export default function ProposalsPage() {
  return (
    <>
      {/* ── SEO & HEADER PAGE ── */}
      <PageHeader
        eyebrow="The Beginning of Forever"
        title="Engagements"
        subtitle="Unscripted moments, beautifully preserved"
      />
      
      {/* ── ANIMATED CLIENT CONTENT ── */}
      <ProposalsContent />
    </>
  );
}