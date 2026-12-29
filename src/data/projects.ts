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
  {
    number: "02",
    title: "Moha Calculator",
    description:
      "A calculator application built to practice programming logic and user interactions.",
    image: "/images/projects/moha-calculator.jpg",
    imageAlt: "Moha Calculator visual concept featuring a sleek dark-glass calculator surface",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "03",
    title: "Sport Management System",
    description:
      "A sports management web application developed using Next.js.",
    image: "/images/projects/sport-management-system.jpg",
    imageAlt: "Sport Management System visual concept featuring an isometric tactical field grid",
    technologies: ["Next.js", "React", "JavaScript"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "04",
    title: "To-Do Application",
    description:
      "A task management application demonstrating interactive interfaces and application state.",
    image: "/images/projects/todo-application.jpg",
    imageAlt: "To-Do Application visual concept featuring layered dark glass task cards",
    technologies: ["JavaScript", "React", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "05",
    title: "Rock Paper Scissors",
    description:
      "An interactive browser game featuring score tracking and automatic play.",
    image: "/images/projects/rock-paper-scissors.jpg",
    imageAlt: "Rock Paper Scissors visual concept featuring three sculptural dark glass discs",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    number: "06",
    title: "E-commerce Clone",
    description: "An educational e-commerce development project.",
    image: "/images/projects/ecommerce-clone.jpg",
    imageAlt: "E-commerce Clone visual concept featuring floating storefront product cards",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "",
    githubUrl: "",
  },
];
