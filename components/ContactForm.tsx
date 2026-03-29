"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type FormState = {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  venue: string;
  weddingType: string;
  message: string;
};

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    weddingDate: "",
    venue: "",
    weddingType: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // 1. Format the data for WhatsApp
    const whatsappMessage = `*New Wedding Enquiry!* 💍
    
*Name:* ${form.name}
*Email:* ${form.email}
*Phone:* ${form.phone || 'Not provided'}
*Wedding Date:* ${form.weddingDate}
*Venue:* ${form.venue || 'Not decided'}
*Type:* ${form.weddingType || 'Not specified'}

*Message:* ${form.message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // IMPORTANT: Replace this with your actual WhatsApp number including country code (no '+' or spaces)
    // For India, it starts with 91. Example: 919876543210
    const whatsappNumber = "919876543210"; 
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // 2. Small delay for animation UX
    await new Promise((res) => setTimeout(res, 1200));

    // 3. Set Success UI and open WhatsApp
    setStatus("success");
    window.open(whatsappURL, "_blank");
  };

  const reset = () => {
    setForm({ name: "", email: "", phone: "", weddingDate: "", venue: "", weddingType: "", message: "" });
    setStatus("idle");
  };

  // --- Animation Variants ---
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#fffdfa]">
      
      {/* ── LEFT PANEL (Contact Info) ── */}
      <div className="md:w-5/12 relative bg-[#1a1a1a] text-white flex flex-col justify-center px-10 lg:px-16 py-24 pt-32 overflow-hidden">
        {/* Background Grain/Texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://images.unsplash.com/photo-1604017015995-738e82b248bd?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center mix-blend-overlay" />
        
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="relative z-10">
          <motion.p variants={fadeUp} className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-6">
            Let&apos;s Connect
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-heading text-5xl lg:text-7xl leading-tight mb-6">
            Get in <span className="italic font-light">Touch</span>
          </motion.h1>
          
          <motion.div variants={fadeUp} className="w-16 h-px bg-[#c9a84c] mb-10" />
          
          <motion.p variants={fadeUp} className="font-body text-white/60 text-sm leading-relaxed mb-12 max-w-sm">
            Let&apos;s make your special day into a lifetime memory. Fill in the form and you will be redirected to WhatsApp to chat directly with me.
          </motion.p>

          <motion.ul variants={staggerContainer} className="space-y-6">
            {[
              { icon: Mail, text: "dibakar@dibakarphotography.com", href: "mailto:dibakar@dibakarphotography.com" },
              { icon: Phone, text: "+91 98765 43210", href: "tel:+919876543210" },
              { icon: Instagram, text: "@dibakar.photography", href: "https://instagram.com" },
            ].map((item, i) => (
              <motion.li key={i} variants={fadeUp}>
                <a href={item.href} target={item.href.includes("http") ? "_blank" : "_self"} rel="noreferrer" className="group flex items-center gap-4 text-white/60 hover:text-white text-sm font-body transition-all duration-300 w-fit">
                  <span className="p-3 border border-white/10 rounded-full group-hover:border-[#c9a84c] group-hover:bg-[#c9a84c]/10 transition-all">
                    <item.icon size={16} className="text-[#c9a84c]" />
                  </span>
                  <span className="relative overflow-hidden">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">{item.text}</span>
                    <span className="block absolute inset-0 transition-transform duration-300 translate-y-full text-[#c9a84c] group-hover:translate-y-0">{item.text}</span>
                  </span>
                </a>
              </motion.li>
            ))}
            <motion.li variants={fadeUp} className="flex items-center gap-4 text-white/40 text-xs tracking-wide uppercase font-body mt-8 pt-8 border-t border-white/10">
              <MapPin size={16} className="text-[#c9a84c]" />
              Agartala, Tripura · Available Worldwide
            </motion.li>
          </motion.ul>
        </motion.div>
      </div>

      {/* ── RIGHT PANEL (Interactive Form) ── */}
      <div className="md:w-7/12 flex items-center justify-center px-8 md:px-14 lg:px-24 py-24 pt-32">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center max-w-sm"
            >
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              >
                <CheckCircle size={64} className="text-[#c9a84c] mx-auto mb-6" />
              </motion.div>
              <h2 className="font-heading text-5xl mb-4 italic">Redirecting...</h2>
              <p className="font-body text-black/60 text-sm leading-relaxed mb-8">
                WhatsApp is opening. If it doesn&apos;t open automatically, please click below.
              </p>
              <button onClick={reset} className="text-[0.65rem] tracking-[3px] uppercase text-[#c9a84c] border-b border-[#c9a84c] pb-1 hover:text-black transition-colors">
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="form"
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="w-full max-w-xl"
            >
              <motion.p variants={fadeUp} className="text-[0.65rem] tracking-[5px] uppercase font-body text-[#c9a84c] mb-4">
                Wedding Enquiry
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl mb-10">
                Tell Me About <br/><span className="italic text-[#c9a84c]">Your Day</span>
              </motion.h2>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div variants={fadeUp} className="relative group">
                    <input name="name" value={form.name} onChange={handleChange} required placeholder=" " className="block w-full bg-transparent border-b border-black/20 py-3 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors peer" />
                    <label className="absolute left-0 top-3 text-[0.65rem] tracking-[2px] uppercase font-body text-black/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-[0.55rem] peer-focus:text-[#c9a84c] peer-valid:-top-4 peer-valid:text-[0.55rem]">Your Name *</label>
                  </motion.div>

                  <motion.div variants={fadeUp} className="relative group">
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder=" " className="block w-full bg-transparent border-b border-black/20 py-3 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors peer" />
                    <label className="absolute left-0 top-3 text-[0.65rem] tracking-[2px] uppercase font-body text-black/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-[0.55rem] peer-focus:text-[#c9a84c] peer-valid:-top-4 peer-valid:text-[0.55rem]">Email Address *</label>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div variants={fadeUp} className="relative group">
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder=" " className="block w-full bg-transparent border-b border-black/20 py-3 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors peer" />
                    <label className="absolute left-0 top-3 text-[0.65rem] tracking-[2px] uppercase font-body text-black/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-[0.55rem] peer-focus:text-[#c9a84c] peer-valid:-top-4 peer-valid:text-[0.55rem]">Phone Number</label>
                  </motion.div>

                  <motion.div variants={fadeUp} className="relative group">
                     {/* For date inputs, standard labels are usually better as the placeholder doesn't behave like text */}
                    <label className="block text-[0.55rem] tracking-[2px] uppercase font-body text-black/40 mb-1">Wedding Date *</label>
                    <input name="weddingDate" type="date" value={form.weddingDate} onChange={handleChange} required className="block w-full bg-transparent border-b border-black/20 py-2 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors" />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div variants={fadeUp} className="relative group">
                    <input name="venue" value={form.venue} onChange={handleChange} placeholder=" " className="block w-full bg-transparent border-b border-black/20 py-3 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors peer" />
                    <label className="absolute left-0 top-3 text-[0.65rem] tracking-[2px] uppercase font-body text-black/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-[0.55rem] peer-focus:text-[#c9a84c] peer-valid:-top-4 peer-valid:text-[0.55rem]">Venue / Location</label>
                  </motion.div>

                  <motion.div variants={fadeUp} className="relative group">
                    <label className="block text-[0.55rem] tracking-[2px] uppercase font-body text-black/40 mb-1">Wedding Type</label>
                    <select name="weddingType" value={form.weddingType} onChange={handleChange} className="block w-full bg-transparent border-b border-black/20 py-2 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors cursor-pointer">
                      <option value="">Select type...</option>
                      <option>Hindu Wedding</option>
                      <option>Sikh Wedding</option>
                      <option>Gujarati Wedding</option>
                      <option>Asian / Mixed</option>
                      <option>English Wedding</option>
                      <option>Destination Wedding</option>
                    </select>
                  </motion.div>
                </div>

                <motion.div variants={fadeUp} className="relative group pt-4">
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={4} placeholder="Tell me about your vision..." className="block w-full bg-transparent border-b border-black/20 py-3 text-sm font-body text-black focus:outline-none focus:border-[#c9a84c] transition-colors resize-none peer placeholder-transparent" />
                  <label className="absolute left-0 top-3 text-[0.65rem] tracking-[2px] uppercase font-body text-black/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-[0.55rem] peer-focus:text-[#c9a84c] peer-valid:-top-4 peer-valid:text-[0.55rem]">Your Message *</label>
                </motion.div>

                <motion.button 
                  variants={fadeUp}
                  type="submit" 
                  disabled={status === "loading"} 
                  className="group relative w-full overflow-hidden border border-[#c9a84c] text-[#c9a84c] py-5 uppercase tracking-[3px] text-[0.7rem] transition-all duration-500 hover:text-white mt-8"
                >
                  <span className="absolute top-0 left-[-100%] w-full h-full bg-[#c9a84c] transition-all duration-500 group-hover:left-0 -z-10" />
                  <span className="flex items-center justify-center gap-3">
                    {status === "loading" ? (
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>Chat on WhatsApp <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </span>
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}