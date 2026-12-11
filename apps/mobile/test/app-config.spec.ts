import assert from "node:assert/strict";
import test from "node:test";
import appConfig from "../app.json";

test("mobile app is configured for Android and iOS", () => {
  assert.equal(appConfig.expo.android?.package, "com.rentalapp.mobile");
  assert.equal(appConfig.expo.ios?.bundleIdentifier, "com.rentalapp.mobile");
});
