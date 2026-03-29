"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, ArrowRight } from "lucide-react";

// Reliable Unsplash images for Client Galleries
const clientGalleries = [
  {
    src: "https://images.unsplash.com/photo-1543269664-7e87ab01f22e?auto=format&fit=crop&w=800&q=80",
    title: "Priyanka's Vidhi",
    category: "Hindu Ceremony",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    title: "Heeral & Viveak",
    category: "Sikh Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    title: "Pooja & Amar",
    category: "Gujarati Reception",
  },
];

// Blog Posts
const blogPosts = [
  {
    src: "https://images.unsplash.com/photo-1605289982774-9a6fef564df8?auto=format&fit=crop&w=1200&q=80",
    date: "March 2026",
    category: "Wedding Stories",
    title: "A Royal Celebration at Ujjayanta Palace, Agartala",
    excerpt: "Experience the enchantment of divine love against the backdrop of Tripura's royal history — a magical wedding where ancient spirituality and modern celebration intertwine seamlessly.",
    featured: true, // This will change the layout
  },
  {
    src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
    date: "February 2026",
    category: "Tips & Advice",
    title: "10 Tips for Choosing Your Indian Wedding Photographer",
    excerpt: "From cultural understanding to photographic style — everything you need to know to find the perfect storyteller for your big day.",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    date: "January 2026",
    category: "Destination Weddings",
    title: "Why Lake Como is Perfect for an Indian Wedding",
    excerpt: "Step into a world where love, tradition, and Italian elegance intertwine. Lake Como remains our favorite destination for capturing magic.",
  },
];

export default function BlogContent() {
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
      
      {/* ── PRIVATE CLIENT GALLERIES ── */}
      <section className="py-24 px-4 md:px-10 max-w-screen-2xl mx-auto">
        <motion.div 
          initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="flex flex-col md:flex-row justify-between items-end mb-16 px-4"
        >
          <div>
            <p className="text-[#c9a84c] tracking-[4px] uppercase text-[0.65rem] mb-4">Client Access</p>
            <h2 className="font-heading text-4xl md:text-6xl text-[#1a1a1a]">Private Galleries</h2>
          </div>
          <p className="max-w-xs text-[#1a1a1a]/60 text-sm font-body leading-relaxed mt-6 md:mt-0 flex items-center gap-2">
            <Lock size={14} className="text-[#c9a84c]" /> Password protected vaults for our recent couples.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {clientGalleries.map((g) => (
            <motion.div key={g.title} variants={fadeUp} className="group relative h-[450px] overflow-hidden cursor-pointer bg-[#1a1a1a]">
              <Image
                src={g.src}
                alt={g.title}
                fill
                className="object-cover opacity-80 group-hover:opacity-40 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              
              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                <p className="text-[0.6rem] tracking-[4px] uppercase font-body text-[#c9a84c] mb-2">{g.category}</p>
                <h3 className="font-heading text-3xl mb-4">{g.title}</h3>
                
                {/* Reveal button on hover */}
                <div className="h-0 overflow-hidden group-hover:h-10 transition-all duration-500 ease-out">
                  <span className="inline-flex items-center gap-2 text-[0.65rem] tracking-[3px] uppercase font-body border-b border-[#c9a84c] pb-1 text-[#c9a84c]">
                    Enter Password <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── THE JOURNAL / BLOG ── */}
      <section className="py-32 px-4 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-screen-xl mx-auto">
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-20"
          >
            <p className="text-[0.65rem] tracking-[4px] uppercase font-body text-[#c9a84c] mb-4">Latest Articles</p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#1a1a1a]">The Journal</h2>
            <div className="w-12 h-px bg-[#c9a84c] mx-auto mt-8" />
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-20">
            
            {/* Split posts into Featured vs Standard */}
            {blogPosts.map((post, index) => {
              
              // FEATURED POST LAYOUT (Large, horizontal split)
              if (post.featured) {
                return (
                  <motion.article key={post.title} variants={fadeUp} className="group cursor-pointer flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
                    <div className="w-full lg:w-3/5 relative h-[400px] lg:h-[600px] overflow-hidden">
                      <Image
                        src={post.src}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />
                    </div>
                    <div className="w-full lg:w-2/5 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-[0.65rem] tracking-[4px] uppercase font-body text-[#c9a84c]">{post.category}</span>
                        <div className="w-8 h-px bg-black/20" />
                        <span className="text-[0.65rem] tracking-[2px] uppercase font-body text-[#1a1a1a]/50">{post.date}</span>
                      </div>
                      <h3 className="font-heading text-4xl lg:text-5xl mb-6 group-hover:text-[#c9a84c] transition-colors duration-500 leading-tight">
                        {post.title}
                      </h3>
                      <p className="font-body text-[#1a1a1a]/70 leading-relaxed mb-10 text-sm md:text-base">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-3 text-[0.7rem] tracking-[3px] uppercase font-body text-[#1a1a1a] border-b border-black/20 group-hover:border-[#c9a84c] pb-1 w-fit transition-colors">
                        Read Story <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </motion.article>
                );
              }

              // STANDARD POSTS LAYOUT (Grid)
              // We only want to render the grid container once, then put the remaining posts inside it
              if (index === 1) {
                return (
                  <div key="standard-grid" className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 pt-10 border-t border-black/5">
                    {blogPosts.filter(p => !p.featured).map(standardPost => (
                      <motion.article key={standardPost.title} variants={fadeUp} className="group cursor-pointer">
                        <div className="relative h-[350px] overflow-hidden mb-8">
                          <Image
                            src={standardPost.src}
                            alt={standardPost.title}
                            fill
                            className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                        <div className="flex items-center gap-4 mb-5">
                          <span className="text-[0.6rem] tracking-[3px] uppercase font-body text-[#c9a84c]">{standardPost.category}</span>
                          <div className="w-4 h-px bg-black/20" />
                          <span className="text-[0.6rem] tracking-[2px] uppercase font-body text-[#1a1a1a]/50">{standardPost.date}</span>
                        </div>
                        <h3 className="font-heading text-3xl mb-4 group-hover:text-[#c9a84c] transition-colors duration-500">
                          {standardPost.title}
                        </h3>
                        <p className="font-body text-[#1a1a1a]/70 leading-relaxed text-sm mb-6 line-clamp-2">
                          {standardPost.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-2 text-[0.65rem] tracking-[3px] uppercase font-body text-[#c9a84c]">
                          Read More <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </motion.article>
                    ))}
                  </div>
                );
              }
              return null; // Skip rendering individual standard posts since they are mapped inside the grid above
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}