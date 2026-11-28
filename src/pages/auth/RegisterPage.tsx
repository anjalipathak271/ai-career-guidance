import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import AuthLayout, { AuthFooter } from '@/components/layout/AuthLayout';
import Button from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!name.trim()) e.name = 'Full name is required';
    if (!email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'At least 6 characters';
    if (confirm !== password) e.confirm = 'Passwords do not match';
    if (!agree) e.terms = 'Please accept the terms to continue';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      register(name.trim(), email);
      setLoading(false);
      navigate('/onboarding');
    }, 600);
  }

  const pwChecks = [
    { ok: password.length >= 6, label: 'At least 6 characters' },
    { ok: /[A-Z]/.test(password), label: 'One uppercase letter' },
    { ok: /[0-9]/.test(password), label: 'One number' },
  ];

  return (
    <AuthLayout title="Create your account" subtitle="Start your personalized career guidance journey.">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label className="label-text" htmlFor="name">Full Name</label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className={`input-field pl-10 ${errors.name ? 'border-rose-400' : ''}`}
            />
          </div>
          {errors.name && <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>}
        </div>

        <div>
          <label className="label-text" htmlFor="email">Email Address</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu"
              className={`input-field pl-10 ${errors.email ? 'border-rose-400' : ''}`}
            />
          </div>
          {errors.email && <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>}
        </div>

        <div>
          <label className="label-text" htmlFor="password">Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="password"
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className={`input-field px-10 ${errors.password ? 'border-rose-400' : ''}`}
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Toggle password visibility"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {password && (
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {pwChecks.map((c) => (
                <span
                  key={c.label}
                  className={`flex items-center gap-1 text-[11px] ${c.ok ? 'text-emerald-600' : 'text-slate-400'}`}
                >
                  <CheckCircle2 size={12} /> {c.label}
                </span>
              ))}
            </div>
          )}
          {errors.password && <p className="mt-1.5 text-xs text-rose-500">{errors.password}</p>}
        </div>

        <div>
          <label className="label-text" htmlFor="confirm">Confirm Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="confirm"
              type={showPw ? 'text' : 'password'}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Re-enter your password"
              className={`input-field pl-10 ${errors.confirm ? 'border-rose-400' : ''}`}
            />
          </div>
          {errors.confirm && <p className="mt-1.5 text-xs text-rose-500">{errors.confirm}</p>}
        </div>

        <label className="flex items-start gap-2.5 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-200"
          />
          <span>I agree to the <Link to="#" className="font-semibold text-primary-600">Terms of Service</Link> and <Link to="#" className="font-semibold text-primary-600">Privacy Policy</Link>.</span>
        </label>
        {errors.terms && <p className="-mt-2 text-xs text-rose-500">{errors.terms}</p>}

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? 'Creating account...' : <>Create Account <ArrowRight size={18} /></>}
        </Button>
      </form>

      <AuthFooter text="Already have an account?" linkText="Sign in" to="/login" />
    </AuthLayout>
  );
}
