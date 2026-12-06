import { SiteNav } from "@/components/home/site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          className="flex h-11 min-w-11 items-center text-lg font-semibold tracking-tight"
          aria-label="Back to top"
        >
          JM<span className="text-emerald-500">.</span>
        </a>
        <SiteNav />
      </div>
    </header>
  );
}
