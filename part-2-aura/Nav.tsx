"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mode, MODE_CONFIG, MODES } from "@/lib/data";
import clsx from "clsx";

export default function Nav() {
  const pathname = usePathname();
  const isHome   = pathname === "/";

  const currentMode = MODES.find((m) => pathname === `/${m}`) ?? null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between
                    px-10 bg-white/95 backdrop-blur-xl border-b border-cream-dark">

      {/* Logo — always links home */}
      <Link
        href="/"
        className="font-sans font-black text-[1.45rem] tracking-[-0.04em] text-ink
                   lowercase no-underline hover:opacity-80 transition-opacity"
      >
        aura
      </Link>

      {/* Right side — only show mode switcher on product pages */}
      {!isHome && (
        <div className="flex items-center gap-6">
          {/* Mode switcher pill */}
          <div className="flex items-center gap-1 bg-cream rounded-full p-1">
            {MODES.map((mode) => {
              const active = currentMode === mode;
              return (
                <Link
                  key={mode}
                  href={`/${mode}`}
                  className={clsx(
                    "px-[0.85rem] py-[0.35rem] rounded-full text-[0.75rem] font-semibold",
                    "transition-all duration-250 no-underline",
                    active
                      ? "bg-white text-ink shadow-sm"
                      : "bg-transparent text-ink-tertiary hover:text-ink"
                  )}
                >
                  {MODE_CONFIG[mode].nav}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
