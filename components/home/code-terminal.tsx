export function CodeTerminal() {
  return (
    <div className="animate-fade-in-up w-full overflow-hidden rounded-xl border border-border bg-card text-left shadow-lg">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          developer.ts
        </span>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
        <code>
          <span className="text-muted-foreground">const </span>
          <span className="text-sky-400">developer</span>
          <span className="text-muted-foreground">{" = {\n"}</span>
          <span className="text-muted-foreground">{"  "}</span>
          <span className="text-emerald-400">name</span>
          <span className="text-muted-foreground">: </span>
          <span className="text-amber-300">&apos;Jitendra Maddi&apos;</span>
          <span className="text-muted-foreground">{",\n"}</span>
          <span className="text-muted-foreground">{"  "}</span>
          <span className="text-emerald-400">role</span>
          <span className="text-muted-foreground">: </span>
          <span className="text-amber-300">
            &apos;Software Development Engineer&apos;
          </span>
          <span className="text-muted-foreground">{",\n"}</span>
          <span className="text-muted-foreground">{"  "}</span>
          <span className="text-emerald-400">stack</span>
          <span className="text-muted-foreground">: [</span>
          <span className="text-amber-300">&apos;React&apos;</span>
          <span className="text-muted-foreground">, </span>
          <span className="text-amber-300">&apos;Next.js&apos;</span>
          <span className="text-muted-foreground">, </span>
          <span className="text-amber-300">&apos;TypeScript&apos;</span>
          <span className="text-muted-foreground">, </span>
          <span className="text-amber-300">&apos;AWS&apos;</span>
          <span className="text-muted-foreground">{"],\n"}</span>
          <span className="text-muted-foreground">{"  "}</span>
          <span className="text-emerald-400">focus</span>
          <span className="text-muted-foreground">: </span>
          <span className="text-amber-300">
            &apos;Scalable full-stack apps&apos;
          </span>
          <span className="text-muted-foreground">{",\n"}</span>
          <span className="text-muted-foreground">{"  "}</span>
          <span className="text-emerald-400">available</span>
          <span className="text-muted-foreground">: </span>
          <span className="text-sky-400">true</span>
          <span className="text-muted-foreground">{",\n};\n\n"}</span>
          <span className="text-purple-400">console</span>
          <span className="text-muted-foreground">.</span>
          <span className="text-sky-400">log</span>
          <span className="text-muted-foreground">(</span>
          <span className="text-sky-400">developer</span>
          <span className="text-muted-foreground">.</span>
          <span className="text-emerald-400">name</span>
          <span className="text-muted-foreground">);</span>
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-foreground/80 animate-caret-blink align-middle" />
        </code>
      </pre>
    </div>
  );
}
