"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export default function PageHeader({ eyebrow, title, subtitle, dark = false }: PageHeaderProps) {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      className={`relative pt-44 pb-24 px-6 text-center overflow-hidden transition-colors duration-700 ${
        dark ? "bg-[#1a1a1a] text-white" : "bg-[#fffdfa] text-[#1a1a1a]"
      }`}
    >
      {/* ── Background Subtle Element ── */}
      <div className={`absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center`}>
         <h1 className="text-[20vw] font-heading select-none whitespace-nowrap">
           {title}
         </h1>
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        {eyebrow && (
          <motion.p
            variants={itemVariants}
            className="text-[0.65rem] md:text-[0.7rem] tracking-[6px] md:tracking-[10px] uppercase font-body mb-6 text-[#c9a84c]"
          >
            {eyebrow}
          </motion.p>
        )}

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="font-heading text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none mb-8"
        >
          {title.split(" ").map((word, i) => (
            <span key={i} className={i % 2 !== 0 ? "italic font-light" : ""}>
              {word}{" "}
            </span>
          ))}
        </motion.h1>

        {/* Animated Divider */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-8"
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
            className="h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent" 
          />
        </motion.div>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            variants={itemVariants}
            className={`font-body text-xs md:text-sm tracking-[4px] md:tracking-[6px] uppercase max-w-xl mx-auto leading-relaxed ${
              dark ? "text-white/40" : "text-black/40"
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>

      {/* Decorative Bottom Gradient */}
      <div className={`absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent ${dark ? "via-white/10" : "via-black/5"} to-transparent`} />
    </section>
  );
}