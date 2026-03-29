"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Instagram, Camera, Globe, Award } from "lucide-react";
import { useRef } from "react";

export default function AboutContent() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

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
      
      {/* ── CINEMATIC HERO ── */}
      <section ref={heroRef} className="relative h-[80vh] w-full overflow-hidden bg-[#1a1a1a]">
        <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <Image
            src="https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1920&q=80"
            alt="Wedding photography"
            fill
            priority
            className="object-cover brightness-[0.6] grayscale-[20%]"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#fffdfa] via-transparent to-transparent" />
        
        <div className="absolute bottom-20 left-0 right-0 z-10 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
            className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-6"
          >
            The Artist
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="font-heading text-6xl md:text-8xl tracking-tight text-[#1a1a1a] leading-none"
          >
            Dibakar <span className="italic font-light">Debnath</span>
          </motion.h1>
        </div>
      </section>

      {/* ── SPLIT BIO SECTION (Sticky Scroll) ── */}
      <section className="py-24 px-6 md:px-10 max-w-screen-2xl mx-auto relative">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Sticky Portrait */}
          <div className="w-full lg:w-5/12 relative">
            <div className="lg:sticky lg:top-32 h-[500px] lg:h-[700px] w-full overflow-hidden shadow-2xl bg-[#f5f2ed]">
              <Image
                src="https://images.unsplash.com/photo-1554046920-90dc2d25c3ef?auto=format&fit=crop&w=800&q=80"
                alt="Dibakar Debnath"
                fill
                className="object-cover grayscale-[10%]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* Optional: Add a subtle grain overlay to the photo */}
              <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Scrolling Biography */}
          <div className="w-full lg:w-7/12 pt-10 lg:pt-20">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-6xl mb-10 text-[#1a1a1a] leading-tight">
                Hello, I am Dibakar. <br/>
                <span className="italic font-light text-[#c9a84c]">A storyteller at heart.</span>
              </motion.h2>
              
              <motion.div variants={fadeUp} className="w-16 h-px bg-[#c9a84c] mb-12" />

              <div className="space-y-8 font-body text-[#1a1a1a]/70 text-base md:text-lg leading-relaxed mb-16">
                <motion.p variants={fadeUp}>
                  I am a professional Indian wedding photographer, born and raised in Agartala, Tripura. While my roots are deeply embedded in the rich cultural traditions of India, my lens has taken me across the globe—from the grand palaces of Rajasthan to the historic streets of Rome and the luxurious manors of London.
                </motion.p>
                <motion.p variants={fadeUp}>
                  Interestingly, my journey didn't start with a camera. As a Computer Science student currently bootstrapping a fintech startup called <em>Ruppy Khata</em>, my world has always revolved around technical precision, logic, and building systems. Photography became my creative counterpart. It taught me that while technology connects data, art connects humanity.
                </motion.p>
                <motion.p variants={fadeUp}>
                  My shooting style is heavily photojournalistic. I don't believe in overly staging moments. Instead, I observe. I watch for the tear your mother wipes away during the Vidhi, the stolen glance between you and your partner, and the chaotic joy of the Baraat. 
                </motion.p>
                <motion.p variants={fadeUp}>
                  By blending my analytical eye for detail with a deep empathy for unscripted human emotion, I strive to create heirloom imagery that feels authentic, editorial, and timeless.
                </motion.p>
              </div>

              <motion.div variants={fadeUp} className="flex gap-6 items-center pt-8 border-t border-black/10">
                <Link href="/contact" className="btn-gold group inline-flex items-center gap-3">
                  Check Availability <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#1a1a1a] hover:text-[#c9a84c] transition-colors p-3 border border-black/10 rounded-full hover:border-[#c9a84c]">
                  <Instagram size={18} />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUES / PILLARS ── */}
      <section className="py-32 px-6 bg-[#1a1a1a] text-white">
        <div className="max-w-screen-xl mx-auto">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-20"
          >
            <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-4">The Approach</p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-6">Why Choose Dibakar</h2>
            <div className="w-12 h-px bg-[#c9a84c] mx-auto" />
          </motion.div>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24"
          >
            {[
              { icon: Camera, title: "Photojournalistic Style", desc: "Real moments, candidly captured. No stiff poses — just the authentic emotion and beauty of your day as it naturally unfolds." },
              { icon: Award, title: "Cultural Understanding", desc: "Born and raised within South Asian traditions, I inherently understand the sacred significance and timing of every single ritual." },
              { icon: Globe, title: "Destination Worldwide", desc: "From Agartala to Rome, London to the Maldives. We travel anywhere love takes you, handling logistics seamlessly." },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center">
                <item.icon size={32} className="text-[#c9a84c] mb-8" />
                <h3 className="font-heading text-2xl mb-4">{item.title}</h3>
                <p className="font-body text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── QUOTE CLOSER ── */}
      <section className="relative py-40 px-6 bg-[#fffdfa] text-center overflow-hidden">
        <motion.div 
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="max-w-3xl mx-auto relative z-10"
        >
          <blockquote className="font-heading text-3xl md:text-4xl lg:text-5xl italic leading-tight mb-12 text-[#1a1a1a]">
            &ldquo;Your wedding is all about you. Be your true self. Laugh loudly. Kiss slowly. Hug tightly. <br/><span className="text-[#c9a84c] font-light">I'll be there to capture it all.</span>&rdquo;
          </blockquote>
          <p className="font-body text-xs tracking-[4px] uppercase text-[#c9a84c]">
            — Dibakar Debnath
          </p>
        </motion.div>
      </section>

    </div>
  );
}