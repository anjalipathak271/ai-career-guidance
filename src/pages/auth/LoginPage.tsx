import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import AuthLayout, { AuthFooter } from '@/components/layout/AuthLayout';
import Button from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';

interface FormErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulated auth — replace with Flask API call later.
    setTimeout(() => {
      login(email);
      setLoading(false);
      navigate('/dashboard');
    }, 600);
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue your career journey.">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
              className={`input-field pl-10 ${errors.email ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100' : ''}`}
            />
          </div>
          {errors.email && <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="label-text" htmlFor="password">Password</label>
            <Link to="/forgot-password" className="text-xs font-semibold text-primary-600 hover:text-primary-700">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="password"
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`input-field px-10 ${errors.password ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100' : ''}`}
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
          {errors.password && <p className="mt-1.5 text-xs text-rose-500">{errors.password}</p>}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? 'Signing in...' : <>Sign In <ArrowRight size={18} /></>}
        </Button>
      </form>

      <AuthFooter text="Don't have an account?" linkText="Create one" to="/register" />
    </AuthLayout>
  );
}
