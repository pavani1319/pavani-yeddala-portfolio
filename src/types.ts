export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    tag?: string;
  }[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  shortDescription: string;
  category: 'Machine Learning' | 'BI & Dashboards' | 'Data Analytics' | 'Exploratory Analysis';
  techStack: string[];
  problem: string;
  solution: string;
  keyImpactMetric: string;
  keyImpactLabel: string;
  featured: boolean;
  repoUrl?: string; // Optional because Project 5 is a presentation deliverable without public repo
  downloadReportUrl?: string;
  deliverableType: 'GitHub Repository' | 'Internship Report & Presentation';
  keyFeatures: string[];
  challenges: string[];
  whatILearned: string[];
  architectureSnippet?: string;
  chartType: 'churn' | 'sales' | 'tata' | 'netflix' | 'placement';
  relatedCertificateId?: string;
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  platform: string;
  location: string;
  period: string;
  duration: string;
  type: string;
  responsibilities: string[];
  keyDeliverable: {
    title: string;
    description: string;
    projectId: string;
  };
  certificateUrl?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
  credentialId?: string;
  hasCertificateViewer?: boolean;
  certificateType: 'badge' | 'completion' | 'simulation' | 'course';
  imagePlaceholderText?: string;
  note?: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  organizer: string;
  date: string;
  description: string;
  tags: string[];
  highlights: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  gradeLabel: string;
  status: string;
  highlights: string[];
}

export interface GitHubStats {
  publicRepos: number;
  totalStars: number;
  contributionsThisYear: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  leetcode: {
    username: string;
    solvedTotal: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    ranking: string;
  };
}

export interface RecruiterFaq {
  question: string;
  answer: string;
  category: 'Skills' | 'Projects' | 'Experience' | 'Availability';
  keywords: string[];
}
