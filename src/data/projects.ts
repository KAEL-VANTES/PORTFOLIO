export interface ProjectItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

/**
 * Selected projects.
 * Add real `liveUrl` and `githubUrl` values when deployed/published.
 * Do not add placeholder or fabricated URLs.
 */
export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "Smart Typing App",
    description: "An interactive typing practice application.",
    image: "/images/projects/smart-typing-app.jpg",
    imageAlt: "Smart Typing App visual concept featuring a dark illuminated keyboard interface",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
];
