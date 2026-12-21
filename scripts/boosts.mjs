#!/usr/bin/env node
/**
 * Brings the Boosts gallery in from the app repo: every boosts/<slug>/boost.json in cra becomes a
 * listing in src/content/boosts.json, checked on its preview page in headless Chrome, with before
 * and after pictures in public/boosts/<slug>/.
 *
 *   node scripts/boosts.mjs [path/to/cra] [--only slug,slug] [--no-shots]
 *
 * The cra checkout defaults to ../cra. A boost that breaks a rule (lib/boost-link.ts `problems`,
 * the same checks Cra runs before it installs) stops the run. "Works" means: every Zap target that
 * was on the page is gone with the boost on, and the page looks different. A page that wants a
 * login, or shows a bot check, is listed as not checked, with the old pictures kept.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import puppeteer from "puppeteer-core";
import { boostPayload, parseBoost, problems, stylesheet } from "../src/lib/boost-link.ts";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const craRepo = resolve(args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--only") ?? "../cra");
const only = option("--only")?.split(",");
const shots = !flag("--no-shots");
const site = resolve(import.meta.dirname, "..");
const out = join(site, "src/content/boosts.json");
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const previous = existsSync(out) ? Object.fromEntries(JSON.parse(readFileSync(out, "utf8")).map((b) => [b.slug, b])) : {};
const git = (...a) => execFileSync("git", ["-C", craRepo, ...a], { encoding: "utf8" }).trim();
const today = new Date().toISOString().slice(0, 10);
/** Sites whose pictures are other people's (videos, posts): blurred in the gallery's pictures. */
const blurPictures = ["youtube.com", "reddit.com"];

const slugs = readdirSync(join(craRepo, "boosts"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const listings = [];
for (const slug of slugs) {
  const file = join(craRepo, "boosts", slug, "boost.json");
  const boost = parseBoost(JSON.parse(readFileSync(file, "utf8")));
  if (!boost) throw new Error(`${slug}/boost.json doesn't read as a boost`);
  const issues = problems(boost);
  if (issues.length) throw new Error(`${slug}: ${issues.join(" ")}`);
  const history = git("log", "--format=%as %h", "--", `boosts/${slug}`).split("\n").filter(Boolean);
  const payload = await boostPayload(boost);
  listings.push({
    slug,
    ...boost,
    added: history.at(-1)?.split(" ")[0] ?? today,
    updated: history[0]?.split(" ")[0] ?? today,
    commit: history[0]?.split(" ")[1] ?? null,
    payload,
    check: previous[slug]?.check ?? null,
    pictures: previous[slug]?.pictures ?? false,
    icon: previous[slug]?.icon ?? null,
  });
}

if (shots) {
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--lang=en-US", "--hide-scrollbars"] });
  try {
    for (const listing of listings) {
      if (only && !only.includes(listing.slug)) continue;
      process.stdout.write(`${listing.slug}: `);
      const result = await check(browser, listing);
      listing.check = { on: today, works: result.works, note: result.note };
      if (result.works) listing.pictures = true;
      console.log(result.works ? "works" : `not checked (${result.note})`);
    }
  } finally {
    await browser.close();
  }
}

writeFileSync(out, JSON.stringify(listings, null, 2) + "\n");
console.log(`${listings.length} boosts → ${out}`);

/** Opens the preview page, takes it before and after the boost, and says whether the boost did its job. */
async function check(browser, listing) {
  const page = await browser.newPage();
  try {
    // A laptop's window; a boost that lifts a site's max-width gets a big display, wider than the
    // site's own column, so the difference shows.
    const wide = /max-width/i.test(listing.css ?? "");
    await page.setViewport(wide ? { width: 1920, height: 1080, deviceScaleFactor: 1 } : { width: 1600, height: 1000, deviceScaleFactor: 1.2 });
    // A boost for a site's dark theme does nothing in the light one: its page is opened in dark mode.
    if (/data-theme=\W*dark|prefers-color-scheme:\s*dark/i.test(listing.css ?? "")) {
      await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
    }
    await page.setUserAgent((await browser.userAgent()).replace("HeadlessChrome", "Chrome"));
    await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
    // Google's consent page (EU) would be all the pictures show: answered as "reject all".
    for (const domain of [".youtube.com", ".google.com"]) {
      await page.setCookie({ name: "SOCS", value: "CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg", domain });
    }
    try {
      await page.goto(listing.preview, { waitUntil: "networkidle2", timeout: 45_000 });
    } catch {
      // Pages that never go quiet (video, live feeds) are drawn by now.
    }
    await settle(page, 2500);
    await saveIcon(page, listing);
    const title = await page.title();
    if (/just a moment|attention required|log in|sign in|access denied/i.test(title)) return { works: false, note: `the page says “${title}”` };

    const zapped = listing.zapped ?? [];
    const visible = (selectors) =>
      page.evaluate((list) => list.reduce((n, s) => n + [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length).length, 0), selectors);
    // Lazy parts (comments) load once they're near: the first Zap target goes to the middle.
    if (zapped.length) {
      await page.evaluate((list) => {
        for (const s of list) {
          const el = [...document.querySelectorAll(s)].find((e) => e.getClientRects().length && e.getBoundingClientRect().height > 40);
          if (el) return el.scrollIntoView({ block: "center" });
        }
      }, zapped);
      await settle(page, 2500);
    }
    const before = zapped.length ? await visible(zapped) : 0;
    if (zapped.length && before === 0) return { works: false, note: "nothing to hide on the preview page" };

    // Other people's pictures (thumbnails, faces, ads) stay out of our pictures: blurred before and after.
    if (blurPictures.some((h) => listing.host === h || listing.host.endsWith("." + h))) {
      await page.addStyleTag({ content: "img, video, canvas, yt-image, ytd-thumbnail, shreddit-player, faceplate-img { filter: blur(16px) !important; }" });
      await settle(page, 600);
    }
    await hideCookieBanners(page);
    const dir = join(site, "public/boosts", listing.slug);
    mkdirSync(dir, { recursive: true });
    const beforeShot = await page.screenshot({ type: "webp", quality: 72 });
    // What the page changes by itself in the time the boost takes (a clock, a feed, an ad): the
    // boost has to change more than that.
    await settle(page, 1200);
    const drift = await difference(browser, beforeShot, await page.screenshot({ type: "webp", quality: 72 }));
    // As Cra does it: an adopted stylesheet, in the page's own world (BrowserManager.adopt).
    await page.evaluate((css) => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    }, stylesheet(listing));
    await settle(page, 1200);
    const after = zapped.length ? await visible(zapped) : 0;
    const afterShot = await page.screenshot({ type: "webp", quality: 72 });
    if (after > 0) return { works: false, note: `${after} of ${before} things still showing` };
    const changed = await difference(browser, beforeShot, afterShot);
    if (changed < drift + 0.01) return { works: false, note: `the page looks the same (${pct(changed)} changed, ${pct(drift)} by itself)` };
    writeFileSync(join(dir, "before.webp"), beforeShot);
    writeFileSync(join(dir, "after.webp"), afterShot);
    return { works: true, note: null };
  } finally {
    await page.close();
  }
}

/** The site's own icon (its apple-touch-icon, else the largest it names, else /favicon.ico), kept in public/boosts/icons. */
async function saveIcon(page, listing) {
  const hrefs = await page.evaluate(() => {
    // Not the one for dark mode: the gallery is light.
    const links = [...document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="apple-touch-icon-precomposed"]')].filter(
      (l) => !/dark/i.test(l.media) && !/dark/i.test(l.href),
    );
    const size = (l) => Math.max(0, ...(l.getAttribute("sizes") ?? "").split(/\s+/).map((s) => parseInt(s, 10) || 0));
    links.sort((a, b) => (b.rel.includes("apple") ? 1000 : size(b)) - (a.rel.includes("apple") ? 1000 : size(a)));
    return [...links.map((l) => l.href), new URL("/favicon.ico", location.href).href];
  });
  for (const href of hrefs) {
    try {
      const res = await fetch(href);
      const type = res.headers.get("content-type") ?? "";
      const ext = type.includes("svg") ? "svg" : type.includes("png") ? "png" : type.includes("icon") || href.endsWith(".ico") ? "ico" : null;
      if (!res.ok || !ext) continue;
      mkdirSync(join(site, "public/boosts/icons"), { recursive: true });
      writeFileSync(join(site, "public/boosts/icons", `${listing.host}.${ext}`), Buffer.from(await res.arrayBuffer()));
      listing.icon = `/boosts/icons/${listing.host}.${ext}`;
      return;
    } catch {
      // The next one.
    }
  }
}

const pct = (v) => `${(v * 100).toFixed(1)} %`;

/** The share of pixels that differ between two pictures, worked out by Chrome itself. Black to a dark navy (0,0,0 to
 * 5,15,25, x-dim) counts as a change. */
async function difference(browser, a, b) {
  const page = await browser.newPage();
  try {
    return await page.evaluate(
      async (a, b) => {
        const load = async (src) => {
          const img = new Image();
          img.src = src;
          await img.decode();
          const c = new OffscreenCanvas(img.width, img.height);
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, img.width, img.height).data;
        };
        const [x, y] = await Promise.all([load(a), load(b)]);
        let differ = 0;
        for (let i = 0; i < x.length; i += 4) {
          if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 30) differ++;
        }
        return differ / (x.length / 4);
      },
      `data:image/webp;base64,${Buffer.from(a).toString("base64")}`,
      `data:image/webp;base64,${Buffer.from(b).toString("base64")}`,
    );
  } finally {
    await page.close();
  }
}

/** A site's cookie notice would cover both pictures: anything fixed on screen that talks about cookies goes. */
async function hideCookieBanners(page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("#data-protection-consent-dialog")) el.style.setProperty("display", "none", "important");
    const roots = [document];
    for (let i = 0; i < roots.length; i++) {
      for (const el of roots[i].querySelectorAll("*")) {
        if (el.shadowRoot) roots.push(el.shadowRoot);
        const style = getComputedStyle(el);
        if ((style.position === "fixed" || style.position === "sticky") && /cookie/i.test((el.textContent ?? "") + (el.shadowRoot?.textContent ?? "")) && el.getBoundingClientRect().height < innerHeight * 0.7) {
          el.style.setProperty("display", "none", "important");
        }
      }
    }
  });
}

async function settle(page, ms) {
  await new Promise((r) => setTimeout(r, ms));
  try {
    await page.waitForNetworkIdle({ idleTime: 500, timeout: 5000 });
  } catch {
    // Still busy: draw what's there.
  }
}
