"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Expanded gallery with layout sizing properties
const galleries = [
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    couple: "Behind Scooty & Dibakar",
    venue: "Ujjayanta Palace, Agartala",
    colSpan: "md:col-span-8", // Takes up 2/3 of the row
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    couple: "Krishma & Pritesh",
    venue: "Lake Como, Italy",
    colSpan: "md:col-span-4", // Takes up 1/3 of the row
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    couple: "Amee & Kishan",
    venue: "The Dorchester, London",
    colSpan: "md:col-span-4",
  },
{
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
    couple: "Priya & Rahul",
    venue: "Neermahal, Tripura",
    colSpan: "md:col-span-8",
  },
];

export default function WeddingsContent() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="bg-[#fffdfa]">
      {/* ── ASYMMETRICAL GALLERY GRID ── */}
      <section className="py-24 px-4 md:px-10 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {galleries.map((item, index) => (
            <motion.div
              key={item.couple}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className={`${item.colSpan} group relative h-[450px] md:h-[650px] overflow-hidden cursor-pointer bg-[#f5f2ed]`}
            >
              {/* Image with zoom effect */}
              <Image
                src={item.src}
                alt={item.couple}
                fill
                className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
              
              {/* Luxury gradient overlay that appears on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-40 group-hover:opacity-80 transition-opacity duration-700" />
              
              {/* Content that slides up slightly on hover */}
              <div className="absolute bottom-8 left-8 right-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#c9a84c] text-[0.6rem] tracking-[4px] uppercase font-body block mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {item.venue}
                </span>
                <h3 className="font-heading text-3xl md:text-5xl tracking-wide mb-4">
                  {item.couple}
                </h3>
                <div className="flex items-center gap-2 text-[0.65rem] tracking-[3px] uppercase font-body">
                  <span className="relative overflow-hidden">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">View Story</span>
                    <span className="block absolute inset-0 text-[#c9a84c] transition-transform duration-300 translate-y-full group-hover:translate-y-0">View Story</span>
                  </span>
                  <ArrowRight size={14} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100 text-[#c9a84c]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL ARTICLE SECTION ── */}
      <section className="relative py-32 px-6 bg-[#1a1a1a] text-white overflow-hidden">
        {/* Subtle background detail */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none">
          <Image src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80" alt="Texture" fill className="object-cover" />
        </div>

        <div className="max-w-screen-xl mx-auto relative z-10">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <p className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-6">The Philosophy</p>
            <h3 className="font-heading text-4xl md:text-6xl lg:text-7xl leading-tight">
              Capturing <span className="italic font-light text-[#c9a84c]">Timeless</span> Moments
            </h3>
            <div className="w-16 h-px bg-white/20 mx-auto mt-10" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-body text-white/60 leading-relaxed text-lg mb-6">
                When it comes to preserving the most precious moments of your big day, you need a storyteller who can effortlessly freeze time and capture the unspoken emotions in a frame. 
              </p>
              <p className="font-body text-white/60 leading-relaxed text-lg">
                Rooted in the rich cultural heritage of Agartala and travelling worldwide, my approach blends the sacred rituals of Indian weddings with the joyous, unscripted celebrations of love. From grand palaces to intimate destination ceremonies, every frame is an heirloom.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-start md:items-end md:text-right"
            >
              <blockquote className="font-heading text-2xl md:text-3xl italic leading-snug mb-8 text-[#c9a84c]">
                "The beauty lies in the ability to blend the sacred with the joyous."
              </blockquote>
              <Link href="/contact" className="btn-gold group">
                <span className="flex items-center gap-3">
                  Enquire About Your Date <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}