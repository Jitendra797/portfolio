"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navLinks } from "@/data/home_data";

// Returns the id of the section currently being read: the last section whose
// top has passed 40% of the viewport, or the final section at the page bottom.
function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );

    // Scroll events already fire at most once per frame, and this reads only
    // a handful of positions, so it runs directly in the handler.
    const update = () => {
      const root = document.documentElement;
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
        setActive(sections.at(-1)?.id ?? null);
        return;
      }
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}

export function SiteNav() {
  const active = useActiveSection();
  const isActive = (href: string) => href === `#${active}`;

  return (
    <nav className="flex items-center gap-1" aria-label="Main">
      <ul className="hidden items-center sm:flex">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={isActive(link.href) ? "true" : undefined}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                isActive(link.href)
                  ? "text-emerald-400"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11 sm:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          {navLinks.map((link) => (
            <DropdownMenuItem key={link.href} asChild className="min-h-11 py-3">
              <a
                href={link.href}
                aria-current={isActive(link.href) ? "true" : undefined}
                className={isActive(link.href) ? "text-emerald-400" : undefined}
              >
                {link.label}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}
