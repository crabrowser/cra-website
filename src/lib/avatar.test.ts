import assert from "node:assert/strict";
import { test } from "node:test";
import { avatarPath, avatarSource } from "./avatar.ts";

test("/avatar serves GitHub avatars in its two sizes and nothing else", () => {
  assert.equal(avatarPath("kyziq"), "/avatar/112/kyziq");
  assert.equal(avatarSource("112", "kyziq"), "https://avatars.githubusercontent.com/kyziq?s=112");
  assert.equal(avatarSource("192", "web-ia-44"), "https://avatars.githubusercontent.com/web-ia-44?s=192");
  for (const [size, login] of [["4000", "kyziq"], ["112", "../u/1"], ["112", "a?s=9"], ["112", "a/b"], ["112", ""], ["112", "-a"], ["112", "a".repeat(40)]]) {
    assert.equal(avatarSource(size, login), null, `${size} ${login}`);
  }
});
