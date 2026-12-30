import type { WorkItem, WorkStage, WorkspaceSummary } from "../types/workspace.ts";

const NEXT_STAGE: Record<WorkStage, WorkStage> = {
  QUEUED: "IN_PROGRESS",
  IN_PROGRESS: "SHIPPED",
  SHIPPED: "QUEUED",
};

export function advanceWorkStage(item: WorkItem): WorkItem {
  return {
    ...item,
    stage: NEXT_STAGE[item.stage],
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

export function filterWorkItems(
  items: WorkItem[],
  query: string,
  stage: WorkStage | "ALL"
): WorkItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    const stageOk = stage === "ALL" || item.stage === stage;
    const textOk =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.owner.toLowerCase().includes(normalized) ||
      item.id.toLowerCase().includes(normalized);
    return stageOk && textOk;
  });
}

export function summarizeWorkspace(items: WorkItem[]): WorkspaceSummary {
  const totalItems = items.length;
  const shippedCount = items.filter((i) => i.stage === "SHIPPED").length;
  const inProgressCount = items.filter((i) => i.stage === "IN_PROGRESS").length;
  const completionRate =
    totalItems === 0 ? 0 : Math.round((shippedCount / totalItems) * 100);
  const avgLatencyMs =
    totalItems === 0
      ? 0
      : Math.round(items.reduce((sum, i) => sum + i.latencyMs, 0) / totalItems);
  return {
    totalItems,
    shippedCount,
    inProgressCount,
    completionRate,
    avgLatencyMs,
  };
}
