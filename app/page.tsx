"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Award, Camera, Heart } from "lucide-react";

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <main className="grain">
      {/* ── HERO SECTION (Responsive & Animated) ── */}
      <section className="relative h-[100svh] md:h-[110vh] flex items-center justify-center overflow-hidden bg-black">
        {/* Desktop Image */}
        <motion.div style={{ y }} className="hidden md:block absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80"
            alt="Wedding Photography Desktop"
            fill
            className="object-cover brightness-[0.7] scale-105"
            priority
          />
        </motion.div>

        {/* Mobile Image */}
        <div className="block md:hidden absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80"
            alt="Wedding Photography Mobile"
            fill
            className="object-cover brightness-[0.6]"
            priority
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#fffdfa] md:to-transparent" />

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-[0.6rem] md:text-[0.7rem] tracking-[6px] md:tracking-[10px] uppercase font-body text-[#c9a84c] mb-8">
              <Award size={14} /> Featured in British Vogue
            </span>
            <h1 className="font-heading text-5xl md:text-8xl lg:text-9xl text-white tracking-tight leading-[1.1] md:leading-[0.85] mb-8">
              Capturing <br />
              <span className="italic font-light">The Soul.</span>
            </h1>
            <p className="text-white/70 text-[0.7rem] md:text-sm tracking-[4px] uppercase font-body mb-10 max-w-md mx-auto leading-relaxed">
              London & Worldwide <br /> Indian Wedding Specialist
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/portfolio" className="btn-gold min-w-[200px]">View Collections</Link>
              <Link href="/contact" className="btn-dark min-w-[200px]">Book a Date</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BENTO GRID PORTFOLIO (Responsive) ── */}
      <section className="py-24 px-4 md:px-10 max-w-screen-2xl mx-auto bg-[#fffdfa]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-heading text-4xl md:text-6xl mb-4">Timeless Stories</h2>
            <p className="font-body text-muted text-sm md:text-base leading-relaxed">
              We specialize in the grand traditions of Hindu, Sikh, and Gujarati weddings, blending a photojournalistic approach with editorial elegance.
            </p>
          </div>
          <Link href="/portfolio" className="text-[0.7rem] tracking-[4px] uppercase border-b border-[#c9a84c] pb-1 text-[#c9a84c] font-medium">
            View All Work
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[1200px]">
          {/* Item 1 - Big Feature */}
          <motion.div 
            whileInView={{ opacity: 1, scale: 1 }} 
            initial={{ opacity: 0, scale: 0.95 }}
            className="md:col-span-8 relative min-h-[400px] overflow-hidden group"
          >
            <Image 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80" 
              alt="Indian Wedding" fill className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-8 left-8 text-white">
              <span className="text-[0.6rem] tracking-[4px] uppercase text-[#c9a84c]">Editorial</span>
              <h3 className="font-heading text-3xl md:text-5xl mt-2">The Heritage</h3>
            </div>
          </motion.div>

          {/* Item 2 - Tall Side */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }} 
            initial={{ opacity: 0, y: 50 }}
            className="md:col-span-4 relative min-h-[400px] overflow-hidden group"
          >
            <Image 
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80" 
              alt="Engagement" fill className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="font-heading text-3xl uppercase">Intimate</h3>
            </div>
          </motion.div>

          {/* Item 3 - Small Bottom Left */}
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }} 
            initial={{ opacity: 0, x: -50 }}
            className="md:col-span-4 relative min-h-[400px] overflow-hidden group"
          >
            <Image 
              src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80" 
              alt="Details" fill className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
          </motion.div>

          {/* Item 4 - Wide Bottom Right */}
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }} 
            initial={{ opacity: 0, x: 50 }}
            className="md:col-span-8 relative min-h-[400px] overflow-hidden group"
          >
            <Image 
              src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=1200&q=80" 
              alt="Ceremony" fill className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
             <div className="absolute bottom-8 left-8 text-white">
              <h3 className="font-heading text-3xl md:text-5xl uppercase">The Union</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── EXPERIENCE SECTION (Animated Stats) ── */}
      <section className="bg-[#1a1a1a] py-24 px-6 text-white overflow-hidden">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <span className="text-[#c9a84c] tracking-[6px] uppercase text-[0.7rem]">Our Philosophy</span>
            <h2 className="font-heading text-5xl md:text-7xl mt-6 mb-10 leading-tight">Authenticity is <br /><span className="italic text-[#c9a84c]">Everything.</span></h2>
            <div className="space-y-6 text-white/60 font-body leading-relaxed max-w-md">
              <p>Your wedding is a celebration of heritage, family, and a new beginning. We don&apos;t just capture photos; we document the legacy of your love story.</p>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div>
                  <Camera className="text-[#c9a84c] mb-4" />
                  <h4 className="text-white font-heading text-xl">Photojournalistic</h4>
                  <p className="text-xs mt-2">Unobtrusive & Natural</p>
                </div>
                <div>
                  <Heart className="text-[#c9a84c] mb-4" />
                  <h4 className="text-white font-heading text-xl">High Editorial</h4>
                  <p className="text-xs mt-2">Vogue Style Portraits</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative h-[600px] w-full">
             <div className="absolute inset-0 border-[20px] border-[#c9a84c]/10 translate-x-6 translate-y-6" />
             <Image 
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80" 
                alt="Photographer" fill className="object-cover z-10" 
             />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS (Luxury Slide) ── */}
      <section className="py-24 px-6 bg-cream overflow-hidden">
        <div className="max-w-screen-xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-center mb-20">Kind Words</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { text: "Dibakar captured our destination wedding in Rome perfectly. He made us feel at ease.", author: "Nidhi & Bhavesh" },
              { text: "Simply breathtaking quality. The energy he brings is bubbly and comforting.", author: "Shivy & Nikesh" },
              { text: "Highly recommend for anyone wanting authentic storytelling shots.", author: "Hemz H" }
            ].map((t, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="bg-white p-10 border border-[#e5e5e5] shadow-sm flex flex-col items-center text-center"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, star) => <Star key={star} size={12} fill="#c9a84c" color="#c9a84c" />)}
                </div>
                <p className="italic font-body text-sm text-muted leading-relaxed mb-6">“{t.text}”</p>
                <p className="font-heading text-lg tracking-widest uppercase text-[#c9a84c]">{t.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA ── */}
      <footer className="py-32 px-6 text-center bg-[#fffdfa] border-t border-muted/10">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="max-w-3xl mx-auto">
          <h2 className="font-heading text-6xl md:text-8xl mb-12 italic">Let&apos;s talk about <br /> your big day.</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="btn-gold px-12">Check Availability</Link>
            <p className="text-[0.6rem] tracking-[4px] uppercase text-muted">Agartala</p>
          </div>
        </motion.div>
      </footer>
    </main>
  );
}