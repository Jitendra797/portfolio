export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Jitendra Maddi</p>
        <p className="font-mono text-xs">Built with Next.js and Tailwind CSS</p>
      </div>
    </footer>
  );
}
