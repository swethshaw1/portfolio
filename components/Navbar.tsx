"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Mail, ChevronDown } from "lucide-react";

// Categorized Navigation Structure
const navLinks = [
  { href: "/", label: "Home" },
  {
    label: "Galleries",
    children: [
      { href: "/portfolio", label: "All Portfolio" },
      { href: "/weddings", label: "Weddings" },
      { href: "/proposals", label: "Proposals" },
      { href: "/editorial", label: "Editorial" },
    ],
  },
  { href: "/pricing", label: "Investment" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSubMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [mobileOpen]);

  const isTransparent = isHomePage && !scrolled && !mobileOpen;
  const navBg = isTransparent 
    ? "bg-transparent py-6" 
    : "bg-[#fffdfa]/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] py-4";

  const textColor = isTransparent || mobileOpen ? "text-white" : "text-[#1a1a1a]";

  // --- Animation Variants ---
  const menuVariants = {
    closed: { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
    open: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
  };

  const linkVariants = {
    closed: { y: 30, opacity: 0 },
    open: (i: number) => ({
      y: 0, opacity: 1, 
      transition: { delay: 0.2 + i * 0.07, duration: 0.6, ease: [0.25, 1, 0.5, 1] }
    })
  };

  return (
    <>
      {/* ── HEADER ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${navBg}`}>
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <Link 
            href="/" 
            className={`font-heading text-2xl tracking-[4px] uppercase relative z-50 transition-colors duration-500 ${textColor}`}
          >
            Dibakar <span className="italic font-light">Debnath</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label} className="group relative py-2">
                    <button className={`flex items-center gap-1 text-[0.65rem] tracking-[3px] uppercase font-body transition-colors duration-300 ${textColor} hover:text-[#c9a84c]`}>
                      {link.label}
                      <ChevronDown size={10} className="group-hover:rotate-180 transition-transform duration-300" />
                    </button>
                    {/* Dropdown Menu */}
                    <div className="absolute top-full -left-4 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      <div className="bg-[#fffdfa] shadow-xl border border-black/5 min-w-[200px] py-4 flex flex-col backdrop-blur-sm">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="px-6 py-2.5 text-[0.6rem] tracking-[2px] uppercase text-[#1a1a1a] hover:bg-[#f9f7f2] hover:text-[#c9a84c] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[0.65rem] tracking-[3px] uppercase font-body transition-colors duration-300 ${
                    isActive ? "text-[#c9a84c]" : `${textColor} hover:text-[#c9a84c]`
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-indicator"
                      className="absolute -bottom-2 left-0 right-0 h-[1px] bg-[#c9a84c]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            className={`lg:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-end gap-[6px] transition-colors duration-500 ${textColor}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }} className="w-full h-[1px] bg-current" />
            <motion.span animate={{ width: mobileOpen ? "100%" : "70%", opacity: mobileOpen ? 0 : 1 }} className="h-[1px] bg-current" />
            <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }} className="w-full h-[1px] bg-current" />
          </button>
        </div>
      </header>

      {/* ── MOBILE MENU OVERLAY ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial="closed" animate="open" exit="closed" variants={menuVariants}
            className="fixed inset-0 z-40 bg-[#1a1a1a] flex flex-col justify-center px-8 pt-24"
          >
            <nav className="flex flex-col gap-4 overflow-y-auto pb-40">
              {navLinks.map((link, i) => (
                <div key={link.label} className="overflow-hidden">
                  <motion.div custom={i} variants={linkVariants}>
                    {link.children ? (
                      <div className="flex flex-col">
                        <button 
                          onClick={() => setMobileSubMenuOpen(!mobileSubMenuOpen)}
                          className="flex items-center justify-between w-full font-heading text-4xl uppercase tracking-widest text-white py-2"
                        >
                          {link.label}
                          <ChevronDown className={`transition-transform duration-500 ${mobileSubMenuOpen ? 'rotate-180' : ''}`} size={24} />
                        </button>
                        <AnimatePresence>
                          {mobileSubMenuOpen && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden flex flex-col gap-3 pl-4 border-l border-[#c9a84c]/30 mt-2"
                            >
                              {link.children.map((child) => (
                                <Link key={child.href} href={child.href} className="text-xl text-white/70 uppercase tracking-widest hover:text-[#c9a84c]">
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        className={`font-heading text-4xl uppercase tracking-widest block py-2 transition-colors ${
                          pathname === link.href ? "text-[#c9a84c] italic" : "text-white"
                        }`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Mobile Footer */}
            <motion.div 
              custom={navLinks.length} variants={linkVariants}
              className="absolute bottom-12 left-8 right-8 flex justify-between items-end border-t border-white/10 pt-6 bg-[#1a1a1a]"
            >
              <div>
                <p className="text-[#c9a84c] text-[0.6rem] tracking-[4px] uppercase mb-2">Connect</p>
                <div className="flex gap-4 text-white">
                  <a href="#" className="hover:text-[#c9a84c] transition-colors"><Instagram size={18} /></a>
                  <a href="mailto:dibakar@photography.com" className="hover:text-[#c9a84c] transition-colors"><Mail size={18} /></a>
                </div>
              </div>
              <p className="text-white/30 text-[0.55rem] tracking-[3px] uppercase font-body text-right">
                © {new Date().getFullYear()} <br/> Dibakar Debnath
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}