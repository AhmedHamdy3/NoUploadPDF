import type { ToolDefinition } from "@/lib/tool-registry";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = tool.icon;
  return (
    <li className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-[0_2px_8px_0_rgb(0_0_0/0.015)] transition-colors hover:border-teal-700/30">
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
        {tool.status === "coming-soon" && <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[10px] font-medium tracking-wide text-stone-500">Coming soon</span>}
      </div>
      <h4 className="mb-2 text-base font-semibold tracking-tight text-stone-800">{tool.name}</h4>
      <p className="text-[13px] leading-relaxed text-stone-500">{tool.description}</p>
    </li>
  );
}
