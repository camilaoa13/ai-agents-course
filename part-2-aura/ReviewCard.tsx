interface ReviewCardProps {
  name: string;
  role: string;
  stars: number;
  date: string;
  title: string;
  body: string;
  highlight?: boolean;
  accentColor?: string;
}

export default function ReviewCard({
  name, role, stars, date, title, body, highlight, accentColor = "#4A7055"
}: ReviewCardProps) {
  return (
    <div
      className={`rounded-2xl p-6 border transition-shadow duration-200 hover:shadow-card ${
        highlight
          ? "bg-cream border-l-[3px] border-l-sage border-cream-dark"
          : "bg-white border-cream-dark"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="stars">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</span>
        <span className="text-[0.75rem] text-ink-tertiary">{date}</span>
      </div>
      <div className="font-bold text-[0.95rem] mb-2">{title}</div>
      <div className="text-[0.88rem] text-ink-secondary leading-relaxed mb-3">{body}</div>
      <div className="text-[0.75rem] text-ink-tertiary font-semibold">
        — {name}
        <span className="ml-2 font-semibold" style={{ color: accentColor }}>✓ {role}</span>
      </div>
    </div>
  );
}
