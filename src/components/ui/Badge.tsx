import type { ReactNode } from 'react';

type Tone = 'primary' | 'navy' | 'success' | 'warning' | 'error' | 'slate';

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
  className?: string;
}

const toneClass: Record<Tone, string> = {
  primary: 'bg-primary-50 text-primary-700 border-primary-200',
  navy: 'bg-navy-50 text-navy-700 border-navy-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-rose-50 text-rose-700 border-rose-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function Badge({ children, tone = 'slate', icon, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${toneClass[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
