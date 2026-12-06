// The hero already states the role and core stack, and Experience covers the
// timeline, so About focuses on how Jitendra works.
const about = {
  name: "Jitendra Maddi",
  // 480px square web copy (76 KB). The 3.1 MB original, public/profile_pic.jpg,
  // is still in git history.
  photo: "/profile-photo.jpg",
  summary: [
    "I enjoy owning features end to end: designing REST and GraphQL APIs, building secure authentication, crafting the interface and shipping it through CI/CD pipelines.",
    "I care about software that stays reliable and easy to maintain, which is why I lean on reusable components and a clean, modular architecture. Outside my day job, I build cross-platform mobile apps with Flutter.",
  ],
  // Kept short so all three fit in one row on phones.
  facts: [
    { label: "Experience", value: "2 years" },
    { label: "Apps shipped", value: "4" },
    { label: "Based in", value: "Vizag" },
  ],
};

type Role = {
  title: string;
  period: string;
  points: string[];
  stack: string[];
};

type Company = {
  company: string;
  location: string;
  roles: Role[];
};

const experience: Company[] = [
  {
    company: "Aegion Dynamic Solutions",
    location: "Remote",
    roles: [
      {
        title: "Software Development Engineer",
        period: "Aug 2025 – Present",
        points: [
          "Led the development and deployment of 4 production-grade projects on the Nimbus framework, delivering scalable, secure customer-facing applications.",
          "Improved development workflows by designing scalable architectures, optimizing APIs and supporting cloud deployments.",
        ],
        stack: [
          "React",
          "Next.js",
          "Node.js",
          "TypeScript",
          "PostgreSQL",
          "AWS",
          "GraphQL",
          "Docker",
        ],
      },
      {
        title: "Frontend Developer Intern",
        period: "Feb 2025 – Aug 2025",
        points: [
          "Resolved bugs and shipped feature enhancements across 4+ Nimbus-based applications, improving stability.",
          "Built 20+ reusable Nimbus shadcn/ui components with backend API integration.",
        ],
        stack: ["React", "shadcn/ui", "Tailwind CSS"],
      },
    ],
  },
  {
    company: "Facttwin",
    location: "On-site · Visakhapatnam",
    roles: [
      {
        title: "SDE Intern",
        period: "Jul 2024 – Feb 2025",
        points: [
          "Contributed to 2 web apps under the mentorship of senior engineers.",
          "Developed application features and integrated APIs in an Agile team.",
        ],
        stack: ["React", "NestJS", "MongoDB", "SQL", "Git", "GitHub"],
      },
    ],
  },
];

const education = {
  degree: "B.Tech CSM",
  school: "Raghu Engineering College, Visakhapatnam",
  period: "Nov 2021 – Apr 2025",
  grade: "CGPA 9.22 / 10",
};

const highlights: { title: string; detail: string }[] = [
  {
    title: "GDSC Android Technical Lead",
    detail:
      "Core team member at Google Developer Student Clubs (2023–24), leading technical initiatives and mentoring students.",
  },
  {
    title: "HackOverFlow 2.0 · Top 10",
    detail: "National-level app development hackathon at PHOC College.",
  },
];

export { about, experience, education, highlights };
export type { Company, Role };
