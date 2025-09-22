
export interface Skill {
  name: string;
  level: number;
  icon: JSX.Element;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  date: string;
  title: string;
  company: string;
  description: string;
  type: 'work' | 'education';
}

export interface Testimonial {
    quote: string;
    author: string;
    role: string;
}
