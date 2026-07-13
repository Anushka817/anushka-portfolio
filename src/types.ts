/**
 * Shared Type Definitions for Anushka Tomar's Premium Personal Portfolio
 */

export interface Skill {
  name: string;
  category: "Programming" | "Frameworks" | "Tools" | "Soft Skills";
  level: number; // 0 to 100 for percentage bar
  icon?: string; // name of Lucide icon to render
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  credentialId?: string;
  image: string; // URL or premium CSS styling
  skillsLearned: string[];
  link: string;
}

export interface TimelineItem {
  id: string;
  type: "Education" | "Experience" | "Achievement";
  title: string;
  subtitle: string;
  date: string;
  description: string;
  tags?: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  text: string;
}
