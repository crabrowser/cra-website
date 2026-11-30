import assert from "node:assert/strict";
import { test } from "node:test";
import { detectPlatform, isHandheld, otherDeviceActions } from "./platform.ts";

const ua = {
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15",
  macChrome: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1",
  ipadOld: "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  android: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36",
  windows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
  linux: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
  chromeos: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
};

test("a Mac keeps the download button", () => {
  assert.equal(detectPlatform(ua.mac, 0), "mac");
  assert.equal(detectPlatform(ua.macChrome, 0), "mac");
});

test("an iPad asking for the desktop site is told apart from a Mac by its touch screen", () => {
  assert.equal(detectPlatform(ua.mac, 5), "ipad");
  assert.equal(detectPlatform(ua.ipadOld, 5), "ipad");
});

test("phones and other computers", () => {
  assert.equal(detectPlatform(ua.iphone, 5), "iphone");
  assert.equal(detectPlatform(ua.android, 5), "android");
  assert.equal(detectPlatform(ua.windows, 0), "windows");
  assert.equal(detectPlatform(ua.linux, 0), "linux");
  assert.equal(detectPlatform(ua.chromeos, 0), "linux");
});

test("an unknown browser falls back to the Mac button", () => {
  assert.equal(detectPlatform("", 0), "mac");
  assert.equal(detectPlatform("curl/8.7.1", 0), "mac");
});

test("handhelds are the phones and tablets", () => {
  assert.deepEqual(
    (["mac", "iphone", "ipad", "android", "windows", "linux"] as const).filter(isHandheld),
    ["iphone", "ipad", "android"],
  );
});

test("iPhone and iPad: the App Store first on side a of the phone test, sending to the Mac first on side b", () => {
  for (const platform of ["iphone", "ipad"] as const) {
    assert.deepEqual(otherDeviceActions(platform), { pill: "app-store", line: "send" });
    assert.deepEqual(otherDeviceActions(platform, "a"), { pill: "app-store", line: "send" });
    assert.deepEqual(otherDeviceActions(platform, "b"), { pill: "send", line: "app-store" });
  }
});

test("Android sends, Windows and Linux copy, whatever the phone test says", () => {
  for (const v of ["a", "b"] as const) {
    assert.deepEqual(otherDeviceActions("android", v), { pill: "send" });
    assert.deepEqual(otherDeviceActions("windows", v), { pill: "copy" });
    assert.deepEqual(otherDeviceActions("linux", v), { pill: "copy" });
  }
});
