"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const policies = [
  {
    id: "01",
    title: "Information We Collect",
    content: "We collect information you provide directly — such as your name, email address, phone number, and wedding details — when you submit an enquiry form or contact us directly.",
  },
  {
    id: "02",
    title: "How We Use Your Information",
    content: "Your information is used solely to respond to your enquiry, manage your booking, and communicate about your wedding day. We do not sell or share your personal data with third parties.",
  },
  {
    id: "03",
    title: "Cookies & Analytics",
    content: "We use essential cookies to ensure the website functions correctly, and optional analytics cookies to understand how visitors use our site. You can manage your cookie preferences at any time.",
  },
  {
    id: "04",
    title: "Photography & Image Rights",
    content: "Wedding photographs may be used for portfolio, social media, and marketing purposes unless you opt out in writing. We always handle your images with discretion, respect, and care.",
  },
  {
    id: "05",
    title: "Contact & Queries",
    content: "For any privacy-related queries, to request data deletion, or to update your preferences, please contact us directly at our email below.",
  },
];

export default function PrivacyContent() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="bg-[#fffdfa] overflow-hidden">
      <section className="py-24 px-6 md:px-10">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="max-w-screen-md mx-auto"
        >
          {/* Last Updated Tag */}
          <motion.div variants={fadeUp} className="mb-16 border-b border-black/10 pb-6">
            <p className="font-body text-[0.65rem] tracking-[3px] uppercase text-[#c9a84c]">
              Last Updated: October 2024
            </p>
          </motion.div>

          {/* Mapped Policy Sections */}
          <div className="space-y-16">
            {policies.map((policy) => (
              <motion.div key={policy.id} variants={fadeUp} className="group flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                {/* Large Editorial Number */}
                <div className="md:w-1/6 shrink-0">
                  <span className="font-heading text-4xl md:text-5xl text-[#c9a84c]/30 group-hover:text-[#c9a84c] transition-colors duration-500">
                    {policy.id}.
                  </span>
                </div>
                
                {/* Text Content */}
                <div className="md:w-5/6">
                  <h2 className="font-heading text-2xl md:text-3xl text-[#1a1a1a] mb-4">
                    {policy.title}
                  </h2>
                  <p className="font-body text-[#1a1a1a]/70 leading-relaxed text-sm md:text-base">
                    {policy.content}
                  </p>
                  {policy.id === "05" && (
                    <a 
                      href="mailto:dibakar@dibakarphotography.com" 
                      className="inline-block mt-6 text-[0.7rem] tracking-[3px] uppercase font-body text-[#c9a84c] border-b border-[#c9a84c]/30 hover:border-[#c9a84c] pb-1 transition-colors"
                    >
                      dibakar@dibakarphotography.com
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Back to Home CTA */}
          <motion.div variants={fadeUp} className="mt-32 pt-10 border-t border-black/10 text-center">
            <Link href="/" className="group inline-flex items-center gap-3 text-[0.65rem] tracking-[3px] uppercase font-body text-[#1a1a1a] hover:text-[#c9a84c] transition-colors">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              Return to Homepage
            </Link>
          </motion.div>
          
        </motion.div>
      </section>
    </div>
  );
}