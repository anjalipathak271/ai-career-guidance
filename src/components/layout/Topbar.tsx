import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface TopbarProps {
  onMenuClick: () => void;
  title: string;
  subtitle?: string;
}

export default function Topbar({ onMenuClick, title, subtitle }: TopbarProps) {
  const { user } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md lg:px-8">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-base font-bold text-navy-900 lg:text-lg">{title}</h1>
        {subtitle && <p className="hidden truncate text-xs text-slate-500 sm:block">{subtitle}</p>}
      </div>

      <div className="hidden md:block">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                navigate(`/careers?q=${encodeURIComponent(query.trim())}`);
              }
            }}
            placeholder="Search careers, skills..."
            className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-navy-900 placeholder:text-slate-400 transition-all focus:w-72 focus:border-primary-400 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:outline-none"
          />
        </div>
      </div>

      <button className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100">
        <Bell size={20} />
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary-500" />
      </button>

      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-white cursor-pointer"
        title={user.name}
      >
        {user.name?.charAt(0).toUpperCase() ?? 'S'}
      </div>
    </header>
  );
}
