import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import AuthLayout, { AuthFooter } from '@/components/layout/AuthLayout';
import Button from '@/components/ui/Button';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email');
      return;
    }
    setError('');
    // Simulated request — Flask API will handle real password reset emails.
    setSent(true);
  }

  return (
    <AuthLayout
      title={sent ? 'Check your inbox' : 'Reset password'}
      subtitle={
        sent
          ? 'We\'ve sent a password reset link to your email.'
          : 'Enter your email and we\'ll send you a reset link.'
      }
    >
      {sent ? (
        <div className="space-y-6">
          <div className="flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 size={40} className="text-emerald-500" />
            <p className="mt-3 text-sm text-emerald-800">
              A reset link has been sent to <span className="font-semibold">{email}</span>.
              Check your inbox and follow the instructions.
            </p>
          </div>
          <Button size="lg" className="w-full" onClick={() => navigate('/login')}>
            Back to Sign In
          </Button>
        </div>
      ) : (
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
                className={`input-field pl-10 ${error ? 'border-rose-400' : ''}`}
              />
            </div>
            {error && <p className="mt-1.5 text-xs text-rose-500">{error}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full">
            Send Reset Link <ArrowRight size={18} />
          </Button>

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-navy-900"
          >
            <ArrowLeft size={16} /> Back to sign in
          </Link>
        </form>
      )}

      <AuthFooter text="Don't have an account?" linkText="Create one" to="/register" />
    </AuthLayout>
  );
}
