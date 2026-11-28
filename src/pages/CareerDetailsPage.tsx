import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, TrendingUp, CheckCircle2, XCircle, ExternalLink,
  Wrench, BookOpen, Target, Award, Briefcase, Zap,
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import CircularScore from '@/components/ui/CircularScore';
import CareerIcon from '@/components/ui/CareerIcon';
import { useApp } from '@/context/AppContext';
import { getCareerById, computeCareerMatch } from '@/data/sampleData';

export default function CareerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { user, setTargetCareer } = useApp();
  const navigate = useNavigate();

  const career = id ? getCareerById(id) : undefined;

  if (!career) {
    return (
      <DashboardLayout title="Career Not Found">
        <Card className="text-center">
          <p className="text-slate-600">We couldn\'t find that career.</p>
          <Button variant="secondary" className="mt-4" onClick={() => navigate('/careers')}>
            <ArrowLeft size={16} /> Back to Career Explorer
          </Button>
        </Card>
      </DashboardLayout>
    );
  }

  const match = computeCareerMatch(user.skills, career);
  const isTarget = user.targetCareerId === career.id;

  const userSkillMap = new Map(user.skills.map((s) => [s.name, s.level]));

  return (
    <DashboardLayout title={career.title} subtitle={career.tagline}>
      <Link
        to="/careers"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy-900"
      >
        <ArrowLeft size={16} /> Back to Career Explorer
      </Link>

      {/* Hero */}
      <Card className="mb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-glow">
            <CareerIcon name={career.icon} size={32} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-navy-900">{career.title}</h1>
              {isTarget && <Badge tone="success" icon={<Target size={12} />}>Your target</Badge>}
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{career.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="slate" icon={<Briefcase size={12} />}>{career.difficulty}</Badge>
              <Badge tone="navy">{career.avgSalary}</Badge>
              <Badge tone="success" icon={<TrendingUp size={12} />}>{career.growthRate}</Badge>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <CircularScore score={match.score} label="Readiness" size={100} />
            {!isTarget && (
              <Button size="sm" onClick={() => setTargetCareer(career.id)}>
                Set as Target
              </Button>
            )}
            {isTarget && (
              <Button size="sm" variant="secondary" onClick={() => navigate('/roadmap')}>
                View Roadmap
              </Button>
            )}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: skills + tools */}
        <div className="space-y-6 lg:col-span-2">
          {/* Required skills breakdown */}
          <Card>
            <h3 className="mb-1 font-display text-lg font-bold text-navy-900">Required Skills Analysis</h3>
            <p className="mb-4 text-xs text-slate-500">
              {match.matched.length} of {career.requiredSkills.length} skills matched
            </p>
            <div className="space-y-3">
              {career.requiredSkills.map((req) => {
                const have = userSkillMap.get(req.name) ?? 0;
                const isMatched = have >= 50;
                return (
                  <div key={req.name} className="flex items-center gap-3">
                    <div className="w-36 shrink-0">
                      <span className="text-sm font-semibold text-navy-800">{req.name}</span>
                      <div className="mt-0.5 flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={`h-1 w-1.5 rounded-full ${i < req.importance ? 'bg-primary-500' : 'bg-slate-200'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex-1">
                      <ProgressBar value={have} showValue={false} size="sm" color={isMatched ? 'success' : 'warning'} />
                    </div>
                    <div className="flex w-16 items-center justify-end gap-1">
                      {isMatched ? (
                        <CheckCircle2 size={16} className="text-emerald-500" />
                      ) : (
                        <XCircle size={16} className="text-amber-500" />
                      )}
                      <span className="text-xs font-bold text-navy-900">{have}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Tools & technologies */}
          <Card>
            <div className="flex items-center gap-2">
              <Wrench size={18} className="text-primary-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Tools & Technologies</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {career.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-navy-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </Card>

          {/* Suggested projects */}
          <Card>
            <div className="flex items-center gap-2">
              <Award size={18} className="text-primary-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Suggested Projects</h3>
            </div>
            <div className="mt-4 space-y-3">
              {career.suggestedProjects.map((p) => (
                <div key={p.title} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-navy-900">{p.title}</h4>
                    <Badge
                      tone={p.difficulty === 'Beginner' ? 'success' : p.difficulty === 'Intermediate' ? 'warning' : 'error'}
                    >
                      {p.difficulty}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.skills.map((s) => (
                      <span key={s} className="rounded-md bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: matched/missing + resources */}
        <div className="space-y-6">
          {/* Matched skills */}
          <Card>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <h3 className="font-display text-base font-bold text-navy-900">Skills You Have</h3>
            </div>
            <div className="mt-3 space-y-2">
              {match.matched.length === 0 ? (
                <p className="text-sm text-slate-500">No matching skills yet. Start learning!</p>
              ) : (
                match.matched.map((s) => {
                  const lvl = userSkillMap.get(s) ?? 0;
                  return (
                    <div key={s} className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2">
                      <span className="text-sm font-semibold text-emerald-800">{s}</span>
                      <span className="text-xs font-bold text-emerald-600">{lvl}%</span>
                    </div>
                  );
                })
              )}
            </div>
          </Card>

          {/* Missing skills */}
          <Card>
            <div className="flex items-center gap-2">
              <Zap size={18} className="text-amber-500" />
              <h3 className="font-display text-base font-bold text-navy-900">Missing Skills</h3>
            </div>
            <div className="mt-3 space-y-2">
              {match.missing.length === 0 ? (
                <p className="text-sm text-slate-500">No gaps — you\'re fully ready!</p>
              ) : (
                match.missing.map((m) => (
                  <div key={m.name} className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2">
                    <span className="text-sm font-semibold text-amber-800">{m.name}</span>
                    <span className="text-xs font-bold text-amber-600">-{m.gap}%</span>
                  </div>
                ))
              )}
            </div>
            {match.missing.length > 0 && (
              <Button size="sm" variant="secondary" className="mt-3 w-full" onClick={() => navigate('/skill-gap')}>
                View Skill Gap Analysis
              </Button>
            )}
          </Card>

          {/* Learning resources */}
          <Card>
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-primary-600" />
              <h3 className="font-display text-base font-bold text-navy-900">Learning Resources</h3>
            </div>
            <div className="mt-3 space-y-2.5">
              {career.resources.map((r) => (
                <a
                  key={r.title}
                  href={r.url}
                  className="group flex items-start justify-between gap-2 rounded-xl border border-slate-200 p-3 transition-all hover:border-primary-200 hover:bg-primary-50/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy-900">{r.title}</p>
                    <p className="text-xs text-slate-500">
                      <Badge tone="slate" className="mr-1.5">{r.type}</Badge>
                      {r.provider} · {r.duration}
                    </p>
                  </div>
                  <ExternalLink size={14} className="mt-0.5 shrink-0 text-slate-400 group-hover:text-primary-600" />
                </a>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
