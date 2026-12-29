export interface JourneyStep {
  index: string;
  title: string;
  phase: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    index: "01",
    title: "Started learning web development.",
    phase: "Foundation",
  },
  {
    index: "02",
    title: "Learned HTML and CSS.",
    phase: "Markup & Layout",
  },
  {
    index: "03",
    title: "Developed JavaScript fundamentals.",
    phase: "Core Logic",
  },
  {
    index: "04",
    title: "Started building interactive applications.",
    phase: "Practice",
  },
  {
    index: "05",
    title: "Progressed into React and Next.js.",
    phase: "Modern Frontend",
  },
  {
    index: "06",
    title: "Explored backend development with Node.js.",
    phase: "Server Side",
  },
  {
    index: "07",
    title: "Began exploring AI Engineering and application development.",
    phase: "Current Direction",
  },
];

export interface FutureInterest {
  id: string;
  title: string;
  tag: string;
}

export const FUTURE_INTERESTS: FutureInterest[] = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    tag: "Core Discipline",
  },
  {
    id: "game-development",
    title: "Game Development",
    tag: "Creative Focus",
  },
  {
    id: "application-development",
    title: "Application Development",
    tag: "Product Craft",
  },
  {
    id: "technology-entrepreneurship",
    title: "Technology Entrepreneurship",
    tag: "Long-Term Vision",
  },
];
