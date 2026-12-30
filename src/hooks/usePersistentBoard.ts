import { useEffect, useState } from "react";
import { SEED_WORK_ITEMS } from "../data/seedItems.ts";
import { advanceWorkStage } from "../engine/boardEngine.ts";
import type { WorkItem } from "../types/workspace.ts";

const STORAGE_KEY = "pulseboard_studio_items_v1";

export function usePersistentBoard() {
  const [items, setItems] = useState<WorkItem[]>(() => {
    if (typeof window === "undefined") return SEED_WORK_ITEMS;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as WorkItem[]) : SEED_WORK_ITEMS;
    } catch {
      return SEED_WORK_ITEMS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }, [items]);

  function cycleStage(id: string) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? advanceWorkStage(item) : item))
    );
  }

  function addItem(title: string, owner: string, team: WorkItem["team"]) {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const next: WorkItem = {
      id: `PB-${Math.floor(200 + Math.random() * 799)}`,
      title: cleanTitle,
      owner: owner.trim() || "Unassigned",
      team,
      stage: "QUEUED",
      priority: "MEDIUM",
      latencyMs: 130,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setItems((prev) => [next, ...prev]);
  }

  function resetBoard() {
    setItems(SEED_WORK_ITEMS);
  }

  return { items, cycleStage, addItem, resetBoard };
}
