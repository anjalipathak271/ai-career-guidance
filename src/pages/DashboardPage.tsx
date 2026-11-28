import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  ArrowRight, Target, Zap, BookOpen, TrendingUp, CheckCircle2,
  Clock, Sparkles, Award, ChevronRight,
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import CircularScore from '@/components/ui/CircularScore';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import CareerIcon from '@/components/ui/CareerIcon';
import Button from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import {
  careers, computeCareerMatch, courseRecommendations, weeklyActivity, getCareerById,
} from '@/data/sampleData';

export default function DashboardPage() {
  const { user, roadmap } = useApp();
  const navigate = useNavigate();

  const targetCareer = (user.targetCareerId ? getCareerById(user.targetCareerId) : undefined) ?? careers[0];
  const match = computeCareerMatch(user.skills, targetCareer);

  const topCareers = careers
    .map((c) => ({ career: c, match: computeCareerMatch(user.skills, c) }))
    .sort((a, b) => b.match.score - a.match.score)
    .slice(0, 3);

  const totalSkills = user.skills.length;
  const avgProficiency = Math.round(
    user.skills.reduce((sum, s) => sum + s.level, 0) / (totalSkills || 1)
  );

  const roadmapModules = roadmap?.modules ?? [];
  const completedModules = roadmapModules.filter((m) => m.completed).length;
  const roadmapProgress = roadmapModules.length
    ? Math.round((completedModules / roadmapModules.length) * 100)
    : 0;

  const weeklyHoursTotal = weeklyActivity.reduce((sum, d) => sum + d.hours, 0);

  const topCourses = [...courseRecommendations]
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  return (
    <DashboardLayout
      title={`Welcome back, ${user.name?.split(' ')[0] ?? 'Student'}!`}
      subtitle="Here's your career guidance overview."
    >
      {/* Quick stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card hover className="lg:col-span-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Career Match</p>
              <p className="mt-1 font-display text-3xl font-bold text-navy-900">{match.score}%</p>
              <p className="mt-1 text-xs text-slate-500">{targetCareer.title}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
              <Target size={20} />
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Skills Tracked</p>
              <p className="mt-1 font-display text-3xl font-bold text-navy-900">{totalSkills}</p>
              <p className="mt-1 text-xs text-slate-500">Avg {avgProficiency}% proficiency</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-600">
              <Zap size={20} />
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Skill Gaps</p>
              <p className="mt-1 font-display text-3xl font-bold text-navy-900">{match.missing.length}</p>
              <p className="mt-1 text-xs text-slate-500">To close for {targetCareer.title}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <TrendingUp size={20} />
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Roadmap Progress</p>
              <p className="mt-1 font-display text-3xl font-bold text-navy-900">{roadmapProgress}%</p>
              <p className="mt-1 text-xs text-slate-500">{completedModules}/{roadmapModules.length} modules</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BookOpen size={20} />
            </div>
          </div>
        </Card>
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Left: career match + skills */}
        <div className="space-y-6 lg:col-span-2">
          {/* Career match hero */}
          <Card>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <CircularScore score={match.score} label="Career Readiness" sublabel={targetCareer.title} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge tone="primary" icon={<Sparkles size={12} />}>Demo Recommendation</Badge>
                  <Badge tone="navy">{targetCareer.difficulty}</Badge>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-navy-900">{targetCareer.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{targetCareer.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => navigate(`/careers/${targetCareer.id}`)}>
                    View Details <ArrowRight size={14} />
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => navigate('/skill-gap')}>
                    Skill Gap Analysis
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Skills overview */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-navy-900">Your Skills Overview</h3>
              <Button size="sm" variant="ghost" onClick={() => navigate('/profile')}>
                Manage <ChevronRight size={14} />
              </Button>
            </div>
            <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {user.skills.map((s) => (
                <ProgressBar key={s.name} label={s.name} value={s.level} />
              ))}
            </div>
          </Card>

          {/* Weekly activity chart */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-navy-900">Weekly Learning Activity</h3>
                <p className="text-xs text-slate-500">{weeklyHoursTotal} hours this week</p>
              </div>
              <Badge tone="success" icon={<CheckCircle2 size={12} />}>On track</Badge>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyActivity} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}
                  labelStyle={{ fontWeight: 600, color: '#1e293b' }}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  fill="url(#colorHours)"
                  dot={{ fill: '#8b5cf6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Right: recommended careers + courses + quick actions */}
        <div className="space-y-6">
          {/* Top career matches */}
          <Card>
            <h3 className="mb-4 font-display text-lg font-bold text-navy-900">Top Career Matches</h3>
            <div className="space-y-3">
              {topCareers.map(({ career, match: m }, i) => (
                <button
                  key={career.id}
                  onClick={() => navigate(`/careers/${career.id}`)}
                  className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition-all hover:border-primary-200 hover:bg-primary-50/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-600 group-hover:bg-gradient-primary group-hover:text-white">
                    <CareerIcon name={career.icon} size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy-900">{career.title}</p>
                    <ProgressBar value={m.score} showValue={false} size="sm" />
                  </div>
                  <div className="text-right">
                    <span className="font-display text-lg font-bold text-primary-600">{m.score}%</span>
                    {i === 0 && <Award size={14} className="ml-1 text-amber-500" />}
                  </div>
                </button>
              ))}
            </div>
            <Button size="sm" variant="secondary" className="mt-4 w-full" onClick={() => navigate('/careers')}>
              Explore All Careers
            </Button>
          </Card>

          {/* Skill gap summary */}
          <Card>
            <h3 className="mb-3 font-display text-lg font-bold text-navy-900">Skill Gaps to Close</h3>
            {match.missing.length === 0 ? (
              <p className="text-sm text-slate-500">No gaps detected — you\'re ready!</p>
            ) : (
              <div className="space-y-2.5">
                {match.missing.slice(0, 4).map((m) => (
                  <div key={m.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-navy-800">{m.name}</span>
                      <Badge tone="warning">Gap {m.gap}%</Badge>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-1.5 w-1.5 rounded-full ${i < m.importance ? 'bg-primary-500' : 'bg-slate-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Button size="sm" variant="ghost" className="mt-3 w-full" onClick={() => navigate('/skill-gap')}>
              Full Analysis <ChevronRight size={14} />
            </Button>
          </Card>

          {/* Recommended courses */}
          <Card>
            <h3 className="mb-4 font-display text-lg font-bold text-navy-900">Recommended Courses</h3>
            <div className="space-y-3">
              {topCourses.map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-200 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-navy-900">{c.title}</p>
                      <p className="text-xs text-slate-500">{c.provider} · {c.duration}</p>
                    </div>
                    <Badge tone="primary">{c.matchScore}%</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick actions */}
          <Card className="bg-gradient-navy text-white">
            <h3 className="font-display text-lg font-bold">Quick Actions</h3>
            <div className="mt-3 space-y-2">
              <button
                onClick={() => navigate('/roadmap')}
                className="flex w-full items-center justify-between rounded-xl bg-white/10 p-3 text-sm font-semibold transition-colors hover:bg-white/20"
              >
                <span className="flex items-center gap-2"><BookOpen size={16} /> View Roadmap</span>
                <ChevronRight size={16} />
              </button>
              <button
                onClick={() => navigate('/careers')}
                className="flex w-full items-center justify-between rounded-xl bg-white/10 p-3 text-sm font-semibold transition-colors hover:bg-white/20"
              >
                <span className="flex items-center gap-2"><Target size={16} /> Explore Careers</span>
                <ChevronRight size={16} />
              </button>
              <button
                onClick={() => navigate('/profile')}
                className="flex w-full items-center justify-between rounded-xl bg-white/10 p-3 text-sm font-semibold transition-colors hover:bg-white/20"
              >
                <span className="flex items-center gap-2"><Clock size={16} /> Update Profile</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
