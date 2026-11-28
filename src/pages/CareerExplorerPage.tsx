import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, TrendingUp, ArrowRight, Filter, X } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import CareerIcon from '@/components/ui/CareerIcon';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { useApp } from '@/context/AppContext';
import { careers, computeCareerMatch } from '@/data/sampleData';

const difficultyOptions = ['All', 'Entry', 'Intermediate', 'Advanced'] as const;

export default function CareerExplorerPage() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [difficulty, setDifficulty] = useState<(typeof difficultyOptions)[number]>('All');
  const [sortBy, setSortBy] = useState<'match' | 'difficulty' | 'growth'>('match');

  const careersWithMatch = useMemo(
    () =>
      careers.map((c) => ({
        career: c,
        match: computeCareerMatch(user.skills, c),
      })),
    [user.skills]
  );

  const filtered = useMemo(() => {
    let list = careersWithMatch.filter(({ career }) => {
      const matchesQuery =
        !query ||
        career.title.toLowerCase().includes(query.toLowerCase()) ||
        career.requiredSkills.some((s) => s.name.toLowerCase().includes(query.toLowerCase()));
      const matchesDifficulty = difficulty === 'All' || career.difficulty === difficulty;
      return matchesQuery && matchesDifficulty;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'match') return b.match.score - a.match.score;
      if (sortBy === 'growth') return b.career.growthRate.localeCompare(a.career.growthRate);
      const order = { Entry: 0, Intermediate: 1, Advanced: 2 };
      return order[a.career.difficulty] - order[b.career.difficulty];
    });

    return list;
  }, [careersWithMatch, query, difficulty, sortBy]);

  return (
    <DashboardLayout title="Career Explorer" subtitle="Discover and compare tech career paths.">
      {/* Filters bar */}
      <Card className="mb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by career or skill..."
              className="input-field pl-10"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <div className="flex gap-1.5">
              {difficultyOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    difficulty === d
                      ? 'bg-gradient-primary text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="input-field w-auto"
          >
            <option value="match">Sort: Best Match</option>
            <option value="difficulty">Sort: Difficulty</option>
            <option value="growth">Sort: Growth Rate</option>
          </select>
        </div>
      </Card>

      <p className="mb-4 text-sm text-slate-500">
        Showing {filtered.length} career{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Career grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(({ career, match }) => (
          <Card key={career.id} hover className="flex flex-col">
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-white shadow-glow">
                <CareerIcon name={career.icon} size={24} />
              </div>
              <div className="text-right">
                <span className="font-display text-2xl font-bold text-primary-600">{match.score}%</span>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">match</p>
              </div>
            </div>

            <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{career.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{career.tagline}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="slate">{career.difficulty}</Badge>
              <Badge tone="navy">{career.avgSalary}</Badge>
              <Badge tone="success" icon={<TrendingUp size={12} />}>{career.growthRate}</Badge>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Top skills ({match.matched.length}/{career.requiredSkills.length} matched)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {career.requiredSkills.slice(0, 5).map((s) => {
                  const has = match.matched.includes(s.name);
                  return (
                    <span
                      key={s.name}
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        has ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {s.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <ProgressBar label="Skill match" value={match.score} color={match.score >= 60 ? 'primary' : 'warning'} />
            </div>

            <Button
              variant="secondary"
              className="mt-4 w-full"
              onClick={() => navigate(`/careers/${career.id}`)}
            >
              View Details <ArrowRight size={14} />
            </Button>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="mt-6 text-center">
          <p className="text-slate-500">No careers match your filters. Try adjusting your search.</p>
        </Card>
      )}
    </DashboardLayout>
  );
}
