"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) {
      setTimeout(() => setVisible(true), 1500);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookies-accepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-primary/98 backdrop-blur-sm border-t border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-white/70 text-sm font-body leading-relaxed max-w-2xl">
          We use cookies to personalise your experience and analyse traffic.
          By continuing to browse, you agree to our{" "}
          <a href="/privacy" className="text-gold underline underline-offset-2 hover:text-gold-light transition-colors">
            cookie policy
          </a>
          .
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={accept}
            className="btn-gold text-xs"
          >
            Accept All
          </button>
          <button
            onClick={() => setVisible(false)}
            className="text-white/40 hover:text-white/80 transition-colors"
            aria-label="Dismiss"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
