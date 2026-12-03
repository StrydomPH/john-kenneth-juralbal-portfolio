// Groups and items must match docs/reference_md/07-skills.md's table,
// which the spec says matches the resume (that spec's "Done when").
//
// Once the site is live, move TypeScript/Next.js/Tailwind CSS out of
// "Currently Learning" into the real groups below and update the resume
// and LinkedIn at the same time (07-skills.md).
export type SkillGroup = {
  name: string;
  items: string[];
  variant: "using" | "learning";
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    items: ["JavaScript", "SQL (PostgreSQL)", "HTML", "CSS"],
    variant: "using",
  },
  {
    name: "Web Development",
    items: ["React (Vite)", "Node.js", "Express", "REST APIs"],
    variant: "using",
  },
  {
    name: "Deployment and Tools",
    items: [
      "Git and GitHub",
      "Linux (Ubuntu) server setup",
      "Nginx",
      "PM2",
      "Let's Encrypt SSL",
    ],
    variant: "using",
  },
  {
    name: "AI-Assisted Development",
    items: ["Claude Code"],
    variant: "using",
  },
  {
    name: "Currently Learning",
    items: ["TypeScript", "Next.js", "Tailwind CSS", "Docker"],
    variant: "learning",
  },
];
