import type { Career, CourseRecommendation, Roadmap, UserProfile, WeeklyActivity } from '@/types';

// ---------------------------------------------------------------------------
// SAMPLE DATA — Demo content only.
// These arrays stand in for the future Flask + PostgreSQL backend. Every file
// that imports from here can later swap the import source for real API calls
// without changing the consuming components.
// ---------------------------------------------------------------------------

export const interestOptions = [
  'AI / Machine Learning',
  'Web Development',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'Mobile Development',
  'DevOps',
  'UI/UX Design',
  'Blockchain',
  'Internet of Things',
] as const;

export const skillCatalog = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL', 'HTML/CSS',
  'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Git', 'Docker',
  'AWS', 'Linux', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch',
  'Data Visualization', 'Tableau', 'Power BI', 'Machine Learning', 'Deep Learning',
  'NLP', 'Computer Vision', 'Statistics', 'Algorithms', 'Data Structures',
  'Networking', 'Penetration Testing', 'Kubernetes', 'CI/CD', 'REST APIs',
  'GraphQL', 'Flask', 'Django', 'FastAPI',
];

export const educationOptions = [
  'B.Tech / B.E. — Computer Science',
  'B.Tech / B.E. — Information Technology',
  'B.Tech / B.E. — Electronics',
  'B.Tech / B.E. — Other',
  'BCA',
  'MCA',
  'B.Sc — Computer Science',
  'Other',
];

export const learningGoals = [
  'Land a software engineering internship',
  'Become job-ready for a full-time role',
  'Switch specializations within tech',
  'Build a strong portfolio of projects',
  'Prepare for competitive placements',
];

export const sampleUser: UserProfile = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@college.edu',
  education: 'B.Tech / B.E. — Computer Science',
  semester: 5,
  interests: ['AI / Machine Learning', 'Web Development', 'Data Science'],
  skills: [
    { name: 'Python', level: 75 },
    { name: 'JavaScript', level: 65 },
    { name: 'SQL', level: 55 },
    { name: 'React', level: 50 },
    { name: 'Pandas', level: 45 },
    { name: 'Git', level: 60 },
    { name: 'HTML/CSS', level: 70 },
    { name: 'Statistics', level: 40 },
  ],
  targetCareerId: 'ai-ml-engineer',
  weeklyHours: 12,
  learningGoal: 'Land a software engineering internship',
  onboarded: true,
};

export const weeklyActivity: WeeklyActivity[] = [
  { day: 'Mon', hours: 2, completedModules: 1 },
  { day: 'Tue', hours: 1.5, completedModules: 0 },
  { day: 'Wed', hours: 3, completedModules: 2 },
  { day: 'Thu', hours: 2, completedModules: 1 },
  { day: 'Fri', hours: 1, completedModules: 0 },
  { day: 'Sat', hours: 2.5, completedModules: 1 },
  { day: 'Sun', hours: 0, completedModules: 0 },
];

export const careers: Career[] = [
  {
    id: 'ai-ml-engineer',
    title: 'AI / ML Engineer',
    icon: 'BrainCircuit',
    tagline: 'Build intelligent systems that learn from data.',
    description:
      'AI/ML Engineers design, train, and deploy machine learning models that power recommendation systems, computer vision, NLP, and autonomous decision-making. They bridge software engineering and data science to ship ML into production.',
    difficulty: 'Advanced',
    avgSalary: '₹8–22 LPA',
    growthRate: '+34% / year',
    requiredSkills: [
      { name: 'Python', importance: 5 },
      { name: 'Machine Learning', importance: 5 },
      { name: 'Deep Learning', importance: 4 },
      { name: 'Statistics', importance: 4 },
      { name: 'Scikit-learn', importance: 4 },
      { name: 'TensorFlow', importance: 3 },
      { name: 'SQL', importance: 3 },
      { name: 'Docker', importance: 3 },
      { name: 'AWS', importance: 2 },
    ],
    tools: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Jupyter', 'Docker', 'AWS SageMaker', 'MLflow'],
    suggestedProjects: [
      {
        title: 'Resume Screening NLP Bot',
        description: 'Fine-tune a transformer to classify resumes into job categories and surface top candidates.',
        difficulty: 'Advanced',
        skills: ['NLP', 'Python', 'TensorFlow'],
      },
      {
        title: 'Image Classification Pipeline',
        description: 'Build a CNN that classifies product images and deploy it behind a REST API.',
        difficulty: 'Intermediate',
        skills: ['Computer Vision', 'Python', 'Docker'],
      },
      {
        title: 'Recommendation Engine',
        description: 'Collaborative-filtering recommender for a movie dataset with evaluation metrics.',
        difficulty: 'Intermediate',
        skills: ['Machine Learning', 'Pandas', 'Python'],
      },
    ],
    resources: [
      { title: 'Hands-On Machine Learning', type: 'Book', provider: 'O\'Reilly', url: '#', duration: '40 hrs' },
      { title: 'Deep Learning Specialization', type: 'Course', provider: 'Coursera', url: '#', duration: '3 months' },
      { title: 'Scikit-learn Documentation', type: 'Documentation', provider: 'scikit-learn.org', url: '#', duration: 'Ongoing' },
      { title: 'MIT 6.S191 Intro to Deep Learning', type: 'Video', provider: 'MIT OpenCourseWare', url: '#', duration: '24 hrs' },
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: 'BarChart3',
    tagline: 'Extract insights and drive decisions with data.',
    description:
      'Data Scientists analyze large datasets to uncover patterns, build predictive models, and communicate insights that shape product and business strategy. They combine statistics, programming, and domain knowledge.',
    difficulty: 'Advanced',
    avgSalary: '₹7–20 LPA',
    growthRate: '+28% / year',
    requiredSkills: [
      { name: 'Python', importance: 5 },
      { name: 'Statistics', importance: 5 },
      { name: 'Pandas', importance: 5 },
      { name: 'SQL', importance: 4 },
      { name: 'Machine Learning', importance: 4 },
      { name: 'Data Visualization', importance: 4 },
      { name: 'NumPy', importance: 3 },
      { name: 'Tableau', importance: 3 },
      { name: 'AWS', importance: 2 },
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'Jupyter', 'Tableau', 'Power BI', 'SQL', 'Scikit-learn'],
    suggestedProjects: [
      {
        title: 'Customer Churn Prediction',
        description: 'End-to-end pipeline predicting which customers will cancel, with a dashboard.',
        difficulty: 'Intermediate',
        skills: ['Pandas', 'Machine Learning', 'Data Visualization'],
      },
      {
        title: 'Sales Forecasting Dashboard',
        description: 'Time-series forecasting model with an interactive Tableau dashboard.',
        difficulty: 'Advanced',
        skills: ['Statistics', 'Tableau', 'Python'],
      },
      {
        title: 'EDA on Public Dataset',
        description: 'Deep exploratory analysis of a Kaggle dataset with a written report.',
        difficulty: 'Beginner',
        skills: ['Pandas', 'Data Visualization', 'Statistics'],
      },
    ],
    resources: [
      { title: 'Python for Data Analysis', type: 'Book', provider: 'O\'Reilly', url: '#', duration: '25 hrs' },
      { title: 'Data Science Specialization', type: 'Course', provider: 'Coursera', url: '#', duration: '4 months' },
      { title: 'Kaggle Learn', type: 'Course', provider: 'Kaggle', url: '#', duration: 'Self-paced' },
      { title: 'Pandas Documentation', type: 'Documentation', provider: 'pandas.pydata.org', url: '#', duration: 'Ongoing' },
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    icon: 'Code2',
    tagline: 'Build complete web applications end to end.',
    description:
      'Full Stack Developers work across the entire web stack — designing responsive frontends, building robust APIs, modeling databases, and deploying to the cloud. They own features from UI to production.',
    difficulty: 'Intermediate',
    avgSalary: '₹6–18 LPA',
    growthRate: '+22% / year',
    requiredSkills: [
      { name: 'JavaScript', importance: 5 },
      { name: 'React', importance: 5 },
      { name: 'Node.js', importance: 4 },
      { name: 'HTML/CSS', importance: 4 },
      { name: 'SQL', importance: 4 },
      { name: 'REST APIs', importance: 4 },
      { name: 'Git', importance: 3 },
      { name: 'Docker', importance: 3 },
      { name: 'AWS', importance: 2 },
    ],
    tools: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Git', 'Docker', 'Vite', 'Tailwind CSS'],
    suggestedProjects: [
      {
        title: 'Task Management App',
        description: 'Full CRUD app with auth, drag-and-drop boards, and real-time updates.',
        difficulty: 'Intermediate',
        skills: ['React', 'Node.js', 'PostgreSQL'],
      },
      {
        title: 'E-commerce Storefront',
        description: 'Product catalog, cart, Stripe checkout, and an admin dashboard.',
        difficulty: 'Advanced',
        skills: ['React', 'REST APIs', 'SQL'],
      },
      {
        title: 'Personal Blog Platform',
        description: 'Markdown blog with SSR, comments, and a CMS-style editor.',
        difficulty: 'Beginner',
        skills: ['React', 'Node.js', 'HTML/CSS'],
      },
    ],
    resources: [
      { title: 'Full Stack Open', type: 'Course', provider: 'University of Helsinki', url: '#', duration: '3 months' },
      { title: 'Eloquent JavaScript', type: 'Book', provider: 'eloquentjavascript.net', url: '#', duration: '20 hrs' },
      { title: 'React Documentation', type: 'Documentation', provider: 'react.dev', url: '#', duration: 'Ongoing' },
      { title: 'Node.js Docs', type: 'Documentation', provider: 'nodejs.org', url: '#', duration: 'Ongoing' },
    ],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    icon: 'PieChart',
    tagline: 'Turn raw data into clear business insights.',
    description:
      'Data Analysts clean, explore, and visualize data to answer business questions. They build dashboards, run SQL queries, and present findings that guide operational decisions.',
    difficulty: 'Entry',
    avgSalary: '₹4–12 LPA',
    growthRate: '+25% / year',
    requiredSkills: [
      { name: 'SQL', importance: 5 },
      { name: 'Python', importance: 4 },
      { name: 'Data Visualization', importance: 5 },
      { name: 'Statistics', importance: 4 },
      { name: 'Pandas', importance: 4 },
      { name: 'Tableau', importance: 4 },
      { name: 'Excel', importance: 3 },
      { name: 'Power BI', importance: 3 },
    ],
    tools: ['SQL', 'Python', 'Pandas', 'Tableau', 'Power BI', 'Excel', 'Google Sheets'],
    suggestedProjects: [
      {
        title: 'Sales Performance Dashboard',
        description: 'Interactive Tableau dashboard from a multi-table sales database.',
        difficulty: 'Beginner',
        skills: ['SQL', 'Tableau', 'Data Visualization'],
      },
      {
        title: 'A/B Test Analysis',
        description: 'Statistical analysis of an A/B test with a written recommendation.',
        difficulty: 'Intermediate',
        skills: ['Statistics', 'Python', 'Pandas'],
      },
      {
        title: 'Customer Segmentation Report',
        description: 'Cluster customers by behavior and visualize segments for marketing.',
        difficulty: 'Intermediate',
        skills: ['Python', 'Data Visualization', 'SQL'],
      },
    ],
    resources: [
      { title: 'Google Data Analytics Certificate', type: 'Course', provider: 'Coursera', url: '#', duration: '6 months' },
      { title: 'SQL for Data Science', type: 'Course', provider: 'Coursera', url: '#', duration: '20 hrs' },
      { title: 'Tableau Public Gallery', type: 'Article', provider: 'tableau.com', url: '#', duration: 'Ongoing' },
      { title: 'Storytelling with Data', type: 'Book', provider: 'Wiley', url: '#', duration: '12 hrs' },
    ],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    icon: 'ShieldCheck',
    tagline: 'Protect systems from threats and vulnerabilities.',
    description:
      'Cybersecurity Analysts monitor networks, investigate incidents, run vulnerability assessments, and harden infrastructure. They defend organizations against an evolving threat landscape.',
    difficulty: 'Advanced',
    avgSalary: '₹6–16 LPA',
    growthRate: '+32% / year',
    requiredSkills: [
      { name: 'Networking', importance: 5 },
      { name: 'Linux', importance: 4 },
      { name: 'Penetration Testing', importance: 4 },
      { name: 'Python', importance: 3 },
      { name: 'Git', importance: 2 },
      { name: 'Docker', importance: 2 },
      { name: 'AWS', importance: 2 },
    ],
    tools: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit', 'Linux', 'Python', 'Splunk'],
    suggestedProjects: [
      {
        title: 'Home Lab SIEM Setup',
        description: 'Deploy a SIEM (Splunk/Elastic) in a home lab and ingest log sources.',
        difficulty: 'Intermediate',
        skills: ['Linux', 'Networking'],
      },
      {
        title: 'Web App Vulnerability Scan',
        description: 'Run a guided OWASP ZAP / Burp scan on a DVWA instance and write a report.',
        difficulty: 'Beginner',
        skills: ['Penetration Testing', 'Networking'],
      },
      {
        title: 'Password Strength Analyzer',
        description: 'Python tool that audits password policies against a leaked corpus.',
        difficulty: 'Intermediate',
        skills: ['Python', 'Linux'],
      },
    ],
    resources: [
      { title: 'CompTIA Security+', type: 'Course', provider: 'CompTIA', url: '#', duration: '40 hrs' },
      { title: 'TryHackMe Pathways', type: 'Course', provider: 'TryHackMe', url: '#', duration: 'Self-paced' },
      { title: 'OWASP Top 10', type: 'Documentation', provider: 'owasp.org', url: '#', duration: 'Ongoing' },
      { title: 'The Web Application Hacker\'s Handbook', type: 'Book', provider: 'Wiley', url: '#', duration: '30 hrs' },
    ],
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    icon: 'Cloud',
    tagline: 'Design and operate scalable cloud infrastructure.',
    description:
      'Cloud Engineers architect, deploy, and maintain cloud infrastructure on AWS, Azure, or GCP. They work with infrastructure-as-code, containers, and CI/CD to keep services reliable and scalable.',
    difficulty: 'Intermediate',
    avgSalary: '₹7–19 LPA',
    growthRate: '+30% / year',
    requiredSkills: [
      { name: 'AWS', importance: 5 },
      { name: 'Linux', importance: 5 },
      { name: 'Docker', importance: 4 },
      { name: 'Kubernetes', importance: 4 },
      { name: 'CI/CD', importance: 4 },
      { name: 'Python', importance: 3 },
      { name: 'Networking', importance: 3 },
      { name: 'Git', importance: 3 },
    ],
    tools: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Linux', 'Jenkins', 'Git', 'Ansible'],
    suggestedProjects: [
      {
        title: 'Infrastructure as Code Starter',
        description: 'Provision a VPC + EC2 + RDS with Terraform and destroy it cleanly.',
        difficulty: 'Intermediate',
        skills: ['AWS', 'Docker'],
      },
      {
        title: 'Containerized Microservice',
        description: 'Dockerize a small API and deploy it to a managed Kubernetes cluster.',
        difficulty: 'Advanced',
        skills: ['Docker', 'Kubernetes', 'CI/CD'],
      },
      {
        title: 'CI/CD Pipeline with GitHub Actions',
        description: 'Auto-build, test, and deploy a sample app on every commit.',
        difficulty: 'Beginner',
        skills: ['CI/CD', 'Git', 'AWS'],
      },
    ],
    resources: [
      { title: 'AWS Certified Solutions Architect', type: 'Course', provider: 'AWS', url: '#', duration: '60 hrs' },
      { title: 'Kubernetes Documentation', type: 'Documentation', provider: 'kubernetes.io', url: '#', duration: 'Ongoing' },
      { title: 'Terraform Up & Running', type: 'Book', provider: 'O\'Reilly', url: '#', duration: '20 hrs' },
      { title: 'Docker Docs', type: 'Documentation', provider: 'docs.docker.com', url: '#', duration: 'Ongoing' },
    ],
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    icon: 'Terminal',
    tagline: 'Design and build robust software systems.',
    description:
      'Software Engineers apply strong fundamentals — data structures, algorithms, system design — to build reliable, maintainable software. They work across domains and are the backbone of engineering teams.',
    difficulty: 'Intermediate',
    avgSalary: '₹6–17 LPA',
    growthRate: '+21% / year',
    requiredSkills: [
      { name: 'Data Structures', importance: 5 },
      { name: 'Algorithms', importance: 5 },
      { name: 'Java', importance: 4 },
      { name: 'Python', importance: 4 },
      { name: 'SQL', importance: 3 },
      { name: 'Git', importance: 4 },
      { name: 'REST APIs', importance: 3 },
      { name: 'Docker', importance: 2 },
    ],
    tools: ['Java', 'Python', 'Git', 'Docker', 'Linux', 'IntelliJ', 'PostgreSQL', 'Postman'],
    suggestedProjects: [
      {
        title: 'Distributed URL Shortener',
        description: 'Design a scalable URL shortener with caching and analytics.',
        difficulty: 'Advanced',
        skills: ['Algorithms', 'Data Structures', 'REST APIs'],
      },
      {
        title: 'LeetCode Streak Tracker',
        description: 'Track solved problems by topic and difficulty with a clean dashboard.',
        difficulty: 'Beginner',
        skills: ['Python', 'SQL'],
      },
      {
        title: 'Mini Distributed File Store',
        description: 'Key-value store with replication and basic fault tolerance.',
        difficulty: 'Advanced',
        skills: ['Algorithms', 'Data Structures', 'Java'],
      },
    ],
    resources: [
      { title: 'Grokking the Coding Interview', type: 'Course', provider: 'DesignGurus', url: '#', duration: '40 hrs' },
      { title: 'Cracking the Coding Interview', type: 'Book', provider: 'Gayle McDowell', url: '#', duration: '30 hrs' },
      { title: 'LeetCode Explore', type: 'Course', provider: 'leetcode.com', url: '#', duration: 'Ongoing' },
      { title: 'System Design Primer', type: 'Article', provider: 'GitHub', url: '#', duration: '20 hrs' },
    ],
  },
];

export const courseRecommendations: CourseRecommendation[] = [
  { id: 'c1', title: 'Machine Learning Specialization', provider: 'Coursera', type: 'Course', duration: '3 months', matchScore: 92, skills: ['Machine Learning', 'Python', 'Scikit-learn'], url: '#' },
  { id: 'c2', title: 'Deep Learning with PyTorch', provider: 'Udemy', type: 'Course', duration: '40 hrs', matchScore: 85, skills: ['Deep Learning', 'PyTorch', 'Python'], url: '#' },
  { id: 'c3', title: 'Statistics for Data Science', provider: 'Khan Academy', type: 'Course', duration: '25 hrs', matchScore: 78, skills: ['Statistics', 'Python'], url: '#' },
  { id: 'c4', title: 'Full Stack React + Node Project', provider: 'YouTube', type: 'Video', duration: '8 hrs', matchScore: 74, skills: ['React', 'Node.js', 'REST APIs'], url: '#' },
  { id: 'c5', title: 'Docker & Kubernetes Hands-On', provider: 'KodeKloud', type: 'Course', duration: '30 hrs', matchScore: 68, skills: ['Docker', 'Kubernetes', 'AWS'], url: '#' },
  { id: 'c6', title: 'SQL for Analytics', provider: 'DataCamp', type: 'Course', duration: '15 hrs', matchScore: 71, skills: ['SQL', 'PostgreSQL'], url: '#' },
];

// ---------------------------------------------------------------------------
// DEMO RECOMMENDATION ENGINE
// This is a transparent heuristic — NOT a trained ML model. It computes a
// career match score by comparing the student's skill levels (weighted by the
// career's importance values) against a target proficiency of 80. The real
// recommendation engine will be a Flask endpoint backed by a trained Random
// Forest / Decision Tree model; this function only fills in until that API is
// wired up.
// ---------------------------------------------------------------------------

export function computeCareerMatch(
  userSkills: { name: string; level: number }[],
  career: Career
): { score: number; matched: string[]; missing: { name: string; gap: number; importance: number }[] } {
  const userMap = new Map(userSkills.map((s) => [s.name, s.level]));
  const TARGET = 80;
  let weightedSum = 0;
  let weightTotal = 0;
  const matched: string[] = [];
  const missing: { name: string; gap: number; importance: number }[] = [];

  for (const req of career.requiredSkills) {
    const have = userMap.get(req.name) ?? 0;
    const ratio = Math.min(have / TARGET, 1);
    weightedSum += ratio * req.importance;
    weightTotal += req.importance;
    if (have >= 50) matched.push(req.name);
    else missing.push({ name: req.name, gap: TARGET - have, importance: req.importance });
  }

  const score = Math.round((weightedSum / weightTotal) * 100);
  missing.sort((a, b) => b.importance - a.importance || b.gap - a.gap);
  return { score, matched, missing };
}

export function getCareerById(id: string): Career | undefined {
  return careers.find((c) => c.id === id);
}

// Generates a roadmap for a career based on its required skills + projects.
// Demo only — the Flask backend will return curated roadmaps.
export function generateRoadmap(career: Career): Roadmap {
  const userSkillsMap = new Map(sampleUser.skills.map((s) => [s.name, s.level]));
  const missing = career.requiredSkills.filter((r) => (userSkillsMap.get(r.name) ?? 0) < 50);

  const beginnerModules = missing.slice(0, 3).map((s, i) => ({
    id: `beg-${i}`,
    title: `Foundations of ${s.name}`,
    description: `Build a solid baseline understanding of ${s.name} with hands-on exercises.`,
    level: 'Beginner' as const,
    estimatedHours: 15,
    resources: [`${s.name} official documentation`, 'Interactive beginner tutorial'],
    project: `${s.name} quick-start exercise`,
    completed: false,
  }));

  const intermediateModules = missing.slice(3, 6).map((s, i) => ({
    id: `int-${i}`,
    title: `Applied ${s.name}`,
    description: `Apply ${s.name} to small real-world problems and tooling.`,
    level: 'Intermediate' as const,
    estimatedHours: 20,
    resources: [`${s.name} intermediate guide`, 'Guided project walkthrough'],
    project: career.suggestedProjects[0]?.title ?? `${s.name} mini-project`,
    completed: false,
  }));

  const advancedModules = career.suggestedProjects.map((p, i) => ({
    id: `adv-${i}`,
    title: `Capstone: ${p.title}`,
    description: p.description,
    level: 'Advanced' as const,
    estimatedHours: 30,
    resources: career.resources.slice(0, 2).map((r) => r.title),
    project: p.title,
    completed: false,
  }));

  return {
    careerId: career.id,
    careerTitle: career.title,
    modules: [...beginnerModules, ...intermediateModules, ...advancedModules],
  };
}
