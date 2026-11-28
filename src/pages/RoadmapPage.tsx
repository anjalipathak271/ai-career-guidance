import { useNavigate } from 'react-router-dom';
import {
  Map, CheckCircle2, Circle, Clock, BookOpen, Award,
  ArrowRight, Lock, Sparkles, TrendingUp,
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { useApp } from '@/context/AppContext';
import { getCareerById } from '@/data/sampleData';
import type { RoadmapModule, SkillLevel } from '@/types';

const levelConfig: Record<SkillLevel, { tone: 'success' | 'warning' | 'error'; color: string; bg: string }> = {
  Beginner: { tone: 'success', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  Intermediate: { tone: 'warning', color: 'text-amber-600', bg: 'bg-amber-50' },
  Advanced: { tone: 'error', color: 'text-rose-600', bg: 'bg-rose-50' },
};

export default function RoadmapPage() {
  const { user, roadmap, toggleRoadmapModule } = useApp();
  const navigate = useNavigate();

  const targetCareer = user.targetCareerId ? getCareerById(user.targetCareerId) : undefined;

  if (!roadmap || !targetCareer) {
    return (
      <DashboardLayout title="Learning Roadmap" subtitle="Your personalized learning plan">
        <Card className="text-center py-12">
          <Map size={40} className="mx-auto text-slate-300" />
          <h3 className="mt-4 font-display text-lg font-bold text-navy-900">No roadmap yet</h3>
          <p className="mt-2 text-sm text-slate-500">
            Select a target career to generate your personalized learning roadmap.
          </p>
          <Button className="mt-4" onClick={() => navigate('/careers')}>
            Explore Careers <ArrowRight size={14} />
          </Button>
        </Card>
      </DashboardLayout>
    );
  }

  const modules = roadmap.modules;
  const completed = modules.filter((m) => m.completed).length;
  const progress = modules.length ? Math.round((completed / modules.length) * 100) : 0;
  const totalHours = modules.reduce((sum, m) => sum + m.estimatedHours, 0);
  const completedHours = modules.filter((m) => m.completed).reduce((sum, m) => sum + m.estimatedHours, 0);

  // Group modules by level
  const levels: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
  const modulesByLevel = levels.reduce(
    (acc, level) => ({ ...acc, [level]: modules.filter((m) => m.level === level) }),
    {} as Record<SkillLevel, RoadmapModule[]>
  );

  return (
    <DashboardLayout
      title="Learning Roadmap"
      subtitle={`Personalized plan for ${targetCareer.title}`}
    >
      {/* Progress summary */}
      <Card className="mb-6 overflow-hidden">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-primary-600" />
              <Badge tone="primary">Demo Roadmap</Badge>
              <Badge tone="navy">{targetCareer.title}</Badge>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-navy-900">
              Your path to becoming a {targetCareer.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {modules.length} modules · {totalHours} estimated hours · {completed} completed
            </p>
            <div className="mt-4 max-w-md">
              <ProgressBar
                value={progress}
                label="Overall progress"
                color={progress >= 75 ? 'success' : 'primary'}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 lg:w-80">
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-emerald-600">{completed}</p>
              <p className="text-xs text-slate-500">Done</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-amber-600">{modules.length - completed}</p>
              <p className="text-xs text-slate-500">Remaining</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-primary-600">{completedHours}h</p>
              <p className="text-xs text-slate-500">Learned</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Roadmap modules by level */}
      <div className="space-y-8">
        {levels.map((level) => {
          const levelModules = modulesByLevel[level];
          if (levelModules.length === 0) return null;
          const cfg = levelConfig[level];
          const levelCompleted = levelModules.filter((m) => m.completed).length;

          return (
            <div key={level}>
              {/* Level header */}
              <div className="mb-4 flex items-center gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${cfg.bg} ${cfg.color}`}>
                  {level === 'Beginner' && <BookOpen size={16} />}
                  {level === 'Intermediate' && <TrendingUp size={16} />}
                  {level === 'Advanced' && <Award size={16} />}
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900">{level} Level</h3>
                <Badge tone={cfg.tone}>
                  {levelCompleted}/{levelModules.length} done
                </Badge>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              {/* Module timeline */}
              <div className="relative ml-4 space-y-4 border-l-2 border-slate-200 pl-6">
                {levelModules.map((mod, i) => {
                  const cfg = levelConfig[mod.level];
                  return (
                    <div key={mod.id} className="relative">
                      {/* Timeline dot */}
                      <div
                        className={`absolute -left-[31px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          mod.completed
                            ? 'border-emerald-500 bg-emerald-500'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {mod.completed ? (
                          <CheckCircle2 size={10} className="text-white" />
                        ) : (
                          <Circle size={8} className="text-slate-300" />
                        )}
                      </div>

                      <Card
                        hover
                        className={`transition-all ${mod.completed ? 'opacity-70' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className={`text-sm font-bold ${mod.completed ? 'text-slate-500 line-through' : 'text-navy-900'}`}>
                                {mod.title}
                              </h4>
                              <Badge tone={cfg.tone}>{mod.level}</Badge>
                            </div>
                            <p className="mt-1.5 text-sm text-slate-600">{mod.description}</p>

                            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                              <span className="flex items-center gap-1">
                                <Clock size={12} /> {mod.estimatedHours} hrs
                              </span>
                              <span className="flex items-center gap-1">
                                <BookOpen size={12} /> {mod.resources.length} resources
                              </span>
                              <span className="flex items-center gap-1">
                                <Award size={12} /> Project: {mod.project}
                              </span>
                            </div>

                            {/* Resources */}
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {mod.resources.map((r) => (
                                <span
                                  key={r}
                                  className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600"
                                >
                                  {r}
                                </span>
                              ))}
                            </div>
                          </div>

                          <Button
                            size="sm"
                            variant={mod.completed ? 'secondary' : 'primary'}
                            onClick={() => toggleRoadmapModule(mod.id)}
                            className="shrink-0"
                          >
                            {mod.completed ? (
                              <>Undo</>
                            ) : (
                              <><CheckCircle2 size={14} /> Mark Done</>
                            )}
                          </Button>
                        </div>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion celebration */}
      {progress === 100 && (
        <Card className="mt-8 border-emerald-200 bg-emerald-50 text-center">
          <Award size={40} className="mx-auto text-emerald-500" />
          <h3 className="mt-3 font-display text-xl font-bold text-emerald-900">Roadmap Complete!</h3>
          <p className="mt-1 text-sm text-emerald-700">
            You\'ve completed all modules for {targetCareer.title}. Time to build projects and apply your skills!
          </p>
          <Button className="mt-4" onClick={() => navigate('/skill-gap')}>
            Re-analyze Skill Gaps <ArrowRight size={14} />
          </Button>
        </Card>
      )}
    </DashboardLayout>
  );
}
