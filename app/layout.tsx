import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import SmoothScroll from "@/components/SmoothScroll";
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://dibakarphotography.com"), // Replace with your actual domain
  title: {
    default: "Dibakar Debnath Photography | Luxury Wedding Photographer",
    template: "%s | Dibakar Debnath",
  },
  description:
    "Luxury Indian and Asian wedding photographer based in Agartala, Tripura. Available worldwide. Specialising in editorial storytelling, Hindu, Sikh, and Destination weddings.",
  keywords: [
    "Agartala wedding photographer",
    "Tripura wedding photography",
    "Indian wedding photographer",
    "Luxury wedding photography",
    "Destination wedding photographer",
    "Editorial wedding photographer",
  ],
  openGraph: {
    title: "Dibakar Debnath Photography",
    description: "Luxury wedding and editorial photographer based in Agartala, Tripura.",
    url: "https://dibakarphotography.com",
    siteName: "Dibakar Debnath Photography",
    images: [
      {
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80", 
        width: 1200,
        height: 630,
        alt: "Dibakar Debnath Photography Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} antialiased`}>
      <body className="grain bg-[#fffdfa] text-[#1a1a1a] selection:bg-[#c9a84c] selection:text-white flex flex-col min-h-screen">
        <SmoothScroll>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <CookieBanner />
        </SmoothScroll>
      </body>
    </html>
  );
}