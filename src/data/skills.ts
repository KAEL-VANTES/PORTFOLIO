export const ABOUT_TECHNOLOGIES = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "HTML",
  "CSS",
  "Git",
  "GitHub",
] as const;

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    description: "Core languages and web standards",
    items: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Component architecture and modern interfaces",
    items: ["React", "Next.js"],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Server runtime and data exchange fundamentals",
    items: ["Node.js", "REST API fundamentals", "JSON"],
  },
  {
    id: "database",
    label: "Database",
    description:
      "Backend platforms that store and manage the information your application needs",
    items: ["PostgreSQL", "Supabase"],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Version control, environment, and build workflow",
    items: ["Git", "GitHub", "VS Code", "Vite", "npm"],
  },
];
