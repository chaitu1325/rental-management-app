import assert from "node:assert/strict";
import test from "node:test";
import { appInfo } from "../src/app-info.js";

test("web application exposes its product identity", () => {
  assert.equal(appInfo.name, "Rental Management");
  assert.ok(appInfo.description.length > 0);
});
