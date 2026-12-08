export type EmploymentType = "full-time" | "internship";

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  employmentType: "full-time" | "internship";
  current?: boolean;
  description: string;
  did: string[];
}
