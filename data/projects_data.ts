type Project = {
  title: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  period?: string;
};

const featuredProjects: Project[] = [
  {
    title: "Online Shopping Application",
    period: "2025 – 2026",
    description:
      "Cross-platform e-commerce app with a modular, feature-based architecture. GetX handles state, dependency injection and navigation, and Firebase powers auth, the product catalog, cart, wishlist, reviews and user profiles.",
    stack: ["Flutter", "Dart", "GetX", "Firebase"],
    githubUrl: "https://github.com/Jitendra797/online_shopping",
  },
  {
    title: "Blog Post Platform",
    period: "2025",
    description:
      "Scalable backend API for a blogging platform, with RESTful endpoints for content management, a modular NestJS architecture and MongoDB for persistence.",
    stack: ["NestJS", "MongoDB", "TypeScript", "REST"],
    githubUrl: "https://github.com/Jitendra797/blog-post",
  },
];

const otherProjects: Project[] = [
  {
    title: "Insta Pro",
    description: "Instagram-style social app with a Flutter frontend and a NestJS backend.",
    stack: ["Flutter", "NestJS"],
    githubUrl: "https://github.com/Jitendra797/Insta-Pro",
  },
  {
    title: "Readme Generator",
    description: "Generates a README file for a project from its GitHub link.",
    stack: [],
    githubUrl: "https://github.com/Jitendra797/ReadmeGenerator",
  },
  {
    title: "Hashnode",
    description: "Social platform for publishing and sharing articles.",
    stack: [],
    githubUrl: "https://github.com/Jitendra797/hashnode",
  },
  {
    title: "Duolingo Clone",
    description: "Language-learning app modeled on Duolingo, built with React Native and Expo.",
    stack: ["React Native", "Expo"],
    githubUrl: "https://github.com/Jitendra797/Duolingo",
  },
  {
    title: "ToDo App",
    description: "Task manager with intuitive navigation and clear task organization.",
    stack: ["Flutter"],
    githubUrl: "https://github.com/Jitendra797/Flutter_ToDoApp",
  },
];

const githubProfile = "https://github.com/Jitendra797?tab=repositories";

export { featuredProjects, otherProjects, githubProfile };
export type { Project };
