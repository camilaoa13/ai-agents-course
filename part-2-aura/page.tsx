"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "@/components/Nav";
import { Mode, MODE_CONFIG } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function HomePage() {
  const router = useRouter();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [dropOpen, setDropOpen]             = useState(false);
  const [selected, setSelected]             = useState<string | null>(null);

  async function pickMode(mode: Mode) {
    setSelected(MODE_CONFIG[mode].cta);
    setDropOpen(false);
    await new Promise((r) => setTimeout(r, 280));
    setShowOnboarding(false);
    router.push(`/${mode}`);
  }

  return (
    <>
      <Nav />

      {/* ── ONBOARDING OVERLAY ── */}
      <AnimatePresence>
        {showOnboarding && (
          <motion.div
            className="fixed inset-0 z-[500] bg-white flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <button
              onClick={() => setShowOnboarding(false)}
              className="absolute top-6 right-8 bg-transparent border-0 text-ink-tertiary
                         text-xl opacity-40 hover:opacity-100 transition-opacity cursor-pointer p-2"
            >
              ✕
            </button>

            <div className="w-[min(480px,90vw)] text-center">
              <motion.div
                className="section-label mb-8 block"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.45, ease: EASE }}
              >
                aura · personalize your experience
              </motion.div>

              <motion.h1
                className="font-serif text-[clamp(2.5rem,6vw,4rem)] leading-[1.05] tracking-[-0.02em] mb-4"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.55, ease: EASE }}
              >
                What are you<br />looking for?
              </motion.h1>

              <motion.p
                className="text-ink-tertiary leading-relaxed mb-12"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.5, ease: EASE }}
              >
                Choose what matters most in your perfect cup.
              </motion.p>

              {/* Dropdown */}
              <motion.div
                className="relative text-left"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5, ease: EASE }}
              >
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  className={`w-full flex items-center justify-between px-5 py-4 bg-white
                              border-[1.5px] border-cream-dark rounded-2xl cursor-pointer
                              font-sans text-base font-medium transition-all duration-200
                              hover:border-ink
                              ${selected ? "text-ink" : "text-ink-tertiary"}
                              ${dropOpen ? "rounded-b-none border-ink" : ""}`}
                >
                  <span>{selected ?? "Select your path…"}</span>
                  <motion.svg
                    animate={{ rotate: dropOpen ? 180 : 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="w-[18px] h-[18px] shrink-0"
                    viewBox="0 0 24 24" fill="none"
                    stroke="#8C8078" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </button>

                <AnimatePresence>
                  {dropOpen && (
                    <motion.div
                      className="absolute top-full left-0 right-0 bg-white
                                 border-[1.5px] border-ink border-t-0
                                 rounded-b-2xl overflow-hidden z-10"
                      initial={{ opacity: 0, scaleY: 0.88, y: -8 }}
                      animate={{ opacity: 1, scaleY: 1, y: 0 }}
                      exit={{ opacity: 0, scaleY: 0.94 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      style={{ transformOrigin: "top" }}
                    >
                      {(
                        [
                          { mode: "precision" as Mode, title: "I'm a coffee nerd",           sub: "I care about pressure, control, and café-level results." },
                          { mode: "mood"      as Mode, title: "I want a beautiful ritual",    sub: "I'm here for the taste, the mood, and the countertop moment." },
                          { mode: "value"     as Mode, title: "I care about lasting quality", sub: "I want something worth the investment, every morning." },
                        ]
                      ).map((opt, i) => (
                        <button
                          key={opt.mode}
                          onClick={() => pickMode(opt.mode)}
                          className={`w-full flex items-start gap-4 px-5 py-4 text-left
                                      bg-white border-0 cursor-pointer
                                      hover:bg-cream transition-colors duration-150
                                      ${i > 0 ? "border-t border-cream-dark" : ""}`}
                        >
                          <div className="flex-1">
                            <div className="font-bold text-[0.95rem] text-ink mb-1">{opt.title}</div>
                            <div className="text-[0.81rem] text-ink-tertiary leading-snug">{opt.sub}</div>
                          </div>
                          <svg className="w-4 h-4 shrink-0 mt-0.5 opacity-25 group-hover:opacity-100"
                               viewBox="0 0 24 24" fill="none" stroke="#8C8078"
                               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                          </svg>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO ── */}
      <section className="min-h-svh pt-[60px] grid grid-cols-2 bg-white">

        {/* Left */}
        <div className="flex flex-col justify-center px-10 py-20 pr-14">
          <div className="flex items-center gap-3 mb-8 opacity-0 animate-fade-up-1">
            <div className="w-6 h-px bg-gold-light" />
            <span className="section-label">Premium Espresso Machine</span>
          </div>

          <h1 className="font-serif text-[clamp(2.8rem,4.5vw,4.5rem)] leading-[1.05]
                          tracking-[-0.02em] mb-5 max-w-[480px] opacity-0 animate-fade-up-2">
            Café quality, <em>on your counter.</em>
          </h1>

          <p className="text-[1.05rem] text-ink-secondary leading-[1.75] mb-10
                        max-w-[420px] opacity-0 animate-fade-up-3">
            Aura is a compact espresso machine for coffee lovers who want
            café-quality results without the complexity.
          </p>

          <div className="flex gap-10 mb-12 pb-10 border-b border-cream-dark opacity-0 animate-fade-up-4">
            {[["4.8★","2,146 reviews"],["25s","Heat-up time"],["15 bar","Pump pressure"]].map(([n,l]) => (
              <div key={n}>
                <div className="font-serif text-[2rem] leading-none">{n}</div>
                <div className="text-[0.8rem] text-ink-tertiary mt-1 font-semibold">{l}</div>
              </div>
            ))}
          </div>

          <div className="opacity-0 animate-fade-up-5">
            <button
              onClick={() => setShowOnboarding(true)}
              className="btn-primary"
            >
              Explore Aura
              <svg className="w-[14px] h-[14px]" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Right — hero image */}
        <div className="relative overflow-hidden bg-cream">
          <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent z-10 w-24 pointer-events-none" />
          <img
            src="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=1200&q=88&auto=format&fit=crop"
            alt="Aura Espresso Machine"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-8 right-8 z-20 bg-white/96 border border-cream-dark
                          rounded-xl px-5 py-3 backdrop-blur-sm">
            <div className="font-serif text-[2rem] leading-none">$499</div>
            <div className="text-[0.7rem] text-ink-tertiary mt-1">Free shipping · 2-year warranty</div>
          </div>
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-cream-dark px-10 py-7 flex items-center justify-between bg-white">
        <span className="font-sans font-black text-base tracking-[-0.04em] lowercase opacity-35">aura</span>
        <div className="flex gap-8">
          {["Specs","Warranty","Returns"].map((l) => (
            <a key={l} href="#" className="text-[0.82rem] font-medium text-ink-tertiary
                                           opacity-50 no-underline hover:opacity-100 transition-opacity">{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}
