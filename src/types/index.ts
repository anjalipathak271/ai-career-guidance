// Core domain types for CareerCompass.
// These mirror the shape the Flask API will eventually return, so the frontend
// can switch from sample data to real API responses with minimal changes.

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Skill {
  name: string;
  level: number; // 0-100 proficiency
}

export interface CareerSkill {
  name: string;
  importance: number; // 1-5 weight in the career
}

export interface Career {
  id: string;
  title: string;
  icon: string; // lucide icon name
  tagline: string;
  description: string;
  difficulty: 'Entry' | 'Intermediate' | 'Advanced';
  avgSalary: string;
  growthRate: string;
  requiredSkills: CareerSkill[];
  tools: string[];
  suggestedProjects: ProjectSuggestion[];
  resources: LearningResource[];
}

export interface ProjectSuggestion {
  title: string;
  description: string;
  difficulty: SkillLevel;
  skills: string[];
}

export interface LearningResource {
  title: string;
  type: 'Course' | 'Book' | 'Documentation' | 'Video' | 'Article';
  provider: string;
  url: string;
  duration: string;
}

export interface RoadmapModule {
  id: string;
  title: string;
  description: string;
  level: SkillLevel;
  estimatedHours: number;
  resources: string[];
  project: string;
  completed: boolean;
}

export interface Roadmap {
  careerId: string;
  careerTitle: string;
  modules: RoadmapModule[];
}

export interface UserSkill {
  name: string;
  level: number;
}

export interface UserProfile {
  name: string;
  email: string;
  education: string;
  semester: number;
  interests: string[];
  skills: UserSkill[];
  targetCareerId: string | null;
  weeklyHours: number;
  learningGoal: string;
  onboarded: boolean;
}

export interface WeeklyActivity {
  day: string;
  hours: number;
  completedModules: number;
}

export interface CourseRecommendation {
  id: string;
  title: string;
  provider: string;
  type: string;
  duration: string;
  matchScore: number;
  skills: string[];
  url: string;
}
