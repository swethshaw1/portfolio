import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Journal & Client Galleries",
  description: "Explore real wedding stories, photography tips, and private client galleries from Dibakar Debnath Photography.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Journal"
        title="Stories & Galleries"
        subtitle="Real weddings, unscripted moments, and expert advice"
      />
      <BlogContent />
    </>
  );
}