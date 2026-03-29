"use client";

import Link from "next/link";
import { Instagram, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <footer className="relative bg-[#1a1a1a] text-white overflow-hidden pt-24 pb-8 border-t border-white/5">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/40 pointer-events-none" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-8 mb-24">
          
          {/* ── BRANDING (Left Col) ── */}
          <motion.div variants={itemVariants} className="md:col-span-5 lg:col-span-4">
            <h3 className="font-heading text-3xl tracking-[4px] uppercase mb-6">
              Dibakar <span className="italic font-light">Debnath</span>
            </h3>
            <div className="w-12 h-px bg-[#c9a84c] mb-8" />
            <p className="text-white/60 text-sm leading-relaxed font-body max-w-sm mb-6">
              A luxury wedding and lifestyle photographer based in Agartala, Tripura. Specialising in timeless storytelling, authentic emotions, and cultural ceremonies.
            </p>
            <p className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full text-[#c9a84c] text-[0.65rem] tracking-[3px] uppercase font-body">
              Available Worldwide
            </p>
          </motion.div>

          {/* ── EXPLORE LINKS (Middle Col) ── */}
          <motion.div variants={itemVariants} className="md:col-span-3 lg:col-span-2 lg:col-start-7">
            <h4 className="text-[0.65rem] tracking-[4px] uppercase text-[#c9a84c] font-body mb-8">
              Explore
            </h4>
            <ul className="space-y-4">
              {[
                ["Portfolio", "/portfolio"],
                ["Weddings", "/weddings"],
                ["Editorial", "/editorial"],
                ["Investment", "/pricing"],
                ["About", "/about"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-2 text-white/60 hover:text-white text-sm font-body tracking-wide transition-colors duration-300"
                  >
                    <span className="relative overflow-hidden">
                      <span className="block transition-transform duration-300 group-hover:-translate-y-full">{label}</span>
                      <span className="block absolute inset-0 transition-transform duration-300 translate-y-full text-[#c9a84c] group-hover:translate-y-0">{label}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── CONTACT (Right Col) ── */}
          <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-3 lg:col-start-10">
            <h4 className="text-[0.65rem] tracking-[4px] uppercase text-[#c9a84c] font-body mb-8">
              Get in Touch
            </h4>
            <ul className="space-y-5">
              <li>
                <a href="mailto:dibakar@dibakarphotography.com" className="group flex items-center gap-4 text-white/60 hover:text-[#c9a84c] text-sm font-body transition-all duration-300">
                  <span className="p-2 border border-white/10 rounded-full group-hover:border-[#c9a84c] transition-colors"><Mail size={14} /></span>
                  dibakar@dibakarphotography.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="group flex items-center gap-4 text-white/60 hover:text-[#c9a84c] text-sm font-body transition-all duration-300">
                  <span className="p-2 border border-white/10 rounded-full group-hover:border-[#c9a84c] transition-colors"><Phone size={14} /></span>
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-white/60 hover:text-[#c9a84c] text-sm font-body transition-all duration-300">
                  <span className="p-2 border border-white/10 rounded-full group-hover:border-[#c9a84c] transition-colors"><Instagram size={14} /></span>
                  @dibakar.photography
                </a>
              </li>
            </ul>

            <div className="mt-10 pt-6 border-t border-white/10">
              <p className="flex items-center gap-2 text-white/50 text-xs font-body tracking-wide">
                <MapPin size={12} className="text-[#c9a84c]" /> Agartala, Tripura, India
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── MASSIVE FOOTER BRANDING ── */}
        <motion.div 
          variants={itemVariants} 
          className="w-full border-t border-white/10 pt-10 pb-6 overflow-hidden flex justify-center"
        >
          <h2 className="text-[12vw] leading-none font-heading tracking-tight text-white/5 select-none whitespace-nowrap">
            DIBAKAR DEBNATH
          </h2>
        </motion.div>

        {/* ── BOTTOM BAR ── */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-[0.65rem] font-body tracking-[2px] uppercase mt-4"
        >
          <p>© {currentYear} Dibakar Debnath. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-[#c9a84c] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#c9a84c] transition-colors">Terms of Service</Link>
          </div>
        </motion.div>

      </motion.div>
    </footer>
  );
}