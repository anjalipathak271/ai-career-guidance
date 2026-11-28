import { useNavigate } from 'react-router-dom';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import {
  Target, Zap, TrendingUp, AlertTriangle, ArrowRight,
  CheckCircle2, XCircle, Sparkles, ChevronRight,
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import CircularScore from '@/components/ui/CircularScore';
import CareerIcon from '@/components/ui/CareerIcon';
import { useApp } from '@/context/AppContext';
import { careers, computeCareerMatch, getCareerById } from '@/data/sampleData';

export default function SkillGapPage() {
  const { user } = useApp();
  const navigate = useNavigate();

  const targetCareer = (user.targetCareerId ? getCareerById(user.targetCareerId) : undefined) ?? careers[0];
  const match = computeCareerMatch(user.skills, targetCareer);

  // Build radar data: compare student's level vs the target proficiency (80)
  // for each required skill.
  const userSkillMap = new Map(user.skills.map((s) => [s.name, s.level]));
  const radarData = targetCareer.requiredSkills.map((req) => ({
    skill: req.name.length > 12 ? req.name.slice(0, 10) + '…' : req.name,
    you: userSkillMap.get(req.name) ?? 0,
    required: 80,
  }));

  const priorityLabels = ['Critical', 'High', 'Medium', 'Low'];

  return (
    <DashboardLayout
      title="Skill Gap Analysis"
      subtitle={`Your skills vs. ${targetCareer.title} requirements`}
    >
      {/* Banner */}
      <div className="mb-6 flex items-center gap-2 rounded-xl border border-primary-100 bg-primary-50/60 px-4 py-3">
        <Sparkles size={16} className="text-primary-600" />
        <p className="text-sm text-primary-800">
          <span className="font-semibold">Demo analysis</span> — scores are computed with a transparent
          heuristic, not a trained ML model. The Flask prediction API will replace this.
        </p>
      </div>

      {/* Top: readiness + radar */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Readiness card */}
        <Card className="flex flex-col items-center justify-center text-center">
          <CircularScore score={match.score} label="Overall Readiness" sublabel={targetCareer.title} size={140} />
          <div className="mt-5 w-full space-y-2 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Skills matched</span>
              <span className="font-bold text-emerald-600">{match.matched.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Skills missing</span>
              <span className="font-bold text-amber-600">{match.missing.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Total required</span>
              <span className="font-bold text-navy-900">{targetCareer.requiredSkills.length}</span>
            </div>
          </div>
          <Button size="sm" variant="secondary" className="mt-4 w-full" onClick={() => navigate('/roadmap')}>
            View Learning Roadmap <ArrowRight size={14} />
          </Button>
        </Card>

        {/* Radar chart */}
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-navy-900">Skill Comparison Radar</h3>
              <p className="text-xs text-slate-500">Your proficiency vs. required level (80%)</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary-500" /> You</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /> Required</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={340}>
            <RadarChart data={radarData} outerRadius="75%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#475569' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} stroke="#e2e8f0" />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}
                labelStyle={{ fontWeight: 600 }}
              />
              <Radar name="Required" dataKey="required" stroke="#cbd5e1" fill="#cbd5e1" fillOpacity={0.3} />
              <Radar name="You" dataKey="you" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Skill proficiency bars */}
      <Card className="mt-6">
        <h3 className="mb-1 font-display text-lg font-bold text-navy-900">Skill Proficiency Breakdown</h3>
        <p className="mb-4 text-xs text-slate-500">
          Your current level vs. the 80% target for {targetCareer.title}
        </p>
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {targetCareer.requiredSkills.map((req) => {
            const have = userSkillMap.get(req.name) ?? 0;
            const isMatched = have >= 50;
            return (
              <div key={req.name}>
                <div className="mb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isMatched ? (
                      <CheckCircle2 size={14} className="text-emerald-500" />
                    ) : (
                      <XCircle size={14} className="text-amber-500" />
                    )}
                    <span className="text-sm font-semibold text-navy-800">{req.name}</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-1 w-1 rounded-full ${i < req.importance ? 'bg-primary-500' : 'bg-slate-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${isMatched ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {have}%
                  </span>
                </div>
                <ProgressBar value={have} showValue={false} size="sm" color={isMatched ? 'success' : 'warning'} />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Priority recommendations */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-primary-600" />
            <h3 className="font-display text-lg font-bold text-navy-900">Priority Skill Recommendations</h3>
          </div>
          <p className="mb-4 text-xs text-slate-500">
            Missing skills ordered by career importance, then by gap size.
          </p>
          {match.missing.length === 0 ? (
            <div className="rounded-xl bg-emerald-50 p-6 text-center">
              <CheckCircle2 size={32} className="mx-auto text-emerald-500" />
              <p className="mt-2 font-semibold text-emerald-800">No skill gaps — you\'re ready for this career!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {match.missing.map((m, i) => {
                const priorityIdx = i < match.missing.length / 4 ? 0 : i < match.missing.length / 2 ? 1 : i < (match.missing.length * 3) / 4 ? 2 : 3;
                const tone = (['error', 'warning', 'navy', 'slate'] as const)[priorityIdx];
                return (
                  <div key={m.name} className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-sm font-bold text-primary-700">
                      {i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-navy-900">{m.name}</span>
                        <Badge tone={tone}>{priorityLabels[priorityIdx]}</Badge>
                      </div>
                      <div className="mt-2">
                        <ProgressBar
                          value={userSkillMap.get(m.name) ?? 0}
                          showValue={false}
                          size="sm"
                          color="warning"
                        />
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-xs text-slate-400">Gap</p>
                      <p className="font-display text-lg font-bold text-amber-600">-{m.gap}%</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Career comparison sidebar */}
        <Card>
          <div className="flex items-center gap-2">
            <Target size={18} className="text-primary-600" />
            <h3 className="font-display text-lg font-bold text-navy-900">Compare Other Careers</h3>
          </div>
          <p className="mb-4 text-xs text-slate-500">Readiness scores across all paths.</p>
          <div className="space-y-2.5">
            {careers
              .map((c) => ({ career: c, m: computeCareerMatch(user.skills, c) }))
              .sort((a, b) => b.m.score - a.m.score)
              .map(({ career, m }) => (
                <button
                  key={career.id}
                  onClick={() => navigate(`/careers/${career.id}`)}
                  className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all hover:border-primary-200 hover:bg-primary-50/50 ${
                    career.id === targetCareer.id ? 'border-primary-300 bg-primary-50/60' : 'border-slate-200'
                  }`}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-50 text-navy-600 group-hover:bg-gradient-primary group-hover:text-white">
                    <CareerIcon name={career.icon} size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-navy-900">{career.title}</p>
                    <ProgressBar value={m.score} showValue={false} size="sm" />
                  </div>
                  <span className="text-sm font-bold text-primary-600">{m.score}%</span>
                  <ChevronRight size={14} className="text-slate-300 group-hover:text-primary-500" />
                </button>
              ))}
          </div>
        </Card>
      </div>

      {/* Summary stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-navy-900">{match.matched.length}</p>
            <p className="text-xs text-slate-500">Skills you already have</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-navy-900">{match.missing.length}</p>
            <p className="text-xs text-slate-500">Skills to develop</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-navy-900">{match.score}%</p>
            <p className="text-xs text-slate-500">Overall readiness</p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
