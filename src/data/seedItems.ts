import type { TelemetryPoint, WorkItem } from "../types/workspace.ts";

export const SEED_WORK_ITEMS: WorkItem[] = [
  {
    id: "PB-101",
    title: "Strict ESLint + TypeScript flat config migration",
    owner: "Amina Warsame",
    team: "Platform",
    stage: "SHIPPED",
    priority: "HIGH",
    latencyMs: 112,
    updatedAt: "2026-12-30",
  },
  {
    id: "PB-102",
    title: "Accessible keyboard shortcuts for board triage",
    owner: "Mohamed Jama",
    team: "Frontend",
    stage: "IN_PROGRESS",
    priority: "MEDIUM",
    latencyMs: 148,
    updatedAt: "2026-12-30",
  },
  {
    id: "PB-103",
    title: "Design token audit for high-contrast tables",
    owner: "Hodan Farah",
    team: "Design",
    stage: "SHIPPED",
    priority: "MEDIUM",
    latencyMs: 96,
    updatedAt: "2026-12-29",
  },
  {
    id: "PB-104",
    title: "Zero-dependency SVG sparkline renderer",
    owner: "Abdikadir Ali",
    team: "Frontend",
    stage: "IN_PROGRESS",
    priority: "HIGH",
    latencyMs: 124,
    updatedAt: "2026-12-30",
  },
  {
    id: "PB-105",
    title: "Offline localStorage snapshot export",
    owner: "Fadumo Hassan",
    team: "Platform",
    stage: "QUEUED",
    priority: "LOW",
    latencyMs: 180,
    updatedAt: "2026-12-28",
  },
];

export const SEED_TELEMETRY: TelemetryPoint[] = [
  { label: "Mon", throughput: 420, errorRate: 0.4 },
  { label: "Tue", throughput: 510, errorRate: 0.3 },
  { label: "Wed", throughput: 495, errorRate: 0.5 },
  { label: "Thu", throughput: 610, errorRate: 0.2 },
  { label: "Fri", throughput: 680, errorRate: 0.2 },
  { label: "Sat", throughput: 390, errorRate: 0.1 },
  { label: "Sun", throughput: 445, errorRate: 0.2 },
];
