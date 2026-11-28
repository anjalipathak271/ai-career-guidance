import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Heart, Zap, Target, BookOpen,
  ArrowRight, ArrowLeft, Check, Plus, X, GraduationCap,
} from 'lucide-react';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useApp } from '@/context/AppContext';
import {
  interestOptions, skillCatalog, educationOptions, learningGoals, careers,
} from '@/data/sampleData';
import type { UserSkill } from '@/types';

const steps = [
  { label: 'Basic Info', icon: User },
  { label: 'Interests', icon: Heart },
  { label: 'Skills', icon: Zap },
  { label: 'Career Goals', icon: Target },
  { label: 'Learning Plan', icon: BookOpen },
];

interface OnboardingData {
  name: string;
  education: string;
  semester: number;
  interests: string[];
  skills: UserSkill[];
  targetCareerId: string;
  learningGoal: string;
  weeklyHours: number;
}

const proficiencyLabels = ['Beginner', 'Intermediate', 'Advanced'];

export default function OnboardingPage() {
  const { completeOnboarding } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    name: '',
    education: educationOptions[0],
    semester: 1,
    interests: [],
    skills: [],
    targetCareerId: careers[0].id,
    learningGoal: learningGoals[0],
    weeklyHours: 10,
  });

  const [selectedSkill, setSelectedSkill] = useState('');
  const [skillLevel, setSkillLevel] = useState(40);

  const canProceed = [
    data.name.trim().length > 0,
    data.interests.length > 0,
    data.skills.length > 0,
    !!data.targetCareerId,
    data.weeklyHours > 0,
  ][step];

  function addSkill() {
    if (!selectedSkill) return;
    if (data.skills.some((s) => s.name === selectedSkill)) return;
    setData((d) => ({ ...d, skills: [...d.skills, { name: selectedSkill, level: skillLevel }] }));
    setSelectedSkill('');
    setSkillLevel(40);
  }

  function removeSkill(name: string) {
    setData((d) => ({ ...d, skills: d.skills.filter((s) => s.name !== name) }));
  }

  function toggleInterest(interest: string) {
    setData((d) => ({
      ...d,
      interests: d.interests.includes(interest)
        ? d.interests.filter((i) => i !== interest)
        : [...d.interests, interest],
    }));
  }

  function next() {
    if (step < steps.length - 1) setStep((s) => s + 1);
    else {
      completeOnboarding({
        name: data.name,
        education: data.education,
        semester: data.semester,
        interests: data.interests,
        skills: data.skills,
        targetCareerId: data.targetCareerId,
        learningGoal: data.learningGoal,
        weeklyHours: data.weeklyHours,
      });
      navigate('/dashboard');
    }
  }

  function back() {
    if (step > 0) setStep((s) => s - 1);
  }

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-soft">
      <div className="mx-auto max-w-3xl px-4 py-8 lg:py-12">
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <span className="text-sm text-slate-500">Step {step + 1} of {steps.length}</span>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const done = i < step;
              const active = i === step;
              return (
                <div key={s.label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all ${
                      done
                        ? 'bg-emerald-500 text-white'
                        : active
                        ? 'bg-gradient-primary text-white shadow-glow'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {done ? <Check size={16} /> : <Icon size={16} />}
                  </div>
                  <span className={`text-[10px] font-semibold ${active || done ? 'text-navy-900' : 'text-slate-400'}`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step content */}
        <div className="card animate-fade-in p-6 lg:p-8">
          {step === 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-navy-900">Tell us about yourself</h2>
                  <p className="text-sm text-slate-500">Basic information to personalize your experience.</p>
                </div>
              </div>

              <div>
                <label className="label-text">Full Name</label>
                <input
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="input-field"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label-text">Education</label>
                  <select
                    value={data.education}
                    onChange={(e) => setData({ ...data, education: e.target.value })}
                    className="input-field"
                  >
                    {educationOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label-text">Current Semester</label>
                  <select
                    value={data.semester}
                    onChange={(e) => setData({ ...data, semester: Number(e.target.value) })}
                    className="input-field"
                  >
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>Semester {n}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">What are you interested in?</h2>
                <p className="text-sm text-slate-500">Select all areas that excite you. Choose at least one.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {interestOptions.map((interest) => {
                  const selected = data.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`flex items-center justify-between rounded-xl border p-4 text-left text-sm font-semibold transition-all ${
                        selected
                          ? 'border-primary-400 bg-primary-50 text-primary-700 ring-2 ring-primary-100'
                          : 'border-slate-200 bg-white text-navy-700 hover:border-primary-200 hover:bg-primary-50/50'
                      }`}
                    >
                      {interest}
                      {selected ? <Check size={18} className="text-primary-600" /> : <Plus size={18} className="text-slate-300" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">What are your technical skills?</h2>
                <p className="text-sm text-slate-500">Add skills you have and rate your proficiency. Add at least one.</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <select
                    value={selectedSkill}
                    onChange={(e) => setSelectedSkill(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select a skill...</option>
                    {skillCatalog
                      .filter((s) => !data.skills.some((us) => us.name === s))
                      .map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <Button variant="secondary" onClick={addSkill} disabled={!selectedSkill}>
                    <Plus size={16} /> Add
                  </Button>
                </div>
                {selectedSkill && (
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600">Proficiency: {proficiencyLabels[Math.floor(skillLevel / 34)] ?? 'Advanced'}</span>
                      <span className="text-xs font-bold text-navy-900">{skillLevel}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={10}
                      value={skillLevel}
                      onChange={(e) => setSkillLevel(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                )}
              </div>

              {data.skills.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Your skills ({data.skills.length})</p>
                  {data.skills.map((s) => (
                    <div key={s.name} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-navy-900">{s.name}</span>
                          <button onClick={() => removeSkill(s.name)} className="text-slate-400 hover:text-rose-500">
                            <X size={16} />
                          </button>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${s.level}%` }} />
                        </div>
                      </div>
                      <Badge tone="primary">{s.level}%</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">Which career are you aiming for?</h2>
                <p className="text-sm text-slate-500">Pick your primary target — you can change this later.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {careers.map((c) => {
                  const selected = data.targetCareerId === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setData({ ...data, targetCareerId: c.id })}
                      className={`rounded-xl border p-4 text-left transition-all ${
                        selected
                          ? 'border-primary-400 bg-primary-50 ring-2 ring-primary-100'
                          : 'border-slate-200 bg-white hover:border-primary-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-navy-900">{c.title}</span>
                        {selected && <Check size={16} className="text-primary-600" />}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{c.tagline}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <Badge tone="slate">{c.difficulty}</Badge>
                        <Badge tone="navy">{c.avgSalary}</Badge>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">Set your learning plan</h2>
                <p className="text-sm text-slate-500">Define your goal and how much time you can commit.</p>
              </div>

              <div>
                <label className="label-text">Primary Learning Goal</label>
                <select
                  value={data.learningGoal}
                  onChange={(e) => setData({ ...data, learningGoal: e.target.value })}
                  className="input-field"
                >
                  {learningGoals.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div>
                <label className="label-text">Weekly Study Hours: {data.weeklyHours} hrs/week</label>
                <input
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={data.weeklyHours}
                  onChange={(e) => setData({ ...data, weeklyHours: Number(e.target.value) })}
                  className="w-full accent-primary-600"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                  <span>2 hrs</span><span>15 hrs</span><span>30 hrs</span>
                </div>
              </div>

              <div className="rounded-xl bg-gradient-soft p-4">
                <p className="text-sm text-navy-800">
                  Based on your selections, we\'ll generate a <span className="font-semibold text-primary-700">personalized skill gap analysis</span> and
                  a <span className="font-semibold text-primary-700">step-by-step learning roadmap</span> for {careers.find((c) => c.id === data.targetCareerId)?.title}.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
            <Button variant="ghost" onClick={back} disabled={step === 0}>
              <ArrowLeft size={16} /> Back
            </Button>
            <Button onClick={next} disabled={!canProceed}>
              {step === steps.length - 1 ? <>Complete Onboarding <Check size={16} /></> : <>Continue <ArrowRight size={16} /></>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
