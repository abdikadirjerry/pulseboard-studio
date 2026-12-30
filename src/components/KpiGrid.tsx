import type { WorkspaceSummary } from "../types/workspace.ts";

export function KpiGrid({ summary }: { summary: WorkspaceSummary }) {
  const cards = [
    { label: "Total Items", value: String(summary.totalItems), note: "Active backlog" },
    { label: "Shipped", value: String(summary.shippedCount), note: "Production ready" },
    { label: "Completion", value: `${summary.completionRate}%`, note: "Stage ratio" },
    { label: "Avg Latency", value: `${summary.avgLatencyMs}ms`, note: "UI render budget" },
  ];

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {card.label}
          </p>
          <p className="mt-2 text-2xl font-bold text-white">{card.value}</p>
          <p className="mt-1 text-xs text-sky-400">{card.note}</p>
        </div>
      ))}
    </section>
  );
}
