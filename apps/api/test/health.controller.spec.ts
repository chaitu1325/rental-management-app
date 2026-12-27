import assert from "node:assert/strict";
import test from "node:test";
import { HealthController } from "../src/health.controller.js";

test("health endpoint reports the API as ready", () => {
  const response = new HealthController().getHealth();

  assert.equal(response.status, "ok");
  assert.equal(response.service, "rental-management-api");
  assert.ok(Number.isNaN(Date.parse(response.timestamp)) === false);
});
