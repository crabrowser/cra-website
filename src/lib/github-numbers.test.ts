import assert from "node:assert/strict";
import { test } from "node:test";
import { countFromLinkHeader, dayAndMonth, longDate, releaseSummary, shownCount } from "./github-numbers.ts";

test("reads the total from the last page of a one-per-page list", () => {
  const link =
    '<https://api.github.com/repositories/1432442426/contributors?per_page=1&anon=1&page=2>; rel="next", ' +
    '<https://api.github.com/repositories/1432442426/contributors?per_page=1&anon=1&page=30>; rel="last"';
  assert.equal(countFromLinkHeader(link, 1), 30);
});

test("a single page has no Link header, so its own length is the count", () => {
  assert.equal(countFromLinkHeader(null, 1), 1);
  assert.equal(countFromLinkHeader("", 0), 0);
});

test("only whole numbers above zero are shown", () => {
  assert.equal(shownCount(424), 424);
  assert.equal(shownCount(0), null);
  assert.equal(shownCount(undefined), null);
  assert.equal(shownCount("424"), null);
  assert.equal(shownCount(Number.NaN), null);
});

test("dates read the British way, on the day given", () => {
  assert.equal(longDate("2026-10-25"), "25 October 2026");
  assert.equal(dayAndMonth("2026-10-25"), "25 October");
});

test("release summary counts from the oldest release", () => {
  const list = [
    { version: "0.1.2", date: "2026-10-26" },
    { version: "0.1.1", date: "2026-10-25" },
    { version: "0.1.0", date: "2026-10-25" },
  ];
  assert.deepEqual(releaseSummary(list), { count: 3, firstDate: "2026-10-25", latestVersion: "0.1.2", latestDate: "2026-10-26" });
  assert.equal(releaseSummary([]), null);
});
