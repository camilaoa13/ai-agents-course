export default function ReviewSummary() {
  const bars = [
    { star: "5★", pct: 78 },
    { star: "4★", pct: 15 },
    { star: "3★", pct: 5  },
    { star: "2★", pct: 1  },
    { star: "1★", pct: 1  },
  ];

  return (
    <div className="flex items-center gap-10 p-7 bg-cream rounded-2xl mb-7">
      <div className="shrink-0">
        <div className="font-serif text-[3.5rem] leading-none">4.8</div>
        <div className="text-[#C8921A] text-base tracking-[0.04em] mb-1">★★★★★</div>
        <div className="text-[0.82rem] text-ink-tertiary">2,146 reviews</div>
      </div>
      <div className="flex-1 flex flex-col gap-1.5">
        {bars.map((b) => (
          <div key={b.star} className="flex items-center gap-3 text-[0.76rem] text-ink-tertiary">
            <span className="w-5">{b.star}</span>
            <div className="flex-1 h-[5px] bg-cream-dark rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C8921A] rounded-full"
                style={{ width: `${b.pct}%` }}
              />
            </div>
            <span className="w-8 text-right">{b.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
