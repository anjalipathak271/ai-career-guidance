import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Sparkles, Target, Map, TrendingUp, Compass,
  BrainCircuit, BarChart3, Code2, PieChart, ShieldCheck, Cloud,
  CheckCircle2, Star, Quote, Users, BookOpen, Award,
} from 'lucide-react';
import PublicNavbar from '@/components/layout/PublicNavbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { careers } from '@/data/sampleData';

const features = [
  { icon: BrainCircuit, title: 'AI-Powered Matching', desc: 'Our engine analyzes your skills and interests to recommend the tech careers you\'re best suited for.' },
  { icon: Target, title: 'Skill Gap Analysis', desc: 'See exactly which skills you already have and which ones you need to reach your dream role.' },
  { icon: Map, title: 'Personalized Roadmaps', desc: 'Get a structured, step-by-step learning plan from beginner to advanced with projects and milestones.' },
  { icon: TrendingUp, title: 'Progress Tracking', desc: 'Mark modules complete, track weekly activity, and watch your career readiness score climb.' },
  { icon: BookOpen, title: 'Curated Resources', desc: 'Hand-picked courses, books, and documentation for every skill on your roadmap.' },
  { icon: Award, title: 'Project Recommendations', desc: 'Build the right portfolio projects that match your target career and demonstrate real skills.' },
];

const steps = [
  { icon: Users, title: 'Tell us about you', desc: 'Share your education, interests, current skills, and career goals through a quick guided onboarding.' },
  { icon: Compass, title: 'Get career matches', desc: 'Our engine compares your profile against career requirements and scores your compatibility.' },
  { icon: Target, title: 'See your skill gaps', desc: 'Understand precisely which skills you\'re missing and how big each gap is, prioritized by importance.' },
  { icon: Map, title: 'Follow your roadmap', desc: 'Work through a personalized learning plan with resources, projects, and progress tracking.' },
];

const careerIcons: Record<string, typeof BrainCircuit> = {
  BrainCircuit, BarChart3, Code2, PieChart, ShieldCheck, Cloud,
};

const testimonials = [
  { name: 'Priya Patel', role: 'B.Tech CSE, Semester 6', quote: 'CareerCompass showed me I was closer to a Data Scientist role than I thought. The roadmap filled my gaps in statistics and Pandas in two months.', rating: 5 },
  { name: 'Rohan Gupta', role: 'B.Tech IT, Semester 5', quote: 'I was confused between web dev and ML. The skill gap analysis made it crystal clear which path fit my current skills better.', rating: 5 },
  { name: 'Ananya Reddy', role: 'BCA, Semester 4', quote: 'The personalized roadmap is gold. I went from beginner Python to deploying a mini ML project in one semester.', rating: 5 },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const popularCareers = careers.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-soft" />
        <div
          className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-primary-200/40 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -left-24 top-40 h-72 w-72 rounded-full bg-navy-200/30 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="primary" icon={<Sparkles size={12} />} className="mb-5">
              AI-Powered Career Guidance Platform
            </Badge>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">
              Discover Your Career.
              <br />
              <span className="bg-gradient-primary bg-clip-text text-transparent">Build Your Future.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              CareerCompass analyzes your skills, recommends the tech careers you\'re best suited for,
              identifies your skill gaps, and generates a personalized learning roadmap — all powered by AI.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => navigate('/register')} className="w-full sm:w-auto">
                Get Started Free <ArrowRight size={18} />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/careers')} className="w-full sm:w-auto">
                Explore Careers
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-emerald-500" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-emerald-500" /> Built for students</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-emerald-500" /> 7 career paths</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="navy" className="mb-4">Features</Badge>
          <h2 className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Everything you need to choose and pursue your career
          </h2>
          <p className="mt-4 text-slate-600">
            From discovering the right path to tracking your learning progress — CareerCompass covers the entire journey.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-slate-200/70 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary-200 hover:shadow-cardHover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-gradient-primary group-hover:text-white">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-gradient-soft py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="primary" className="mb-4">How It Works</Badge>
            <h2 className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
              Four steps to your dream career
            </h2>
            <p className="mt-4 text-slate-600">
              A clear, guided process from self-assessment to a personalized learning plan.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="relative">
                  <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-card">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-white">
                        <Icon size={20} />
                      </div>
                      <span className="font-display text-2xl font-bold text-slate-200">{i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-navy-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                  </div>
                  {i < steps.length - 1 && (
                    <ArrowRight className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-slate-300 lg:block" size={20} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Career Paths */}
      <section id="careers" className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="navy" className="mb-4">Career Paths</Badge>
          <h2 className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
            Explore popular tech careers
          </h2>
          <p className="mt-4 text-slate-600">
            Get matched against in-demand technology roles and see what it takes to get there.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularCareers.map((c) => {
            const Icon = careerIcons[c.icon] ?? Code2;
            return (
              <button
                key={c.id}
                onClick={() => navigate('/careers')}
                className="group rounded-2xl border border-slate-200/70 bg-white p-6 text-left shadow-card transition-all hover:-translate-y-1 hover:border-primary-200 hover:shadow-cardHover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition-colors group-hover:bg-gradient-primary group-hover:text-white">
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 font-bold text-navy-900">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.tagline}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><TrendingUp size={14} /> {c.growthRate}</span>
                  <span>·</span>
                  <span>{c.difficulty}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button variant="secondary" onClick={() => navigate('/careers')}>
            View All Careers <ArrowRight size={16} />
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-gradient-soft py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="primary" className="mb-4">Testimonials</Badge>
            <h2 className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
              Students are finding their path
            </h2>
            <p className="mt-4 text-slate-600">
              <span className="font-semibold text-primary-600">Demo content</span> — illustrative testimonials for project showcase.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-card">
                <Quote className="text-primary-300" size={28} />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary text-sm font-bold text-white">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-navy px-6 py-16 text-center lg:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-navy-400/20 blur-3xl" aria-hidden />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to find your career path?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-200">
              Join CareerCompass today. It takes less than 5 minutes to get your personalized career recommendations.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => navigate('/register')} className="w-full bg-white text-primary-700 hover:bg-slate-50 sm:w-auto">
                Get Started Free <ArrowRight size={18} />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/login')} className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 sm:w-auto">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
