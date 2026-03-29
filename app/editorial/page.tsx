import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import EditorialContent from "./EditorialContent";

export const metadata: Metadata = {
  title: "Editorial Photography | As seen in Vogue & Tatler",
  description: "High-end editorial wedding photography by Dibakar Debnath. Capturing fashion-forward moments in Agartala, London, and worldwide.",
};

export default function EditorialPage() {
  return (
    <>
      <PageHeader
        eyebrow="Featured in Vogue & Tatler"
        title="Editorial"
        subtitle="Elegance in every detail — the fashion-forward wedding"
      />
      <EditorialContent />
    </>
  );
}