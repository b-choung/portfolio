import { SkillCategory } from "@/types/skill";

// Same technologies as before, regrouped by what they're reached for
// instead of by language/frontend/tools — see AboutToolbox.
export const skillCategories: SkillCategory[] = [
  {
    id: "building",
    label: "Building things",
    skills: ["TypeScript", "JavaScript", "React", "Next.js", "Recoil", "SWR", "Tanstack Query"],
  },
  {
    id: "styling",
    label: "Making it look good",
    skills: ["Tailwind CSS", "styled-components", "SCSS", "HTML", "CSS"],
  },
  {
    id: "motion",
    label: "Making it move",
    skills: ["Canvas API", "Chart.js", "Motion(Framer Motion)", "Three.js"],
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
      "Netlify",
      "Claude Code",
      "GitHub Copilot",
      "Lighthouse",
      "Google Analytics",
      "Notion",
      "Figma",
      "Slack",
    ],
  },
];
