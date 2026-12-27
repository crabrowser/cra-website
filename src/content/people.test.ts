import assert from "node:assert/strict";
import { test } from "node:test";
import { avatarSize, avatarUrl } from "./people.ts";

test("a person has one avatar address, big enough for Retina, so no page loads the same face twice", () => {
  assert.equal(avatarUrl.length, 1, "avatarUrl takes only the login");
  assert.equal(avatarUrl("kyziq"), `https://avatars.githubusercontent.com/kyziq?s=${avatarSize * 2}`);
});
