export interface ProjectItem {
  _id: string;
  title: string;
  slug?: string;
  description: string;
  thumbnailUrl: string;
  tags: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  problem?: string;
  approach?: string;
  result?: string;
}

export interface SkillItem {
  _id: string;
  name: string;
  category?: string;
  proficiency?: number;
  iconName?: string;
  iconUrl?: string;
}

export interface MessageItem {
  _id: string;
  name: string;
  email: string;
  reason?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface TestimonialItem {
  _id: string;
  clientName: string;
  clientRole: string;
  clientAvatarUrl?: string;
  projectName: string;
  platform: string;
  rating: number;
  review: string;
  featured: boolean;
}

export interface CertificationItem {
  _id: string;
  title: string;
  issuer: string;
  date?: string;
  link: string;
  featured: boolean;
  order: number;
}

export interface AlertState {
  type: "success" | "error";
  text: string;
}
