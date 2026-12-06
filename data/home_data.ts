import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

// Live site address, used for link previews. Update it if the domain changes.
const siteUrl = "https://portfolio-website-tawny-one-93.vercel.app";

const email = "jitendramaddi7@gmail.com";

const socialLinks: { name: string; icon: LucideIcon; href: string }[] = [
  { name: "Email", icon: Mail, href: `mailto:${email}` },
  { name: "GitHub", icon: Github, href: "https://github.com/Jitendra797" },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/jitendra-maddi/",
  },
];

const navLinks: { label: string; href: string }[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export { siteUrl, email, socialLinks, navLinks };
