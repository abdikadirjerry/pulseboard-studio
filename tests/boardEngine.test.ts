import test from "node:test";
import assert from "node:assert/strict";
import { SEED_WORK_ITEMS } from "../src/data/seedItems.ts";
import {
  advanceWorkStage,
  filterWorkItems,
  summarizeWorkspace,
} from "../src/engine/boardEngine.ts";

test("advanceWorkStage cycles QUEUED -> IN_PROGRESS -> SHIPPED", () => {
  const queued = SEED_WORK_ITEMS[4];
  const inProg = advanceWorkStage(queued);
  const shipped = advanceWorkStage(inProg);
  assert.equal(queued.stage, "QUEUED");
  assert.equal(inProg.stage, "IN_PROGRESS");
  assert.equal(shipped.stage, "SHIPPED");
});

test("filterWorkItems filters by stage and query", () => {
  const shipped = filterWorkItems(SEED_WORK_ITEMS, "", "SHIPPED");
  assert.equal(shipped.length, 2);
  const match = filterWorkItems(SEED_WORK_ITEMS, "sparkline", "ALL");
  assert.equal(match.length, 1);
  assert.equal(match[0].id, "PB-104");
});

test("summarizeWorkspace computes counts and completion rate", () => {
  const summary = summarizeWorkspace(SEED_WORK_ITEMS);
  assert.equal(summary.totalItems, 5);
  assert.equal(summary.shippedCount, 2);
  assert.equal(summary.completionRate, 40);
});
