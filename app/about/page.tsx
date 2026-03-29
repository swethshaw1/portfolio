import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Dibakar Debnath | Luxury Wedding Photographer",
  description: "Meet Dibakar Debnath. Based in Agartala, Tripura, and traveling worldwide to capture unscripted emotion and luxury Indian wedding photography.",
};

export default function AboutPage() {
  return <AboutContent />;
}