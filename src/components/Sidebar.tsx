import { Activity, FolderKanban, Layers, RotateCcw } from "lucide-react";
import type { ActiveTab } from "../types/workspace.ts";

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onReset: () => void;
}

export function Sidebar({ activeTab, onSelectTab, onReset }: SidebarProps) {
  const nav = [
    { id: "overview" as const, label: "Overview", icon: Layers },
    { id: "boards" as const, label: "Work Boards", icon: FolderKanban },
    { id: "telemetry" as const, label: "Telemetry", icon: Activity },
  ];

  return (
    <aside className="flex w-full flex-col justify-between border-b border-slate-800 bg-slate-900/90 p-4 md:w-64 md:border-r md:border-b-0">
      <div>
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-slate-950 font-black">
            PB
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-white">PulseBoard</p>
            <p className="text-[11px] text-slate-400">React + TS Studio</p>
          </div>
        </div>

        <nav className="mt-6 flex gap-1 md:flex-col">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <button
        onClick={onReset}
        className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset Seed Data
      </button>
    </aside>
  );
}
