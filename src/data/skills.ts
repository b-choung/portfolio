import { SkillCategory } from "@/types/skill";

// Same technologies as before, regrouped by what they're reached for
// instead of by language/frontend/tools — see AboutToolbox.
export const skillCategories: SkillCategory[] = [
  {
    id: "building",
    label: "Building things",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Recoil",
      "Zustand",
      "MobX",
      "SWR",
      "TanStack Query",
      "React Table",
      "i18next",
    ],
  },
  {
    id: "styling",
    label: "Making it look good",
    skills: [
      "Tailwind CSS",
      "shadcn/ui",
      "styled-components",
      "SCSS",
      "HTML",
      "CSS",
    ],
  },
  {
    id: "motion",
    label: "Making it move",
    skills: [
      "Three.js",
      "React Three Fiber",
      "Canvas API",
      "Motion(Framer Motion)",
      "React Spring",
      "Chart.js",
      "Recharts",
    ],
  },
  {
    id: "backend",
    label: "Making it run",
    skills: ["Next.js API Routes", "Supabase", "Vercel", "Netlify"],
  },
  {
    id: "ai",
    label: "Making it with AI",
    skills: ["Claude API", "Claude Code", "GitHub Copilot"],
  },
  {
    id: "collaboration",
    label: "Making it together",
    skills: [
      "Git",
      "Jira",
      "Confluence",
      "Swagger",
      "Postman",
      "Lighthouse",
      "Google Analytics",
      "Notion",
      "Figma",
      "Slack",
    ],
  },
];
