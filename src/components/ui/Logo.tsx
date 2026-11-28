import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  withText?: boolean;
  light?: boolean;
}

const sizeMap = {
  sm: { box: 'h-8 w-8', icon: 18, text: 'text-base' },
  md: { box: 'h-10 w-10', icon: 22, text: 'text-lg' },
  lg: { box: 'h-12 w-12', icon: 26, text: 'text-xl' },
};

export default function Logo({ size = 'md', withText = true, light = false }: LogoProps) {
  const s = sizeMap[size];
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <div
        className={`${s.box} flex items-center justify-center rounded-xl bg-gradient-primary shadow-glow`}
      >
        <Compass size={s.icon} className="text-white" />
      </div>
      {withText && (
        <span
          className={`font-display ${s.text} font-bold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}
        >
          Career<span className="text-primary-600">Compass</span>
        </span>
      )}
    </Link>
  );
}
