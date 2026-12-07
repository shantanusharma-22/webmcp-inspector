import { Activity, Play, TreePine } from "lucide-react";

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400" />
          <h1 className="text-sm font-semibold">WebMCP Inspector</h1>
        </div>
        <span className="rounded bg-slate-900 px-2 py-0.5 text-xs text-slate-400">
          DevTools Panel Ready
        </span>
      </header>

      <main className="grid flex-1 gap-4 p-4 md:grid-cols-2">
        <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <TreePine className="h-3.5 w-3.5 text-sky-400" />
            Exposed Action Tree
          </div>
          <p className="text-sm text-slate-400">
            Waiting for WebMCP endpoints (<code className="text-slate-200">snapshot</code>,{" "}
            <code className="text-slate-200">query</code>,{" "}
            <code className="text-slate-200">act</code>) on the inspected tab.
          </p>
        </section>

        <section className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <Play className="h-3.5 w-3.5 text-emerald-400" />
            Interactive Runner
          </div>
          <p className="text-sm text-slate-400">
            Select a discovered WebMCP control to inspect its JSON Schema and
            trigger calls without wiring an LLM agent loop.
          </p>
        </section>
      </main>
    </div>
  );
}
