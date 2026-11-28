import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, GraduationCap, Target, Clock, Zap,
  Save, X, Plus, Check, Edit3, Heart, BookOpen, AlertCircle,
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { useApp } from '@/context/AppContext';
import {
  educationOptions, interestOptions, learningGoals, skillCatalog, careers, getCareerById,
} from '@/data/sampleData';
import type { UserSkill } from '@/types';

export default function ProfilePage() {
  const { user, updateUser, resetProgress } = useApp();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // Editable draft state
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [education, setEducation] = useState(user.education);
  const [semester, setSemester] = useState(user.semester);
  const [interests, setInterests] = useState<string[]>(user.interests);
  const [targetCareerId, setTargetCareerId] = useState(user.targetCareerId ?? careers[0].id);
  const [learningGoal, setLearningGoal] = useState(user.learningGoal);
  const [weeklyHours, setWeeklyHours] = useState(user.weeklyHours);
  const [skills, setSkills] = useState<UserSkill[]>(user.skills);

  const [newSkill, setNewSkill] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(40);

  const targetCareer = getCareerById(targetCareerId);

  function toggleInterest(i: string) {
    setInterests((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  }

  function addSkill() {
    if (!newSkill || skills.some((s) => s.name === newSkill)) return;
    setSkills((prev) => [...prev, { name: newSkill, level: newSkillLevel }]);
    setNewSkill('');
    setNewSkillLevel(40);
  }

  function removeSkill(s: string) {
    setSkills((prev) => prev.filter((x) => x.name !== s));
  }

  function updateSkillLevel(s: string, level: number) {
    setSkills((prev) => prev.map((x) => (x.name === s ? { ...x, level } : x)));
  }

  function handleSave() {
    updateUser({
      name,
      email,
      education,
      semester,
      interests,
      targetCareerId,
      learningGoal,
      weeklyHours,
      skills,
    });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function handleCancel() {
    setName(user.name);
    setEmail(user.email);
    setEducation(user.education);
    setSemester(user.semester);
    setInterests(user.interests);
    setTargetCareerId(user.targetCareerId ?? careers[0].id);
    setLearningGoal(user.learningGoal);
    setWeeklyHours(user.weeklyHours);
    setSkills(user.skills);
    setEditing(false);
  }

  return (
    <DashboardLayout title="Profile & Settings" subtitle="Manage your information and preferences">
      {/* Save banner */}
      {saved && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 animate-fade-in">
          <Check size={16} className="text-emerald-600" />
          <p className="text-sm font-semibold text-emerald-800">Profile saved successfully!</p>
        </div>
      )}

      {/* Action bar */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {editing ? 'Edit mode — changes apply when you save.' : 'View or edit your profile details.'}
        </p>
        <div className="flex gap-2">
          {editing ? (
            <>
              <Button variant="ghost" onClick={handleCancel}>
                <X size={16} /> Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save size={16} /> Save Changes
              </Button>
            </>
          ) : (
            <Button variant="secondary" onClick={() => setEditing(true)}>
              <Edit3 size={16} /> Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column: profile card + education */}
        <div className="space-y-6">
          {/* Profile card */}
          <Card>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-primary font-display text-3xl font-bold text-white shadow-glow">
                {(name || 'S').charAt(0).toUpperCase()}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                {editing ? name : user.name || 'Student'}
              </h3>
              <p className="text-sm text-slate-500">{editing ? email : user.email || 'No email'}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {interests.slice(0, 3).map((i) => (
                  <Badge key={i} tone="primary">{i}</Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Quick stats */}
          <Card>
            <h4 className="mb-3 font-display text-sm font-bold text-navy-900">At a Glance</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500"><Zap size={14} /> Skills tracked</span>
                <span className="font-bold text-navy-900">{user.skills.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500"><Target size={14} /> Target career</span>
                <span className="font-bold text-navy-900">{targetCareer?.title ?? 'Not set'}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500"><Clock size={14} /> Weekly hours</span>
                <span className="font-bold text-navy-900">{user.weeklyHours} hrs</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-500"><Heart size={14} /> Interests</span>
                <span className="font-bold text-navy-900">{user.interests.length}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right column: editable sections */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic info */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <User size={18} className="text-primary-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Basic Information</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!editing}
                  className="input-field disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>
              <div>
                <label className="label-text">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!editing}
                    className="input-field pl-10 disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              </div>
              <div>
                <label className="label-text">Education</label>
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  disabled={!editing}
                  className="input-field disabled:bg-slate-50 disabled:text-slate-600"
                >
                  {educationOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="label-text">Semester</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  disabled={!editing}
                  className="input-field disabled:bg-slate-50 disabled:text-slate-600"
                >
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>Semester {n}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>

          {/* Interests */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Heart size={18} className="text-primary-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Interests</h3>
            </div>
            {editing ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {interestOptions.map((i) => {
                  const selected = interests.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => toggleInterest(i)}
                      className={`flex items-center justify-between rounded-lg border p-3 text-left text-sm font-semibold transition-all ${
                        selected ? 'border-primary-400 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600 hover:border-primary-200'
                      }`}
                    >
                      {i}
                      {selected && <Check size={16} className="text-primary-600" />}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {user.interests.length === 0 ? (
                  <p className="text-sm text-slate-500">No interests selected.</p>
                ) : (
                  user.interests.map((i) => <Badge key={i} tone="primary">{i}</Badge>)
                )}
              </div>
            )}
          </Card>

          {/* Skills */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Zap size={18} className="text-primary-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Technical Skills</h3>
            </div>

            {editing && (
              <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <select
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select a skill to add...</option>
                    {skillCatalog
                      .filter((s) => !skills.some((us) => us.name === s))
                      .map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <Button variant="secondary" onClick={addSkill} disabled={!newSkill}>
                    <Plus size={16} /> Add
                  </Button>
                </div>
                {newSkill && (
                  <div className="mt-3">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600">Proficiency</span>
                      <span className="text-xs font-bold text-navy-900">{newSkillLevel}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={10}
                      value={newSkillLevel}
                      onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                      className="w-full accent-primary-600"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="space-y-3">
              {skills.length === 0 ? (
                <p className="text-sm text-slate-500">No skills added yet.</p>
              ) : (
                skills.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <span className="w-32 shrink-0 text-sm font-semibold text-navy-800">{s.name}</span>
                    {editing ? (
                      <input
                        type="range"
                        min={10}
                        max={100}
                        step={5}
                        value={s.level}
                        onChange={(e) => updateSkillLevel(s.name, Number(e.target.value))}
                        className="flex-1 accent-primary-600"
                      />
                    ) : (
                      <div className="flex-1">
                        <ProgressBar value={s.level} showValue={false} size="sm" />
                      </div>
                    )}
                    <span className="w-10 text-right text-xs font-bold text-navy-900">{s.level}%</span>
                    {editing && (
                      <button
                        onClick={() => removeSkill(s.name)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Career & learning preferences */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Target size={18} className="text-primary-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Career & Learning Preferences</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label-text">Target Career</label>
                <select
                  value={targetCareerId}
                  onChange={(e) => setTargetCareerId(e.target.value)}
                  disabled={!editing}
                  className="input-field disabled:bg-slate-50 disabled:text-slate-600"
                >
                  {careers.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Learning Goal</label>
                <select
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  disabled={!editing}
                  className="input-field disabled:bg-slate-50 disabled:text-slate-600"
                >
                  {learningGoals.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="label-text">Weekly Study Hours: {weeklyHours} hrs/week</label>
                <input
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  disabled={!editing}
                  className="w-full accent-primary-600 disabled:opacity-50"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                  <span>2 hrs</span><span>15 hrs</span><span>30 hrs</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Danger zone */}
          <Card className="border-rose-200">
            <div className="flex items-center gap-2">
              <AlertCircle size={18} className="text-rose-500" />
              <h3 className="font-display text-base font-bold text-navy-900">Reset Progress</h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              This will clear your roadmap progress and onboarding state. Your profile details will remain.
            </p>
            <Button
              variant="secondary"
              className="mt-3 border-rose-200 text-rose-600 hover:bg-rose-50"
              onClick={() => {
                if (confirm('Reset all progress? This cannot be undone.')) {
                  resetProgress();
                  navigate('/onboarding');
                }
              }}
            >
              Reset Progress
            </Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
