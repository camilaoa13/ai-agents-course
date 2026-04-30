"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import CartPanel from "@/components/CartPanel";
import SpecGrid from "@/components/SpecGrid";
import ReviewCard from "@/components/ReviewCard";
import ReviewSummary from "@/components/ReviewSummary";
import { REVIEWS } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;
const stagger = { container: { animate: { transition: { staggerChildren: 0.08 } } } };
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function PrecisionPage() {
  return (
    <>
      <Nav />

      {/* ── HERO ROW ── */}
      <div className="border-b border-cream-dark pt-[60px]">
        <div className="max-w-content mx-auto px-10 py-16">
          <span className="section-label block mb-4">Precision & Control</span>
          <h1 className="font-serif text-[clamp(2.4rem,4vw,3.75rem)] leading-[1.06]
                          tracking-[-0.02em] max-w-[560px] mb-4">
            Engineered for <em>serious extraction.</em>
          </h1>
          <p className="text-ink-tertiary max-w-[480px] leading-[1.7]">
            Every variable accounted for — pressure, temperature, flow.
            Built for those who know the difference.
          </p>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-content mx-auto px-10 py-16 grid grid-cols-[1fr_360px] gap-14 items-start">

        {/* ── CONTENT ── */}
        <motion.div
          variants={stagger.container}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-18"
        >

          {/* Product images */}
          <motion.div variants={fadeUp} className="grid grid-cols-[3fr_2fr] gap-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-cream-mid">
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900&q=82&auto=format&fit=crop"
                alt="Espresso extraction"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-5">
              {[
                "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&q=80&auto=format&fit=crop",
              ].map((src, i) => (
                <div key={i} className="flex-1 rounded-[14px] overflow-hidden bg-cream">
                  <img src={src} alt="Coffee detail" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Technical specs */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">Technical specifications</span></div>
            <p className="text-ink-secondary mb-8 max-w-[600px]">
              Built around a professional-grade 15-bar pump and PID controller —
              the same fundamentals found in machines costing 3× as much.
            </p>
            <SpecGrid />
          </motion.section>

          {/* Feature cards */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">What sets it apart</span></div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { img:"https://images.unsplash.com/photo-1620360289409-2f5477e94385?w=700&q=80&auto=format&fit=crop", title:"Precision extraction", desc:"PID temperature holds within ±1°C across the brew. Consistent pressure, clean extraction — every single pull." },
                { img:"https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=700&q=80&auto=format&fit=crop", title:"Steam wand control",   desc:"Professional milk texturing. Microfoam for latte art, full steam for cappuccinos and flat whites." },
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
            <div className="sdiv"><span className="section-label">Customer reviews</span></div>
            <ReviewSummary />
            <div className="grid grid-cols-2 gap-5">
              {REVIEWS.precision.map((r) => (
                <ReviewCard key={r.name} {...r} />
              ))}
            </div>
            {/* Dark pullout */}
            <div className="mt-5 bg-ink rounded-[20px] p-14 grid grid-cols-[auto_1fr] gap-20 items-center">
              <div>
                <div className="font-serif text-[5.5rem] leading-none text-white">4.8</div>
                <div className="text-[0.7rem] font-bold tracking-[0.14em] uppercase text-gold-light opacity-60 mt-1">
                  Average<br/>2,146 buyers
                </div>
              </div>
              <div>
                <p className="font-serif italic text-[1.4rem] text-white leading-[1.55]">
                  "Pulled my best shot ever on day one. Consistent pressure, clean extraction —
                  this is exactly what $499 should feel like."
                </p>
                <div className="text-[0.75rem] font-bold tracking-[0.1em] uppercase text-gold-light opacity-50 mt-3">
                  — Marco R., home barista · Verified buyer
                </div>
              </div>
            </div>
          </motion.section>

        </motion.div>

        {/* ── CART PANEL ── */}
        <CartPanel mode="precision" />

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
