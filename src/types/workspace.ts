export type WorkStage = "QUEUED" | "IN_PROGRESS" | "SHIPPED";
export type PriorityLevel = "LOW" | "MEDIUM" | "HIGH";
export type ActiveTab = "overview" | "boards" | "telemetry";

export interface WorkItem {
  id: string;
  title: string;
  owner: string;
  team: "Frontend" | "Platform" | "Design";
  stage: WorkStage;
  priority: PriorityLevel;
  latencyMs: number;
  updatedAt: string;
}

export interface TelemetryPoint {
  label: string;
  throughput: number;
  errorRate: number;
}

export interface WorkspaceSummary {
  totalItems: number;
  shippedCount: number;
  inProgressCount: number;
  completionRate: number;
  avgLatencyMs: number;
}
