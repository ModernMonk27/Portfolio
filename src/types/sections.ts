export type SectionId =
  | "about"
  | "experience"
  | "fullstack"
  | "agentic"
  | "tech-stack"
  | "achievements"
  | "blog"
  | "contact";

export const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "about", label: "About Me" },
  { id: "experience", label: "Experience" },
  { id: "fullstack", label: "Full Stack Projects" },
  { id: "agentic", label: "Agentic AI Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "achievements", label: "Achievements" },
  { id: "blog", label: "Tech Blog" },
  { id: "contact", label: "Contact" },
];
