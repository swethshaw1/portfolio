import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Legal",
  description: "Privacy policy and data handling practices for Dibakar Debnath Photography.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader 
        eyebrow="Legal Information" 
        title="Privacy Policy" 
        subtitle="How we protect and handle your data"
      />
      <PrivacyContent />
    </>
  );
}