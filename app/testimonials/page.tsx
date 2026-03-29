import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import TestimonialsContent from "./TestimonialsContent";

export const metadata: Metadata = {
  title: "Client Testimonials | Portfolio",
  description: "Read what couples worldwide say about Dibakar Debnath Photography. Luxury Indian wedding photographer based in Agartala, Tripura.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="This Is Your Story"
        title="Client Testimonials"
        subtitle="Photographs are tangible memories of the life we've lived"
      />
      {/* Offload the interactive and animated grid to the Client Component */}
      <TestimonialsContent />
    </>
  );
}