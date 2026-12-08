export type ProjectCategory = "company" | "personal";

export interface Project {
  id: string;
  title: string;
  intro?: string[];
  description: string;
  longDescription?: string;
  highlights?: string[];
  category: ProjectCategory;
  techStack: string[];
  githubUrl?: string;
  deployUrl?: string;
  keywords: string[];
  period: string;
  images?: string[];
}
