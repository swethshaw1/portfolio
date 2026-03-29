"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Check, Plus, Minus, ArrowRight } from "lucide-react";

const processSteps = [
  { step: "01", label: "Enquiry", desc: "Share your vision and confirm our availability for your date." },
  { step: "02", label: "Discovery", desc: "A creative consultation to align on style, timeline, and expectations." },
  { step: "03", label: "The Booking", desc: "A signed contract and retainer secure your date exclusively." },
  { step: "04", label: "The Wedding", desc: "We capture the magic of your day, preserving every unscripted moment." },
];

const packages = [
  {
    name: "The Essential",
    hours: "8 Hours",
    highlights: [
      "8 hours of continuous coverage",
      "1 Principal Photographer",
      "Private online gallery",
      "300+ high-resolution images",
      "Personal print release",
    ],
    featured: false,
  },
  {
    name: "The Signature",
    hours: "12 Hours",
    highlights: [
      "12 hours of continuous coverage",
      "2 Professional Photographers",
      "Complimentary Engagement Shoot",
      "500+ high-resolution images",
      "10 Fine art heirloom prints",
      "Private online gallery",
    ],
    featured: true,
  },
  {
    name: "The Legacy",
    hours: "Multi-Day",
    highlights: [
      "Full multi-day event coverage",
      "2 Professional Photographers",
      "Complimentary Engagement Shoot",
      "Unlimited high-resolution images",
      "Premium 12x12 Leather Album",
      "Priority 4-week delivery",
      "Private online gallery",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "How long does it take to receive our photos?",
    a: "Quality takes time. All images are meticulously edited and delivered within 8 to 12 weeks of your wedding date via a stunning, private online gallery.",
  },
  {
    q: "Do you travel for destination weddings?",
    a: "Absolutely. We provide our services worldwide. Whether your celebration is at a palace in Tripura, a villa in Italy, or a manor in London, we are ready to travel.",
  },
  {
    q: "How do we secure our date?",
    a: "A signed digital contract and a 25% non-refundable retainer fee secure your date exclusively. Dates are booked strictly on a first-come, first-served basis.",
  },
  {
    q: "Do you offer engagement shoots?",
    a: "Yes, and we highly recommend them! A pre-wedding shoot allows us to build a connection and helps you feel entirely comfortable in front of the lens before the big day.",
  },
  {
    q: "What happens if it rains on our wedding day?",
    a: "We embrace it! Overcast skies provide beautiful, soft lighting, and rain can make for incredibly dramatic, cinematic photographs. We always come prepared with creative solutions.",
  },
];

export default function PricingContent() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0); // First FAQ open by default

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="bg-[#fffdfa] overflow-hidden">
      
      {/* ── THE PROCESS (Animated Timeline) ── */}
      <section className="py-24 px-6 max-w-screen-xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="text-center mb-20"
        >
          <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-4">The Experience</p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#1a1a1a]">How We Work</h2>
          <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-8" />
        </motion.div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <motion.div 
            initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }}
            className="hidden md:block absolute top-12 left-0 h-px bg-[#c9a84c]/30 z-0"
          />
          
          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10"
          >
            {processSteps.map((s, index) => (
              <motion.div key={s.step} variants={fadeUp} className="flex flex-col items-center text-center bg-[#fffdfa] pt-4">
                <span className="font-heading text-5xl lg:text-6xl text-[#1a1a1a] mb-6">{s.step}.</span>
                <h3 className="font-heading text-2xl tracking-wide mb-3">{s.label}</h3>
                <p className="font-body text-sm text-[#1a1a1a]/60 leading-relaxed max-w-[200px]">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── THE COLLECTIONS (Pricing Cards) ── */}
      <section className="py-32 px-4 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-screen-xl mx-auto">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-20"
          >
            <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-4">Curated Options</p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-6">Photography Collections</h2>
            <p className="font-body text-sm text-[#1a1a1a]/60 max-w-xl mx-auto leading-relaxed">
              Every celebration is unique. These collections serve as a starting point and can be fully customized to fit the exact scale and vision of your event.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.name}
                variants={fadeUp}
                className={`relative p-10 lg:p-14 transition-all duration-500 flex flex-col h-full ${
                  pkg.featured
                    ? "bg-[#1a1a1a] text-white shadow-2xl md:-translate-y-4 md:scale-105 z-10"
                    : "bg-white text-[#1a1a1a] border border-black/5 hover:border-[#c9a84c]/30 hover:shadow-xl"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#c9a84c] text-white text-[0.55rem] tracking-[4px] uppercase py-2 px-6">
                    Most Popular
                  </div>
                )}
                
                <h3 className={`font-heading text-3xl lg:text-4xl mb-2 ${pkg.featured ? "text-white" : "text-[#1a1a1a]"}`}>
                  {pkg.name}
                </h3>
                <p className="font-body text-[0.65rem] tracking-[4px] uppercase text-[#c9a84c] mb-10 pb-10 border-b border-[#c9a84c]/20">
                  {pkg.hours}
                </p>
                
                <ul className="space-y-5 mb-12 flex-grow">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-4">
                      <Check size={16} className="text-[#c9a84c] shrink-0 mt-[2px]" />
                      <span className={`font-body text-sm leading-relaxed ${pkg.featured ? "text-white/80" : "text-[#1a1a1a]/70"}`}>
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  href="/contact"
                  className={`group relative w-full overflow-hidden border py-4 uppercase tracking-[3px] text-[0.65rem] text-center transition-all duration-500 block ${
                    pkg.featured 
                      ? "border-[#c9a84c] text-[#c9a84c] hover:text-white" 
                      : "border-[#1a1a1a] text-[#1a1a1a] hover:text-white"
                  }`}
                >
                  <span className={`absolute top-0 left-[-100%] w-full h-full transition-all duration-500 group-hover:left-0 -z-10 ${pkg.featured ? "bg-[#c9a84c]" : "bg-[#1a1a1a]"}`} />
                  <span className="relative z-10">Enquire Now</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ (Interactive Accordion) ── */}
      <section className="py-32 px-6 max-w-screen-md mx-auto">
        <motion.div 
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl mb-6">Frequently Asked</h2>
          <div className="w-12 h-px bg-[#c9a84c] mx-auto" />
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <motion.div 
                key={index} 
                initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className="border-b border-black/10"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                >
                  <span className={`font-heading text-xl md:text-2xl transition-colors duration-300 ${isOpen ? "text-[#c9a84c]" : "text-[#1a1a1a] group-hover:text-[#c9a84c]"}`}>
                    {faq.q}
                  </span>
                  <motion.div 
                    animate={{ rotate: isOpen ? 180 : 0 }} 
                    transition={{ duration: 0.3 }}
                    className="text-[#c9a84c] shrink-0 ml-4"
                  >
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-[#1a1a1a]/70 leading-relaxed text-sm md:text-base pb-8 pr-8">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
        
        <motion.div 
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="text-center mt-20"
        >
          <Link href="/contact" className="group inline-flex items-center gap-3 text-[0.7rem] tracking-[3px] uppercase font-body text-[#1a1a1a] border-b border-[#c9a84c]/30 pb-1 hover:border-[#c9a84c] transition-colors">
            Ask a different question <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}