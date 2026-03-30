"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { useRef } from "react";

const showcases = [
  {
    primaryImg: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    secondaryImg: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    eyebrow: "Royal Heritage",
    title: "Priya & Rahul",
    location: "Ujjayanta Palace, Agartala",
    desc: "A majestic celebration steeped in Tripura's royal history. Vibrant silks, ancient architecture, and deeply rooted cultural traditions coming together in perfect harmony.",
    href: "/weddings",
  },
  {
    primaryImg: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
    secondaryImg: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80",
    eyebrow: "Editorial Elegance",
    title: "Annika & Amit",
    location: "Fairmont Windsor Park, UK",
    desc: "A luxurious countryside celebration where modern editorial elegance meets traditional Indian heritage. Unforgettable moments captured against breathtaking English landscapes.",
    href: "/weddings",
  },
  {
    primaryImg: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    secondaryImg: "/scooty-dibakar.jpeg",
    eyebrow: "Destination Magic",
    title: "Behind Scooty & Dibakar",
    location: "Lake Como, Italy",
    desc: "Some love stories are private, some are public… and then there’s this one—government verified. No filters, no edits, just pure candid moment captured by the police and charged ₹1000 for premium access. Honestly, Netflix should take notes… this plot twist was insane 💀",
    href: "/weddings",
  },
];

export default function PortfolioContent() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="bg-[#fffdfa] overflow-hidden">
      
      {/* ── IMMERSIVE SHOWCASE (Sticky Scroll Layout) ── */}
      <section className="py-24 px-4 md:px-10 max-w-screen-2xl mx-auto">
        <div className="space-y-40">
          {showcases.map((item, i) => (
            <ShowcaseItem key={item.title} item={item} index={i} fadeUp={fadeUp} />
          ))}
        </div>
      </section>

      {/* ── CINEMATIC QUOTE BANNER ── */}
      <section className="relative py-40 px-6 bg-[#1a1a1a] text-white text-center overflow-hidden mt-20">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1604017015995-738e82b248bd?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center mix-blend-overlay pointer-events-none" />
        
        <motion.div 
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <Quote size={48} className="text-[#c9a84c] opacity-50 mx-auto mb-10" />
          <blockquote className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight mb-12">
            "Some of my favourite photos come to life right after I tell my clients we're finished shooting. That's when the <span className="italic font-light text-[#c9a84c]">genuine magic</span> happens."
          </blockquote>
          <p className="font-body text-sm text-white/50 mb-10 tracking-[3px] uppercase">
            — Dibakar Debnath
          </p>
          <div className="flex justify-center">
            <Link href="/contact" className="btn-gold bg-transparent group inline-flex items-center gap-4">
              Book Your Date <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── EDITORIAL SEO ARTICLE ── */}
      <section className="py-32 px-6 max-w-screen-md mx-auto text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-6">The Philosophy</p>
          <h3 className="font-heading text-4xl md:text-5xl mb-8 leading-tight">
            Documenting Legacy Across Continents
          </h3>
          <div className="w-12 h-px bg-[#c9a84c] mx-auto mb-10" />
          
          <div className="space-y-6 font-body text-[#1a1a1a]/70 leading-relaxed text-sm md:text-base text-justify md:text-center">
            <p>
              When it comes to capturing the most precious moments of your big day, you need a visual storyteller who can effortlessly freeze time and preserve the unscripted emotion in every frame. 
            </p>
            <p>
              Rooted in the rich cultural tapestry of Agartala, Tripura, and traveling worldwide, Dibakar Debnath Photography specializes in blending grand heritage with modern editorial elegance. From the royal palaces of India and the historic streets of Rome, to luxurious countryside manors in London, we have traveled far and wide to document the vibrant joy that surrounds Indian and Asian weddings.
            </p>
          </div>
        </motion.div>
      </section>
      
    </div>
  );
}

// Sub-component to handle the complex Parallax calculations for each showcase row
function ShowcaseItem({ item, index, fadeUp }: { item: any, index: number, fadeUp: any }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Slower parallax for the main image, faster for the overlapping secondary image
  const primaryY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);

  const isEven = index % 2 === 0;

  return (
    <motion.div 
      ref={containerRef}
      initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
      className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-0 relative`}
    >
      {/* TEXT BLOCK (Sticky on Desktop) */}
      <div className={`w-full lg:w-5/12 ${isEven ? "lg:pr-20" : "lg:pl-20"} relative z-20`}>
        <div className="lg:sticky lg:top-40">
          <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-4">
            {item.eyebrow}
          </p>
          <h2 className="font-heading text-5xl md:text-6xl mb-4 text-[#1a1a1a]">
            {item.title}
          </h2>
          <p className="font-body text-xs tracking-[3px] uppercase text-[#1a1a1a]/50 mb-8 border-b border-black/10 pb-4 inline-block">
            {item.location}
          </p>
          <p className="font-body text-[#1a1a1a]/70 text-sm md:text-base leading-relaxed mb-10 max-w-md">
            {item.desc}
          </p>
          <Link href={item.href} className="group inline-flex items-center gap-3 text-[0.7rem] tracking-[3px] uppercase font-body text-[#1a1a1a] hover:text-[#c9a84c] transition-colors border-b border-[#1a1a1a] hover:border-[#c9a84c] pb-1">
            View Full Gallery <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* IMAGE COMPOSITION BLOCK */}
      <div className="w-full lg:w-7/12 relative h-[600px] md:h-[800px]">
        {/* Main Large Image */}
        <motion.div style={{ y: primaryY }} className="absolute inset-0 w-[85%] h-full right-0 bg-[#f5f2ed] overflow-hidden">
          <Image
            src={item.primaryImg}
            alt={item.title}
            fill
            className="object-cover scale-105"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </motion.div>

        {/* Overlapping Secondary Details Image */}
        <motion.div 
          style={{ y: secondaryY }} 
          className={`absolute bottom-10 w-[45%] h-[50%] z-30 shadow-2xl bg-white p-2 ${isEven ? "left-0" : "left-auto right-[70%]"}`}
        >
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={item.secondaryImg}
              alt={`${item.title} detail`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 30vw"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}