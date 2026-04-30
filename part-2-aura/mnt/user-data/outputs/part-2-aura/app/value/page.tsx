"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import CartPanel from "@/components/CartPanel";
import ReviewCard from "@/components/ReviewCard";
import ReviewSummary from "@/components/ReviewSummary";
import { REVIEWS, INCLUDES } from "@/lib/data";

const EASE = [0.16, 1, 0.3, 1] as const;
const stagger = { container: { animate: { transition: { staggerChildren: 0.08 } } } };
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export default function ValuePage() {
  return (
    <>
      <Nav />

      {/* ── HERO ROW ── */}
      <div className="border-b border-cream-dark pt-[60px]">
        <div className="max-w-content mx-auto px-10 py-16">
          <span className="section-label block mb-4">Long-term Value</span>
          <h1 className="font-serif text-[clamp(2.4rem,4vw,3.75rem)] leading-[1.06]
                          tracking-[-0.02em] max-w-[560px] mb-4">
            The last coffee <em>purchase you'll need.</em>
          </h1>
          <p className="text-ink-tertiary max-w-[480px] leading-[1.7]">
            At $499 upfront, Aura pays for itself in under 2 months.
            Here's the math — no fluff, no luxury language.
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

          {/* Hero images */}
          <motion.div variants={fadeUp} className="grid grid-cols-[3fr_2fr] gap-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-cream-mid">
              <img
                src="https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=900&q=82&auto=format&fit=crop"
                alt="Aura espresso machine"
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

          {/* Cost calc + includes */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">The honest math</span></div>
            <div className="grid grid-cols-2 gap-8 items-start">
              {/* Calc card */}
              <div className="rounded-[20px] p-10 text-white"
                   style={{ background: "linear-gradient(145deg, #4A7055, #2E5238)" }}>
                <div className="text-[0.67rem] font-bold tracking-[0.2em] uppercase opacity-50 mb-7">
                  Cost breakdown
                </div>
                {[
                  ["Daily café latte","$5.50"],
                  ["Home brew cost","~$0.70"],
                  ["Daily savings","$4.80"],
                  ["Monthly savings","$144"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between items-baseline py-3 border-b border-white/10 last:border-0">
                    <span className="text-[0.9rem] opacity-70">{label}</span>
                    <span className="font-serif text-[1.4rem]">{val}</span>
                  </div>
                ))}
                <div className="mt-6 bg-white/12 rounded-2xl p-6 text-center">
                  <div className="font-serif text-[5rem] leading-none">45</div>
                  <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase opacity-45 mt-1">
                    Days to break even
                  </div>
                </div>
              </div>

              {/* Includes */}
              <div>
                <h3 className="font-serif text-[1.5rem] mb-2">Everything in the box</h3>
                <p className="text-ink-tertiary mb-6">No hidden extras. Aura arrives complete.</p>
                <div className="flex flex-col gap-2">
                  {INCLUDES.map((item) => (
                    <div key={item} className="flex items-center gap-3 px-4 py-3 bg-cream rounded-xl text-[0.92rem]">
                      <svg className="w-[14px] h-[14px] shrink-0" viewBox="0 0 24 24" fill="none"
                           stroke="#4A7055" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          {/* Guarantee cards */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">Why it's worth it</span></div>
            <div className="grid grid-cols-3 gap-5">
              {[
                { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>, title:"2-Year Warranty",   desc:"Parts and labor covered. Most machines carry 1 year — Aura covers 2, no questions asked." },
                { icon: <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>, title:"60-Day Returns",   desc:"Full refund, free return shipping. No questions, no hassle." },
                { icon: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>, title:"10,000+ Cycles",   desc:"Die-cast aluminum. Tested beyond a decade of daily use." },
              ].map((g) => (
                <div key={g.title} className="card p-7 text-center hover:bg-cream">
                  <div className="w-11 h-11 bg-sage/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                    <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none"
                         stroke="#4A7055" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      {g.icon}
                    </svg>
                  </div>
                  <h3 className="font-serif text-[1.1rem] mb-2">{g.title}</h3>
                  <p className="text-[0.85rem] text-ink-secondary leading-relaxed">{g.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Reviews */}
          <motion.section variants={fadeUp}>
            <div className="sdiv"><span className="section-label">What buyers say</span></div>
            <ReviewSummary />
            <div className="grid grid-cols-2 gap-5">
              {/* Highlight */}
              <ReviewCard
                {...REVIEWS.value[0]}
                highlight
                accentColor="#4A7055"
              />
              {REVIEWS.value.slice(1).map((r) => (
                <ReviewCard key={r.name} {...r} accentColor="#4A7055" />
              ))}
            </div>
          </motion.section>

        </motion.div>

        {/* Cart Panel */}
        <CartPanel mode="value" />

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
