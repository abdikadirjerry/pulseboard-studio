import { ArrowRightCircle, Plus } from "lucide-react";
import { useState } from "react";
import type { WorkItem, WorkStage } from "../types/workspace.ts";

interface WorkBoardListProps {
  items: WorkItem[];
  stageFilter: WorkStage | "ALL";
  onStageFilterChange: (stage: WorkStage | "ALL") => void;
  query: string;
  onQueryChange: (q: string) => void;
  onCycleStage: (id: string) => void;
  onAddItem: (title: string, owner: string, team: WorkItem["team"]) => void;
}

const STAGE_STYLES: Record<WorkStage, string> = {
  QUEUED: "bg-slate-800 text-slate-300",
  IN_PROGRESS: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30",
  SHIPPED: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30",
};

export function WorkBoardList({
  items,
  stageFilter,
  onStageFilterChange,
  query,
  onQueryChange,
  onCycleStage,
  onAddItem,
}: WorkBoardListProps) {
  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState("Abdikadir Ali");
  const [team, setTeam] = useState<WorkItem["team"]>("Frontend");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAddItem(title, owner, team);
    setTitle("");
  }

  return (
    <section className="space-y-4">
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-4"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New work item title..."
          className="min-w-52 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
        />
        <input
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="Owner"
          className="w-40 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
        />
        <select
          value={team}
          onChange={(e) => setTeam(e.target.value as WorkItem["team"])}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        >
          <option value="Frontend">Frontend</option>
          <option value="Platform">Platform</option>
          <option value="Design">Design</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400"
        >
          <Plus className="h-4 w-4"/>
          Add
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by ID, title, or owner..."
          className="w-full max-w-xs rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
        />
        <div className="flex gap-1.5">
          {(["ALL", "QUEUED", "IN_PROGRESS", "SHIPPED"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onStageFilterChange(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                stageFilter === s
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              {s.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900/60">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-sky-400">{item.id}</span>
                <span className="text-xs text-slate-500">· {item.team}</span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-white">{item.title}</p>
              <p className="text-xs text-slate-400">Owner: {item.owner}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STAGE_STYLES[item.stage]}`}>
                {item.stage.replace("_", " ")}
              </span>
              <button
                onClick={() => onCycleStage(item.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
              >
                <ArrowRightCircle className="h-3.5 w-3.5"/>
                Advance
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="p-6 text-center text-sm text-slate-400">No work items match your filter.</p>
        )}
      </div>
    </section>
  );
}
