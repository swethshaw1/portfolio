"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

// Expanded image list for a proper masonry gallery
const images = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    alt: "Chelsea Town Hall Wedding",
    caption: "London City Editorial",
    height: "h-[600px]",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    alt: "Royal Palace Wedding",
    caption: "The Royal Heritage",
    height: "h-[450px]",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    alt: "Civil Wedding Tatler",
    caption: "As seen in Tatler",
    height: "h-[500px]",
  },
  {
    src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
    alt: "Fine Art Details",
    caption: "Fine Art Details",
    height: "h-[400px]",
  },
  {
    src: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80",
    alt: "London Confetti Photo",
    caption: "The Celebration",
    height: "h-[650px]",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    alt: "Editorial Fashion Wedding",
    caption: "Vogue Featured",
    height: "h-[450px]",
  },
];

export default function EditorialContent() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="bg-[#fffdfa] overflow-hidden">
      
      {/* ── MASONRY GALLERY ── */}
      <section className="py-24 px-4 md:px-6 lg:px-10 max-w-screen-2xl mx-auto">
        <div className="columns-1 md:columns-2 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className={`relative overflow-hidden break-inside-avoid group cursor-pointer ${img.height} bg-[#f5f2ed]`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Luxury Gradient & Text Reveal */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 flex justify-between items-end">
                <div>
                  <div className="flex gap-1 mb-2">
                    <Star size={10} className="text-[#c9a84c] fill-[#c9a84c]" />
                    <Star size={10} className="text-[#c9a84c] fill-[#c9a84c]" />
                    <Star size={10} className="text-[#c9a84c] fill-[#c9a84c]" />
                  </div>
                  <p className="text-white text-[0.65rem] tracking-[4px] uppercase font-body">
                    {img.caption}
                  </p>
                </div>
                <ArrowRight size={18} className="text-white -translate-x-4 group-hover:translate-x-0 transition-transform duration-500 delay-200" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CINEMATIC QUOTE SECTION ── */}
      <section className="relative bg-[#1a1a1a] py-40 px-6 text-center text-white overflow-hidden mt-10">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center mix-blend-overlay pointer-events-none" />
        
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <div className="w-16 h-px bg-[#c9a84c] mx-auto mb-12" />
          
          <blockquote className="font-heading text-4xl md:text-5xl lg:text-6xl italic leading-tight mb-10">
            &ldquo;A moment lasts all of a second, but the <span className="text-[#c9a84c] font-light">memory lives on forever</span>.&rdquo;
          </blockquote>
          
          <p className="font-body text-xs tracking-[4px] uppercase text-white/50 mb-14">
            Beautiful in-between moments that make your story so special
          </p>
          
          <Link href="/contact" className="btn-gold bg-[#1a1a1a] group inline-flex items-center gap-3">
            Book an Editorial Session <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>
      
    </div>
  );
}