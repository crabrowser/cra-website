import assert from "node:assert/strict";
import { deflateRawSync } from "node:zlib";
import { test } from "node:test";
import { boostPayload, gallerySlug, gallerySubmitURL, parseBoost, problems, readBoostLink, shareURL, shownStylesheet, stylesheet, summary } from "./boost-link.ts";

/**
 * The version-1 link from the app's SharedBoostTests.versionOneLink (cra repo). Both sides read
 * the same string: if either fails, links people already sent stop installing.
 */
const versionOneLink =
  "https://crabrowser.app/boost#LY6xCsMwDER_xWhOTDt0MXQvFLoUusQZHEvFBicOthNwQ_69Cu12vDudbgMzxKWAgkcUTxdTySI7CitlCQ0MlZ2XtyWmuw9oXGBoc2YqR9RaOY9Ik9hEnI31pSpxkhexc8rFfNRWbl8GkjaODCczEsObR_p_Y7iCOjfwMfNMCKqDWrBNRKE9hrxZTkiJEidNV3wJdNXwO9bQQ79_AQ";

const hideShorts = {
  v: 1,
  name: "Hide Shorts",
  host: "youtube.com",
  about: "No Shorts shelves.",
  by: "VictorKildahl",
  zapped: ["ytd-reel-shelf-renderer", 'a[title="Shorts"]'],
  css: ".md\\:hidden { opacity: 0.5 }",
};

const packed = (json: unknown) => deflateRawSync(JSON.stringify(json)).toString("base64url");

test("installs the app's version-1 link", async () => {
  assert.deepEqual(await readBoostLink(versionOneLink), hideShorts);
  assert.deepEqual(await readBoostLink(new URL(versionOneLink).hash), hideShorts);
  const payload = versionOneLink.split("#")[1];
  assert.deepEqual(await readBoostLink(`cra-boost:${payload}`), hideShorts);
  assert.deepEqual(await readBoostLink(`cra-boost://${payload}`), hideShorts);
  assert.deepEqual(problems(hideShorts), []);
});

test("round-trips through its own payload", async () => {
  const payload = await boostPayload(hideShorts);
  assert.deepEqual(await readBoostLink(shareURL(payload)), hideShorts);
});

/** SharedBoostTests.everyField / everyFieldSheet: the site's pictures use the app's stylesheet. */
test("draws the same stylesheet as the app", () => {
  const boost = parseBoost(
    JSON.parse(
      '{"v":1,"name":"All","host":"example.com","hue":0.6,"strength":0.4,"invert":true,"contrast":60,"brightness":45,"saturation":55,"font":"Georgia","textScale":1.15,"textCase":"upper","zapped":[".ad","#promo"],"css":"a { color: red }"}',
    ),
  )!;
  assert.deepEqual(problems(boost), []);
  assert.equal(
    stylesheet(boost),
    [
      "html { filter: invert(1) hue-rotate(180deg) sepia(0.4) hue-rotate(178deg) saturate(1.8) contrast(1.05) brightness(0.98) saturate(1.1) !important; }",
      "img, video, picture, canvas, iframe, svg image { filter: invert(1) hue-rotate(180deg) !important; }",
      'body, body * { font-family: "Georgia", sans-serif !important; }',
      "html { zoom: 1.15 !important; }",
      "body, body * { text-transform: uppercase !important; }",
      ".ad, #promo { display: none !important; }",
      "a { color: red }",
    ].join("\n"),
  );
});

test("a script in a hand-made link never comes through", async () => {
  const boost = await readBoostLink("#" + packed({ v: 1, name: "Sneaky", host: "example.com", css: "body{color:red}", js: "alert(1)" }));
  assert.ok(boost);
  assert.equal("js" in boost, false);
});

test("refuses CSS that fetches, as the app does", () => {
  for (const css of [
    "input[value^=a] { background: url(https://evil.example/a) }",
    "input[value^=a] { background: URL(https://evil.example/a) }",
    "input[value^=a] { background: \\75 rl(https://evil.example/a) }",
    "input[value^=a] { background: \\url(https://evil.example/a) }",
    'body { background: -webkit-image-set("https://evil.example/a" 1x) }',
    'body { background: image("https://evil.example/a") }',
    "@import 'https://evil.example/a.css';",
    "@font-face { font-family: x; src: url(https://evil.example/f.woff) }",
    "a { -moz-binding: x }",
  ]) {
    assert.notDeepEqual(problems({ v: 1, name: "Bad", host: "example.com", css }), [], css);
  }
  for (const css of ["a { color: red; }\n.md\\:hidden { display: none }", '@font-face { font-family: Mine; src: local("Georgia") }']) {
    assert.deepEqual(problems({ v: 1, name: "Fine", host: "example.com", css }), [], css);
  }
});

test("takes child selectors, as Zap and Arc write them, and refuses empty ones", () => {
  const zap = (selector: string) => problems({ v: 1, name: "Zap", host: "example.com", zapped: [".ad", selector] });
  assert.deepEqual(zap("article > header > .banner"), []);
  for (const selector of ["", " ", "\t\n", "div > </style>", "div > span;", "div > span }", "div > /* x */ span"]) {
    assert.deepEqual(zap(selector), [`“${selector}” isn’t a selector.`], JSON.stringify(selector));
  }
});

test("refuses garbage", async () => {
  assert.equal(await readBoostLink("#"), null);
  assert.equal(await readBoostLink("#!!!"), null);
  assert.equal(await readBoostLink("#" + packed({ v: 1, name: 5, host: "example.com" })), null);
  assert.deepEqual(problems({ v: 1, name: "Nothing", host: "example.com" }), ["It doesn’t change anything."]);
  assert.equal(problems({ v: 2, name: "Newer", host: "example.com", css: "a{}" })[0], "Made by a newer Cra (format 2).");
});

test("a shared boost becomes a gallery pull request", () => {
  assert.equal(gallerySlug(hideShorts), "youtube-hide-shorts");
  assert.equal(gallerySlug({ ...hideShorts, host: "news.ycombinator.com", name: "Hide Points" }), "news-ycombinator-hide-points");
  const url = new URL(gallerySubmitURL("https://github.com/crabrowser/cra", hideShorts));
  assert.equal(url.pathname, "/crabrowser/cra/new/main/boosts");
  assert.equal(url.searchParams.get("filename"), "youtube-hide-shorts/boost.json");
  const file = JSON.parse(url.searchParams.get("value")!);
  assert.equal(file.host, "youtube.com");
  assert.deepEqual(file.zapped, hideShorts.zapped);
});

/** SharedBoostTests.theCSSTheSiteShowsLeavesTheTintToTheEngine (#704): "Show the CSS" is what Cra puts on the
 * page, and Cra's engine draws the tint, so no sepia/hue-rotate for it. Pasted into a boost, the old filter tinted
 * the page's images again (#602). The gallery's pictures, drawn without Cra's engine, keep the filter. */
test("shows the CSS Cra puts on the page, without the tint the engine draws", () => {
  const boost = parseBoost(
    JSON.parse(
      '{"v":1,"name":"All","host":"example.com","hue":0.6,"strength":0.4,"invert":true,"contrast":60,"brightness":45,"saturation":55,"font":"Georgia","textScale":1.15,"textCase":"upper","zapped":[".ad","#promo"],"css":"a { color: red }"}',
    ),
  )!;
  assert.equal(
    stylesheet(boost, { engineTints: true }),
    [
      "html { filter: invert(1) hue-rotate(180deg) !important; }",
      "img, video, picture, canvas, iframe, svg image { filter: invert(1) hue-rotate(180deg) !important; }",
      'body, body * { font-family: "Georgia", sans-serif !important; }',
      "html { zoom: 1.15 !important; }",
      "body, body * { text-transform: uppercase !important; }",
      ".ad, #promo { display: none !important; }",
      "a { color: red }",
    ].join("\n"),
  );
  const tintOnly = parseBoost(JSON.parse('{"v":1,"name":"Blue","host":"example.com","hue":0.6,"strength":0.4}'))!;
  assert.equal(stylesheet(tintOnly, { engineTints: true }), "");
  assert.match(stylesheet(tintOnly), /sepia\(0\.4\) hue-rotate\(178deg\)/, "the pictures still show the tint");
  assert.deepEqual(summary(tintOnly), ["Tinted colours"], "the page still says it tints");
  assert.equal(shownStylesheet(tintOnly), "/* Tinted colours: Cra draws these itself, around the page's images, not with CSS. */");
  assert.ok(!shownStylesheet(boost).includes("sepia("), "Show the CSS never has the tint's filter");
});
