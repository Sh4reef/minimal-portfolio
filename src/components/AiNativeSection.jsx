const AI_TOOLS = [
  {
    name: "Google Antigravity",
    role: "Agentic IDE",
    detail: "Multi-agent orchestration & autonomous full-stack execution.",
  },
  {
    name: "Claude Code",
    role: "Terminal Agent",
    detail: "Deep codebase reasoning, refactoring, and architectural iteration.",
  },
  {
    name: "OpenAI Codex",
    role: "Autonomous Coding",
    detail: "Parallel task delegation, PR generation, and automated testing.",
  },
  {
    name: "Cursor",
    role: "AI-First Editor",
    detail: "Real-time flow-state editing, inline diffs, and rapid UI crafting.",
  },
  {
    name: "Perplexity",
    role: "Deep Research",
    detail: "Grounded technical discovery, API verification, and synthesis.",
  },
];

export default function AiNativeSection({ compact = false }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/75 backdrop-blur-sm p-6 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
            AI-Native Engineering
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Human Taste × Agentic Velocity
        </span>
      </div>

      <p className="text-slate-700 text-base leading-relaxed mb-5">
        I build software as an{" "}
        <span className="font-semibold text-slate-950">AI-native developer</span>
        —pairing frontend &amp; systems craft with autonomous AI coding agents
        and research workflows to ship production interfaces faster.
      </p>

      <div
        className={`grid gap-2.5 ${
          compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {AI_TOOLS.map((tool, index) => (
          <div
            key={tool.name}
            className={`group rounded-xl border border-slate-200/70 bg-slate-50/60 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all duration-300 px-3.5 py-3 ${
              index === AI_TOOLS.length - 1 ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                {tool.name}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white border border-slate-200/80 text-slate-500">
                {tool.role}
              </span>
            </div>
            {!compact && (
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {tool.detail}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
