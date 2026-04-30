"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mode, MODE_CONFIG, COLORS, INCLUDES, PRICE } from "@/lib/data";
import clsx from "clsx";

interface CartPanelProps {
  mode: Mode;
}

export default function CartPanel({ mode }: CartPanelProps) {
  const [selectedColor, setSelectedColor] = useState(
    mode === "mood" ? "sage" : "black"
  );
  const [qty, setQty] = useState(1);

  const config      = MODE_CONFIG[mode];
  const activeColor = COLORS.find((c) => c.id === selectedColor)!;
  const total       = PRICE * qty;

  // Value mode extras
  const dailySavings  = 4.8;
  const breakEvenDays = Math.ceil(PRICE / dailySavings);
  const yearOneSavings = Math.round(dailySavings * 365 * qty - PRICE * qty);

  return (
    <div className="cart-panel w-[360px]">

      {/* ── Product image — crossfades on color change ── */}
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-cream mb-5">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedColor}
            src={activeColor.img}
            alt={activeColor.label}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>
      </div>

      {/* ── Name + Price ── */}
      <h2 className="font-serif text-[1.75rem] mb-1">Aura</h2>
      <div className="text-[1.5rem] font-extrabold mb-1">
        ${total.toLocaleString()}
      </div>
      <div className="flex items-center gap-2 mb-5">
        <span className="stars-sm">★★★★★</span>
        <span className="text-[0.8rem] text-ink-tertiary">4.8 · 2,146 reviews</span>
      </div>

      {/* Value mode savings badge */}
      {mode === "value" && (
        <div className="flex items-center justify-center px-3 py-2 mb-4
                        bg-sage/10 rounded-lg text-sage text-[0.8rem] font-bold">
          Pays for itself in ~{breakEvenDays} days ✓
        </div>
      )}

      <div className="h-px bg-cream-dark my-5" />

      {/* ── Finish selector ── */}
      <div className="section-label mb-3">Finish</div>
      <div className="flex gap-3 mb-2">
        {COLORS.map((c) => (
          <button
            key={c.id}
            title={c.label}
            onClick={() => setSelectedColor(c.id)}
            className={clsx(
              "w-7 h-7 rounded-full border-2 transition-all duration-200",
              selectedColor === c.id
                ? "border-ink shadow-[0_0_0_2px_white,0_0_0_4px_#0C0B0A]"
                : "border-transparent hover:scale-110"
            )}
            style={{ background: c.hex }}
          />
        ))}
      </div>
      <div className="text-[0.85rem] font-semibold mb-1">{activeColor.label}</div>

      {/* Color accent bar for mood mode */}
      {mode === "mood" && (
        <div
          className="h-[3px] rounded-full mt-1 mb-1 w-40 transition-all duration-500"
          style={{
            background: `linear-gradient(90deg, ${activeColor.hex}, ${activeColor.hex}44)`,
          }}
        />
      )}

      <div className="h-px bg-cream-dark my-5" />

      {/* ── Quantity ── */}
      <div className="section-label mb-3">Quantity</div>
      <div className="qty-row">
        <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
        <span className="qty-num">{qty}</span>
        <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <div className="h-px bg-cream-dark my-5" />

      {/* ── Includes ── */}
      <div className="section-label mb-3">Includes</div>
      <div className="flex flex-col gap-2 mb-1">
        {INCLUDES.map((item) => (
          <div key={item} className="flex items-center gap-2 text-[0.8rem] text-ink-secondary">
            <svg
              className="w-[13px] h-[13px] shrink-0"
              viewBox="0 0 24 24" fill="none"
              stroke={mode === "value" ? "#4A7055" : mode === "mood" ? "#9A6A38" : "#4A7055"}
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {item}
          </div>
        ))}
      </div>

      {/* ── Value savings estimate ── */}
      {mode === "value" && (
        <>
          <div className="h-px bg-cream-dark my-5" />
          <div className="bg-cream rounded-xl p-4">
            <div className="section-label mb-3">Your savings estimate</div>
            <div className="flex justify-between text-[0.85rem] mb-2">
              <span className="text-ink-tertiary">Break-even day</span>
              <span className="font-bold">~{breakEvenDays * qty} days</span>
            </div>
            <div className="flex justify-between text-[0.85rem]">
              <span className="text-ink-tertiary">Year 1 net savings</span>
              <span className="font-bold text-sage">${yearOneSavings.toLocaleString()}</span>
            </div>
          </div>
        </>
      )}

      <div className="h-px bg-cream-dark my-5" />

      {/* ── Total ── */}
      <div className="flex justify-between items-baseline mb-5">
        <span className="text-[0.85rem] font-semibold text-ink-tertiary">Total</span>
        <span className="text-[1.5rem] font-extrabold">${total.toLocaleString()}</span>
      </div>

      {/* ── CTA ── */}
      <button className={`btn-atc-${mode} mb-3`}>{config.cta}</button>

      <button className="w-full py-[0.85rem] bg-transparent text-ink rounded-2xl
                         border-[1.5px] border-cream-dark font-semibold text-[0.88rem]
                         cursor-pointer hover:border-ink transition-colors duration-200 mb-4">
        Save to wishlist
      </button>

      {/* ── Perks ── */}
      <div className="flex flex-col gap-2">
        {[
          "Free shipping, 2–3 business days",
          "60-day free returns",
          "2-year full warranty",
        ].map((perk) => (
          <div key={perk} className="flex items-center gap-2 text-[0.8rem] text-ink-tertiary">
            <svg className="w-[14px] h-[14px] shrink-0" viewBox="0 0 24 24" fill="none"
                 stroke="#4A7055" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {perk}
          </div>
        ))}
      </div>
    </div>
  );
}
