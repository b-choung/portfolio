export type EmploymentType = "full-time" | "internship";

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  /** Already true of `role` ("선임"/"사원" vs "인턴") — labeled, not invented. */
  employmentType: EmploymentType;
  current?: boolean;
  description: string;
  techStack?: string[];
}
