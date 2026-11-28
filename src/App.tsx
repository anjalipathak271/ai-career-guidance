import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';

import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';
import OnboardingPage from '@/pages/OnboardingPage';
import DashboardPage from '@/pages/DashboardPage';
import CareerExplorerPage from '@/pages/CareerExplorerPage';
import CareerDetailsPage from '@/pages/CareerDetailsPage';
import SkillGapPage from '@/pages/SkillGapPage';
import RoadmapPage from '@/pages/RoadmapPage';
import ProfilePage from '@/pages/ProfilePage';

// Guard: only allow authenticated users past auth pages.
function PublicOnly({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useApp();
  if (isAuthenticated && user.onboarded) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

// Guard: require authentication but NOT onboarding (for onboarding page itself).
function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />

      {/* Auth (redirect to dashboard if already signed in + onboarded) */}
      <Route path="/login" element={<PublicOnly><LoginPage /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><RegisterPage /></PublicOnly>} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Onboarding — requires auth but not onboarding completion */}
      <Route path="/onboarding" element={<RequireAuth><OnboardingPage /></RequireAuth>} />

      {/* App pages — protected by DashboardLayout (auth + onboarding) */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/careers" element={<CareerExplorerPage />} />
      <Route path="/careers/:id" element={<CareerDetailsPage />} />
      <Route path="/skill-gap" element={<SkillGapPage />} />
      <Route path="/roadmap" element={<RoadmapPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
