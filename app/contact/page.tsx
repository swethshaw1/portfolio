import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Dibakar Debnath Photography to book your wedding date.",
};

export default function ContactPage() {
  return <ContactForm />;
}
