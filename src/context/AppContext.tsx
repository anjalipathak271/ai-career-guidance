import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Roadmap, UserProfile } from '@/types';
import { generateRoadmap, getCareerById, sampleUser } from '@/data/sampleData';

// ---------------------------------------------------------------------------
// AppContext — central client-side state for the signed-in student.
//
// Persistence: user profile + roadmap progress are mirrored to localStorage so
// a refresh keeps the session. When the Flask backend is ready, replace the
// initial load with an API call and the setters with API mutations.
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'careercompass:user';
const ROADMAP_KEY = 'careercompass:roadmap';

interface AppContextValue {
  user: UserProfile;
  isAuthenticated: boolean;
  roadmap: Roadmap | null;
  login: (email: string) => void;
  logout: () => void;
  register: (name: string, email: string) => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  completeOnboarding: (profile: Partial<UserProfile>) => void;
  setTargetCareer: (careerId: string) => void;
  toggleRoadmapModule: (moduleId: string) => void;
  resetProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadUser(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...sampleUser, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { ...sampleUser, onboarded: false };
}

function loadRoadmap(): Roadmap | null {
  try {
    const raw = localStorage.getItem(ROADMAP_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return null;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>(loadUser);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(loadRoadmap);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    if (roadmap) localStorage.setItem(ROADMAP_KEY, JSON.stringify(roadmap));
    else localStorage.removeItem(ROADMAP_KEY);
  }, [roadmap]);

  // Whenever the target career changes and there is no roadmap yet, generate one.
  useEffect(() => {
    if (user.targetCareerId && (!roadmap || roadmap.careerId !== user.targetCareerId)) {
      const career = getCareerById(user.targetCareerId);
      if (career) setRoadmap(generateRoadmap(career));
    }
  }, [user.targetCareerId]); // eslint-disable-line react-hooks/exhaustive-deps

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      isAuthenticated: !!user.email,
      roadmap,
      login: (email) => {
        setUser((u) => ({ ...u, email, onboarded: u.onboarded ?? false }));
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(ROADMAP_KEY);
        setUser({ ...sampleUser, onboarded: false, email: '' });
        setRoadmap(null);
      },
      register: (name, email) => {
        setUser({ ...sampleUser, name, email, onboarded: false });
      },
      updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
      completeOnboarding: (profile) =>
        setUser((u) => ({ ...u, ...profile, onboarded: true })),
      setTargetCareer: (careerId) =>
        setUser((u) => ({ ...u, targetCareerId: careerId })),
      toggleRoadmapModule: (moduleId) =>
        setRoadmap((r) =>
          r
            ? {
                ...r,
                modules: r.modules.map((m) =>
                  m.id === moduleId ? { ...m, completed: !m.completed } : m
                ),
              }
            : r
        ),
      resetProgress: () => {
        setRoadmap(null);
        setUser((u) => ({ ...u, onboarded: false }));
      },
    }),
    [user, roadmap]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
