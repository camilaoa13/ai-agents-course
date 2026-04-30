import { SPECS } from "@/lib/data";

const ICONS: Record<string, React.ReactNode> = {
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A38" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  thermo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A38" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
    </svg>
  ),
  gauge: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A38" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <path d="M12 2a10 10 0 1 0 10 10"/><circle cx="19" cy="5" r="3"/>
    </svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A38" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    </svg>
  ),
  droplet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A38" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="M8 17l4 4 4-4"/>
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#9A6A38" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    </svg>
  ),
};

export default function SpecGrid() {
  return (
    <div className="grid grid-cols-3 gap-px bg-cream-dark border border-cream-dark rounded-2xl overflow-hidden">
      {SPECS.map((spec) => (
        <div key={spec.key} className="spec-cell">
          <div className="w-[38px] h-[38px] bg-cream rounded-[9px] flex items-center justify-center shrink-0">
            {ICONS[spec.icon]}
          </div>
          <div>
            <div className="text-[0.68rem] font-bold tracking-[0.12em] uppercase text-ink-tertiary mb-1">
              {spec.key}
            </div>
            <div className="font-serif text-[1.25rem] text-ink leading-tight">
              {spec.value}
            </div>
            <div className="text-[0.76rem] text-ink-tertiary mt-0.5">{spec.note}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
