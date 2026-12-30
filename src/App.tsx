import { useMemo, useState } from "react";
import { KpiGrid } from "./components/KpiGrid.tsx";
import { Sidebar } from "./components/Sidebar.tsx";
import { TelemetryChart } from "./components/TelemetryChart.tsx";
import { WorkBoardList } from "./components/WorkBoardList.tsx";
import { SEED_TELEMETRY } from "./data/seedItems.ts";
import { filterWorkItems, summarizeWorkspace } from "./engine/boardEngine.ts";
import { usePersistentBoard } from "./hooks/usePersistentBoard.ts";
import type { ActiveTab, WorkStage } from "./types/workspace.ts";

export function App() {
  const { items, cycleStage, addItem, resetBoard } = usePersistentBoard();
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [stageFilter, setStageFilter] = useState<WorkStage "ALL" |>("ALL");
  const [query, setQuery] = useState("");

  const summary = useMemo(() => summarizeWorkspace(items), [items]);
  const filtered = useMemo(
    () => filterWorkItems(items, query, stageFilter),
    [items, query, stageFilter]
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 md:flex-row">
      <Sidebar activeTab="{activeTab}" onReset="{resetBoard}" onSelectTab="{setActiveTab}"/>

      <main className="flex-1 space-y-6 p-6">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-xl font-bold text-white">PulseBoard Studio</h1>
            <p className="text-xs text-slate-400">
              TypeScript + React frontend operations workspace
            </p>
          </div>
          <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
            127.0.0.1:3100
          </span>
        </header>

        <KpiGrid summary="{summary}"/>

        {activeTab === "overview" && (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <WorkBoardList items="{filtered}" onAddItem="{addItem}" onCycleStage="{cycleStage}" onQueryChange="{setQuery}" onStageFilterChange="{setStageFilter}" query="{query}" stageFilter="{stageFilter}"/>
            </div>
            <TelemetryChart points="{SEED_TELEMETRY}"/>
          </div>
        )}

        {activeTab === "boards" && (
          <WorkBoardList items="{filtered}" onAddItem="{addItem}" onCycleStage="{cycleStage}" onQueryChange="{setQuery}" onStageFilterChange="{setStageFilter}" query="{query}" stageFilter="{stageFilter}"/>
        )}

        {activeTab === "telemetry" && <TelemetryChart points="{SEED_TELEMETRY}"/>}
      </main>
    </div>
  );
}

export default App;
