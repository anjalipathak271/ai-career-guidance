interface CircularScoreProps {
  score: number; // 0-100
  size?: number;
  label?: string;
  sublabel?: string;
}

// A circular progress ring built with SVG. Used for career match scores and
// readiness indicators.
export default function CircularScore({
  score,
  size = 120,
  label = 'Match Score',
  sublabel,
}: CircularScoreProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const color =
    clamped >= 75 ? '#10b981' : clamped >= 50 ? '#8b5cf6' : clamped >= 30 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.9s ease-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold text-navy-900">{clamped}</span>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">/ 100</span>
        </div>
      </div>
      {label && <span className="mt-2 text-sm font-semibold text-navy-800">{label}</span>}
      {sublabel && <span className="text-xs text-slate-500">{sublabel}</span>}
    </div>
  );
}
