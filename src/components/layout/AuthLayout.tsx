import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles, TrendingUp, Target } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import type { ReactNode } from 'react';

// Split-screen auth shell: brand panel on the left, form on the right.
export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 overflow-hidden bg-gradient-navy lg:flex lg:flex-col">
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-primary-500/30 blur-3xl" aria-hidden />
        <div className="absolute -left-16 bottom-20 h-72 w-72 rounded-full bg-navy-400/20 blur-3xl" aria-hidden />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo light />
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              <Sparkles size={14} /> AI-Powered Career Guidance
            </div>
            <h2 className="font-display text-3xl font-bold leading-snug text-white">
              Discover the tech career you\'re meant for.
            </h2>
            <p className="mt-4 max-w-md text-navy-200">
              Get matched to the right career path, see exactly what skills you need, and follow a
              personalized roadmap to get there.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { icon: Target, text: 'Skill gap analysis with priority recommendations' },
                { icon: TrendingUp, text: 'Personalized learning roadmaps with progress tracking' },
                { icon: CheckCircle2, text: '7 in-demand tech career paths to explore' },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.text} className="flex items-center gap-3 text-sm text-navy-100">
                    <Icon size={18} className="text-primary-300" />
                    {f.text}
                  </div>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-navy-300">© {new Date().getFullYear()} CareerCompass. A college major project.</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col items-center justify-center px-4 py-8 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy-950">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function AuthFooter({ text, linkText, to }: { text: string; linkText: string; to: string }) {
  return (
    <p className="mt-6 text-center text-sm text-slate-600">
      {text}{' '}
      <Link to={to} className="font-semibold text-primary-600 hover:text-primary-700">
        {linkText}
      </Link>
    </p>
  );
}
