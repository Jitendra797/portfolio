import { Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";

const achievements: { title: string; description: string }[] = [
  {
    title: "Google Developer Student Clubs",
    description:
      "Core Team Member and Android Technical Lead at Raghu Engineering College (2023-2024), leading technical initiatives and mentoring students",
  },
  {
    title: "HackOverFlow 2.0",
    description:
      "Achieved Top 10 at national-level app development hackathon at PHOC College",
  },
  {
    title: "Topper - CSM Branch (B.Tech 1st Year)",
    description:
      "Awarded with a certificate and memento for securing the highest CGPA in the CSM branch during B.Tech 1st year.",
  },
];

const socialLinks: {
  name: string;
  icon: any;
  href: string;
  hoverColor: string;
}[] = [
  {
    name: "Email",
    icon: Mail,
    href: "mailto:jitendramaddi7@gmail.com",
    hoverColor: "hover:text-blue-500 hover:border-blue-500",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/Jitendra797",
    hoverColor: "hover:text-violet-500 hover:border-violet-500",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/jitendra-maddi/",
    hoverColor: "hover:text-blue-600 hover:border-blue-600",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/33_kittu_/",
    hoverColor: "hover:text-pink-600 hover:border-pink-600",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://x.com/MaddiKittu",
    hoverColor: "hover:text-sky-500 hover:border-sky-500",
  },
];

const heroTechIcons: { name: string; icon: string }[] = [
  { name: "Angular", icon: "/svg-icons/angular.svg" },
  { name: "AWS", icon: "/svg-icons/aws.svg" },
  { name: "Bash", icon: "/svg-icons/Bash.svg" },
  { name: "C", icon: "/svg-icons/C.svg" },
  { name: "CSS3", icon: "/svg-icons/CSS3.svg" },
  { name: "Dart", icon: "/svg-icons/Dart.svg" },
  { name: "Django", icon: "/svg-icons/Django.svg" },
  { name: "Docker", icon: "/svg-icons/docker.svg" },
  { name: "FastAPI", icon: "/svg-icons/FastAPI.svg" },
  { name: "Figma", icon: "/svg-icons/Figma.svg" },
  { name: "Firebase", icon: "/svg-icons/Firebase.svg" },
  { name: "Flutter", icon: "/svg-icons/flutter.svg" },
  { name: "Git", icon: "/svg-icons/git.svg" },
  { name: "GitHub", icon: "/svg-icons/GitHub.svg" },
  { name: "GitHub Actions", icon: "/svg-icons/GitHub%20Actions.svg" },
  { name: "Google Cloud", icon: "/svg-icons/Google%20Cloud.svg" },
  { name: "GraphQL", icon: "/svg-icons/GraphQL.svg" },
  { name: "Terraform", icon: "/svg-icons/HashiCorp%20Terraform.svg" },
  { name: "HTML5", icon: "/svg-icons/HTML5.svg" },
  { name: "Java", icon: "/svg-icons/Java.svg" },
  { name: "JavaScript", icon: "/svg-icons/JavaScript.svg" },
  { name: "Linux", icon: "/svg-icons/Linux.svg" },
  { name: "MongoDB", icon: "/svg-icons/MongoDB.svg" },
  { name: "MySQL", icon: "/svg-icons/MySQL.svg" },
  { name: "NestJS", icon: "/svg-icons/Nest.js.svg" },
  { name: "Next.js", icon: "/svg-icons/nextjs.svg" },
  { name: "Node.js", icon: "/svg-icons/Node.js.svg" },
  { name: "PostgreSQL", icon: "/svg-icons/PostgresSQL.svg" },
  { name: "Postman", icon: "/svg-icons/Postman.svg" },
  { name: "Python", icon: "/svg-icons/Python.svg" },
  { name: "React", icon: "/svg-icons/react.svg" },
  { name: "Tailwind CSS", icon: "/svg-icons/Tailwind%20CSS.svg" },
  { name: "TypeScript", icon: "/svg-icons/typescript.svg" },
  {
    name: "VS Code",
    icon: "/svg-icons/Visual%20Studio%20Code%20(VS%20Code).svg",
  },
];

export { achievements, socialLinks, heroTechIcons };
