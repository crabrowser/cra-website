import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { love, loveSources } from "./love.ts";

const publicDir = new URL("../../public/", import.meta.url);

test("every love entry has words, a name, a known source and an https link", () => {
  for (const l of love) {
    assert.ok(l.text.trim().length > 0, `${l.id}: no text`);
    assert.ok(l.name.trim().length > 0, `${l.id}: no author`);
    assert.ok(l.source in loveSources, `${l.id}: unknown source ${l.source}`);
    assert.equal(new URL(l.url).protocol, "https:", `${l.id}: ${l.url}`);
    if (l.profileUrl) assert.equal(new URL(l.profileUrl).protocol, "https:", `${l.id}: ${l.profileUrl}`);
    assert.match(l.date, /^\d{4}-\d{2}-\d{2}$/, `${l.id}: date`);
    assert.ok(!Number.isNaN(Date.parse(l.date)), `${l.id}: date`);
  }
});

test("no entry appears twice", () => {
  const ids = love.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate id");
  // Several quotes can come from one review page or article, never the same words twice.
  const quotes = love.map((l) => `${l.url}\n${l.text}`);
  assert.equal(new Set(quotes).size, quotes.length, "duplicate quote");
  const posts = love.filter((l) => l.source === "x" || l.source === "reddit" || l.source === "github").map((l) => l.url);
  assert.equal(new Set(posts).size, posts.length, "same post twice");
});

test("an X card links to x.com, and every avatar is a local file", () => {
  for (const l of love) {
    if (l.source === "x") assert.equal(new URL(l.url).hostname, "x.com", l.id);
    if (l.avatar) {
      assert.match(l.avatar, /^\/love\/[\w.-]+\.jpg$/, `${l.id}: avatar must live under public/love`);
      assert.ok(existsSync(new URL(l.avatar.slice(1), publicDir)), `${l.id}: missing ${l.avatar}`);
    }
  }
});

test("the home page shows a mixed dozen", () => {
  const home = love.filter((l) => l.home);
  assert.ok(home.length >= 9 && home.length <= 12, `home has ${home.length}`);
  assert.ok(new Set(home.map((l) => l.source)).size >= 3, "home cards come from one source");
});
