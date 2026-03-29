"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { useRef } from "react";

const locations = [
  { place: "Ujjayanta Palace, Agartala", type: "Royal Heritage Shoot" },
  { place: "Neermahal, Tripura", type: "Lakeside Proposal" },
  { place: "Central London, UK", type: "Urban Editorial" },
  { place: "Lake Como, Italy", type: "Destination Engagement" },
];

export default function ProposalsContent() {
  // Parallax setup for the hero image
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // Animation Variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="bg-[#fffdfa] overflow-hidden">
      
      {/* ── PARALLAX HERO SECTION ── */}
      <section ref={heroRef} className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden bg-[#1a1a1a]">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <Image
            src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1920&q=80"
            alt="Engagement shoot"
            fill
            className="object-cover brightness-[0.85]"
            sizes="100vw"
            priority
          />
        </motion.div>
      </section>

      {/* ── EDITORIAL OVERLAP ARTICLE ── */}
      <section className="py-24 px-6 md:px-10 max-w-screen-2xl mx-auto relative">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-0 items-center justify-between">
          
          {/* Image Block (Pushed left and up slightly for overlap effect) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-7/12 relative h-[500px] md:h-[700px] lg:-mt-32 z-10 shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80"
              alt="Engagement photography detail"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Text Block (Overlapping the right side) */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="w-full lg:w-6/12 lg:-ml-20 z-20 bg-[#fffdfa] p-8 md:p-16 lg:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
          >
            <motion.p variants={fadeUp} className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-6">
              Capturing Love
            </motion.p>
            <motion.h3 variants={fadeUp} className="font-heading text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              Before you say <br />
              <span className="italic font-light text-[#c9a84c]">&ldquo;I Do&rdquo;</span>
            </motion.h3>
            <motion.div variants={fadeUp} className="w-12 h-px bg-[#c9a84c] mb-8" />
            
            <motion.p variants={fadeUp} className="font-body text-[#1a1a1a]/70 leading-relaxed mb-6 text-sm">
              Love is an art, and the moments leading up to your big day are the first brushstrokes. Whether you are planning a surprise proposal at Neermahal or a styled editorial engagement shoot in London, having professional photographs to document this era of your relationship is essential.
            </motion.p>
            <motion.p variants={fadeUp} className="font-body text-[#1a1a1a]/70 leading-relaxed mb-10 text-sm">
              We look for the unscripted moments: the stolen glances, the quiet laughter, and the raw emotion. It's a chance to get comfortable in front of the lens and create heirloom artwork before the beautiful chaos of the wedding day begins.
            </motion.p>
            
            <motion.div variants={fadeUp}>
              <Link href="/contact" className="btn-gold group inline-flex items-center gap-3">
                Book Your Pre-Shoot <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── INTERACTIVE LOCATIONS LIST ── */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-white">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-16 lg:gap-32">
          
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="md:w-1/3"
          >
            <MapPin size={32} className="text-[#c9a84c] mb-8" />
            <h2 className="font-heading text-4xl md:text-5xl mb-6">Curated <br/> Locations</h2>
            <p className="font-body text-white/50 text-sm leading-relaxed mb-8">
              From the royal heritage of Tripura to the historic streets of Europe, we travel worldwide to frame your love story against breathtaking backdrops.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="md:w-2/3 flex flex-col"
          >
            {locations.map((loc, index) => (
              <motion.div 
                key={loc.place} 
                variants={fadeUp}
                className="group relative border-b border-white/10 py-8 cursor-pointer overflow-hidden"
              >
                {/* Background hover effect */}
                <div className="absolute inset-0 bg-[#c9a84c]/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4">
                  <h3 className="font-heading text-3xl md:text-4xl text-white/80 group-hover:text-white transition-colors duration-300">
                    {loc.place}
                  </h3>
                  <div className="flex items-center gap-4">
                    <p className="font-body text-[0.65rem] tracking-[3px] uppercase text-[#c9a84c]">
                      {loc.type}
                    </p>
                    <ArrowRight size={16} className="text-[#c9a84c] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
        </div>
      </section>
    </div>
  );
}