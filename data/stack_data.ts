type TechIcon = {
  icon: string;
  // White variant for logos that are black by design, used in dark mode.
  darkIcon?: string;
};

const icon = (file: string): string => `/svg-icons/${encodeURIComponent(file)}`;

const techIcons: Record<string, TechIcon> = {
  "Android Studio": { icon: icon("Android Studio.svg") },
  AWS: { icon: icon("aws.svg"), darkIcon: icon("aws-dark.svg") },
  C: { icon: icon("C.svg") },
  Dart: { icon: icon("Dart.svg") },
  Docker: { icon: icon("docker.svg") },
  FastAPI: { icon: icon("FastAPI.svg") },
  Firebase: { icon: icon("Firebase.svg") },
  Flutter: { icon: icon("flutter.svg") },
  Git: { icon: icon("git.svg") },
  GitHub: { icon: icon("GitHub.svg"), darkIcon: icon("GitHub-dark.svg") },
  "GitHub Actions": { icon: icon("GitHub Actions.svg") },
  GraphQL: { icon: icon("GraphQL.svg") },
  Java: { icon: icon("Java.svg") },
  JavaScript: { icon: icon("JavaScript.svg") },
  Linux: { icon: icon("Linux.svg") },
  MongoDB: { icon: icon("MongoDB.svg") },
  NestJS: { icon: icon("Nest.js.svg") },
  "Next.js": { icon: icon("nextjs.svg"), darkIcon: icon("nextjs-dark.svg") },
  "Node.js": { icon: icon("Node.js.svg") },
  PostgreSQL: { icon: icon("PostgresSQL.svg") },
  Postman: { icon: icon("Postman.svg") },
  Python: { icon: icon("Python.svg") },
  React: { icon: icon("react.svg") },
  "Tailwind CSS": { icon: icon("Tailwind CSS.svg") },
  Terraform: { icon: icon("HashiCorp Terraform.svg") },
  TypeScript: { icon: icon("typescript.svg") },
  "VS Code": { icon: icon("Visual Studio Code (VS Code).svg") },
};

// Mirrors the skills on the resume. Names without an icon render as text only.
const stackGroups: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C", "Dart", "SQL"],
  },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "NestJS", "GraphQL", "FastAPI"] },
  { title: "Mobile", items: ["Flutter", "Android Studio"] },
  {
    title: "Cloud and DevOps",
    items: ["AWS", "Docker", "Terraform", "GitHub Actions", "Linux"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
];

export { techIcons, stackGroups };
export type { TechIcon };
