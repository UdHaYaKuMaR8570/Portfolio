export interface Skill {
  name: string;
  icon: string;
  level: number;
  color: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  featured?: boolean;
  image?: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  icon: 'education' | 'work' | 'certificate';
  type: 'education' | 'experience' | 'certification';
  certificateImage?: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
  link?: string;
  stat?: string;
  type: 'leetcode' | 'paper' | 'award' | 'github';
}

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  roles: string[];
  tagline: string;
  bio: string;
  aboutText: string;
  email: string;
  phone?: string;
  location: string;
  resumeUrl: string;
  profileImage: string;
  socialLinks: SocialLink[];
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
}
