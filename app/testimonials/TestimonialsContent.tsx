"use client";

import { motion } from "framer-motion";
import { Star, Quote, ArrowRight } from "lucide-react";
import Link from "next/link";

const reviews = [
  {
    text: "Dibakar is by far the best wedding photographer out there. I had made the right decision in choosing him. His patience on the wedding day meant a lot and kept me very calm. I can't thank him enough for the wonderful photos.",
    couple: "Pooja & Mitul",
    venue: "London, UK",
    rating: 5,
  },
  {
    text: "Dibakar was our photographer for our wedding at Ujjayanta Palace this year. He is an incredible photographer and an amazing person. He genuinely cared about us and our day. We highly recommend him — he is a real, genuine person!",
    couple: "Anneka & Amit",
    venue: "Ujjayanta Palace, Tripura",
    rating: 5,
  },
  {
    text: "Used Dibakar for our destination wedding in Udaipur. He was always bubbly and made us feel at ease taking some great shots. On the day he was there bright and early and stuck ahead of the itinerary — he blended in like family.",
    couple: "Shivy & Nikesh",
    venue: "Udaipur, Rajasthan",
    rating: 5,
  },
  {
    text: "Amazing photographer. A very friendly team that creates a fun and enjoyable atmosphere with family and guests. We booked Dibakar for our Indian wedding and pre-shoot in Malta, and he captured some amazing storytelling shots.",
    couple: "Hemz H",
    venue: "Malta & London",
    rating: 5,
  },
  {
    text: "Dibakar is simply such a down to earth person to work with. His energy was great from our very first call. He helped us feel comfortable throughout our pre-shoot at Neermahal, which enabled us further throughout all of our events!",
    couple: "Nidhi & Bhavesh",
    venue: "Neermahal, Tripura",
    rating: 5,
  },
  {
    text: "From the moment we met Dibakar we knew he was the right person to capture our wedding. He has an incredible eye for detail and a calm, reassuring energy. Our photos are absolutely stunning and we couldn't be happier.",
    couple: "Priya & Rohan",
    venue: "Fairmont Windsor Park, UK",
    rating: 5,
  },
];

export default function TestimonialsContent() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="bg-[#fffdfa] overflow-hidden">
      
      {/* ── STAGGERED MASONRY GRID ── */}
      <section className="py-24 px-4 md:px-10 max-w-screen-xl mx-auto">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {reviews.map((r, index) => (
            <motion.div
              key={r.couple}
              variants={fadeUp}
              // This creates the editorial staggered/masonry look by pushing down the right column
              className={`relative bg-white p-10 md:p-14 border border-black/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] group hover:shadow-[0_10px_40px_rgba(201,168,76,0.08)] transition-all duration-700 ${
                index % 2 !== 0 ? "md:mt-16" : ""
              }`}
            >
              {/* Background Decorative Quote */}
              <div className="absolute top-8 right-8 text-[#c9a84c] opacity-5 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
                <Quote size={120} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-8 relative z-10">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#c9a84c" color="#c9a84c" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-body text-[#1a1a1a]/70 leading-relaxed italic mb-10 text-sm relative z-10">
                &ldquo;{r.text}&rdquo;
              </p>

              {/* Author Info */}
              <div className="border-t border-[#c9a84c]/20 pt-6 flex items-center justify-between relative z-10">
                <div>
                  <h4 className="font-heading text-2xl tracking-wide">{r.couple}</h4>
                  <p className="font-body text-[0.65rem] tracking-[3px] uppercase text-[#c9a84c] mt-2">
                    {r.venue}
                  </p>
                </div>
              </div>
              
              {/* Luxury Hover Top Border */}
              <div className="absolute top-0 left-0 w-0 h-1 bg-[#c9a84c] transition-all duration-700 ease-out group-hover:w-full" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── CINEMATIC CTA ── */}
      <section className="relative py-40 px-6 bg-[#1a1a1a] text-white text-center mt-20">
        {/* Subtle background image for the CTA */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[#1a1a1a] mix-blend-multiply" />
          <img 
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80" 
            alt="Wedding Background" 
            className="w-full h-full object-cover grayscale"
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <motion.div variants={fadeUp} className="w-px h-16 bg-[#c9a84c] mx-auto mb-10" />
          <motion.h3 variants={fadeUp} className="font-heading text-5xl md:text-7xl mb-6">
            Ready to tell <br />
            <span className="italic font-light text-[#c9a84c]">Your Story?</span>
          </motion.h3>
          <motion.p variants={fadeUp} className="font-body text-sm text-white/60 mb-12 tracking-wide">
            Whether in Tripura, London, or across the globe, let's create something beautiful together.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link href="/contact" className="btn-gold group inline-flex items-center gap-4 bg-[#1a1a1a]">
              Book a Consultation <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}