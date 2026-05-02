export interface User {
  id: number;
  username: string;
  email: string;
  api_key?: string;
}

export interface About {
  id: number;
  user_id: number;
  name: string;
  bio: string;
  avatar_url?: string;
  email?: string;
  github_url?: string;
  linkedin_url?: string;
  twitter_url?: string;
}

export interface Skill {
  id: number;
  user_id: number;
  name: string;
  level: number;        // 0–100
  category: string;
}

export interface Project {
  id: number;
  user_id: number;
  title: string;
  description: string;
  tags: string[];
  github_url?: string;
  demo_url?: string;
  image_url?: string;
  featured?: boolean;
}

export interface Experience {
  id: number;
  user_id: number;
  company: string;
  role: string;
  start_date: string;
  end_date?: string;
  description: string;
  is_current: boolean;
}

export interface BlogPost {
  id: number;
  user_id: number;
  title: string;
  content: string;
  slug: string;
  created_at: string;
  is_published: boolean;
}

export interface Contact {
  twitter: string;
  linkedin: string;
  github: string;
}

export interface PortfolioData {
  about: About;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  blog: BlogPost[];
  contact: Contact;
  github_username?: string;
  user?: User;
}
