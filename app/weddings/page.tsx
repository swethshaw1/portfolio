import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";
import WeddingsContent from "./WeddingsContent"; // We'll define this below in the same file

export const metadata: Metadata = {
  title: "Weddings | Portfolio",
  description: "Luxury Indian & Asian wedding photography by Dibakar Debnath. Based in Agartala, available worldwide. Specialising in heritage and destination ceremonies.",
};

export default function WeddingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="My Favourite Wedding Stories"
        title="Weddings"
        subtitle="Heritage, Emotion, and Timeless Elegance"
      />
      {/* We offload the animated interactive parts to a Client Component */}
      <WeddingsContent />
    </>
  );
}