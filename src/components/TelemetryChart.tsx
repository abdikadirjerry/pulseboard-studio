import type { TelemetryPoint } from "../types/workspace.ts";

export function TelemetryChart({ points }: { points: TelemetryPoint[] }) {
  const max = Math.max(...points.map((p) => p.throughput), 1);

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">Weekly Throughput</h2>
          <p className="text-xs text-slate-400">Requests/min across active environments</p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
          Healthy
        </span>
      </div>
      <div className="grid grid-cols-7 items-end gap-3 pt-4" style={{ height: 180 }}>
        {points.map((pt) => {
          const pct = Math.max(12, Math.round((pt.throughput / max) * 100));
          return (
            <div key={pt.label} className="flex h-full flex-col items-center justify-end gap-2">
              <div
                className="w-full rounded-t-md bg-sky-500/80 transition-all"
                style={{ height: `${pct}%` }}
                title={`${pt.label}: ${pt.throughput} req/m`}
              />
              <span className="text-xs text-slate-400">{pt.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
