"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import CartPanel from "@/components/CartPanel";
import ReviewCard from "@/components/ReviewCard";
import { REVIEWS } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;
const stagger = { container: { animate: { transition: { staggerChildren: 0.08 } } } };
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function MoodPage() {
  return (
    <>
      <Nav />

      {/* ── HERO ROW ── */}
      <div className="border-b border-cream-dark pt-[60px]">
        <div className="max-w-content mx-auto px-10 py-16">
          <span className="section-label block mb-4">Aesthetics & Ritual</span>
          <h1 className="font-serif text-[clamp(2.4rem,4vw,3.75rem)] leading-[1.06]
                          tracking-[-0.02em] max-w-[560px] mb-4">
            Your morning, <em>elevated.</em>
          </h1>
          <p className="text-ink-tertiary max-w-[480px] leading-[1.7]">
            Beautiful enough to leave out. Simple enough to love every day.
            Four finishes, one ritual.
          </p>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-content mx-auto px-10 py-16 grid grid-cols-[1fr_360px] gap-14 items-start">

        <motion.div
          variants={stagger.container}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-18"
        >

          {/* Wide lifestyle image */}
          <motion.div variants={fadeUp}>
            <div className="w-full aspect-[21/9] rounded-[20px] overflow-hidden bg-cream-mid">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=82&auto=format&fit=crop"
                alt="Coffee lifestyle"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Photo gallery */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">The ritual</span></div>
            <div className="grid grid-cols-[1.4fr_1fr_1fr] grid-rows-2 gap-5">
              {/* Tall left */}
              <div className="row-span-2 rounded-[14px] overflow-hidden bg-cream">
                <img
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=700&q=80&auto=format&fit=crop"
                  alt="Morning coffee" className="w-full h-full object-cover"
                />
              </div>
              {[
                "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=500&q=80&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&q=80&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80&auto=format&fit=crop",
              ].map((src, i) => (
                <div key={i} className="aspect-square rounded-[14px] overflow-hidden bg-cream-mid">
                  <img src={src} alt="Coffee moment" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.section>

          {/* Features */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">Simple by design</span></div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { img:"https://images.unsplash.com/photo-1620360289409-2f5477e94385?w=700&q=80&auto=format&fit=crop", title:"Ready before you are", desc:"25 seconds from cold to brewing. No preheat rituals, no waiting. Just espresso when you want it." },
                { img:"https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=700&q=80&auto=format&fit=crop",  title:"Minimal by design",   desc:"One dial, soft-touch surface, stainless accents. Designed to look beautiful sitting on your counter." },
              ].map((f) => (
                <div key={f.title} className="card overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={f.img} alt={f.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-[1.2rem] mb-2">{f.title}</h3>
                    <p className="text-[0.88rem] text-ink-secondary leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Reviews */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">What people are saying</span></div>
            <div className="grid grid-cols-2 gap-5">
              {REVIEWS.mood.map((r) => (
                <ReviewCard key={r.name} {...r} accentColor="#9A6A38" />
              ))}
            </div>
          </motion.section>

        </motion.div>

        {/* Cart Panel */}
        <CartPanel mode="mood" />

      </div>

      <footer className="border-t border-cream-dark px-10 py-7 flex items-center justify-between bg-white">
        <span className="font-sans font-black text-base tracking-[-0.04em] lowercase opacity-35">aura</span>
        <div className="flex gap-8">
          {["Specs","Warranty","Returns"].map((l) => (
            <a key={l} href="#" className="text-[0.82rem] font-medium text-ink-tertiary opacity-50 no-underline hover:opacity-100 transition-opacity">{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}
