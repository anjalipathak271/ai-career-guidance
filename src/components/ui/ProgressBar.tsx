interface ProgressBarProps {
  value: number; // 0-100
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'navy' | 'success' | 'warning';
}

const sizeClass = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
};

const colorClass = {
  primary: 'bg-gradient-primary',
  navy: 'bg-gradient-navy',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
};

export default function ProgressBar({
  value,
  label,
  showValue = true,
  size = 'md',
  color = 'primary',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between">
          {label && <span className="text-xs font-semibold text-navy-700">{label}</span>}
          {showValue && <span className="text-xs font-bold text-navy-900">{clamped}%</span>}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${sizeClass[size]}`}>
        <div
          className={`h-full rounded-full ${colorClass[color]} transition-all duration-700 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
