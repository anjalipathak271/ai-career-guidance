import { useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useApp } from '@/context/AppContext';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

// Wraps every authenticated page. Redirects to /login if there is no session,
// and to /onboarding if the student hasn't completed the onboarding flow.
export default function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const { user, isAuthenticated } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user.onboarded) return <Navigate to="/onboarding" replace />;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-72">
        <Topbar onMenuClick={() => setSidebarOpen(true)} title={title} subtitle={subtitle} />
        <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
          <div className="animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
