// Tells Bing (and through it DuckDuckGo, Yahoo and others that read IndexNow) which crabrowser.app pages are new
// or changed, so they are crawled within hours instead of whenever the crawler next comes by. Google doesn't
// read IndexNow; it has the sitemap, submitted in Search Console.
//
//   node scripts/indexnow.mjs                      every URL in the live sitemap.xml
//   node scripts/indexnow.mjs /arc-alternative /   only these paths
//
// Run it after a deploy is live. The key is public by design: IndexNow checks that the file named after it,
// public/<key>.txt, is served on the host, which proves the request comes from the site's owner.
const host = "crabrowser.app";
const key = "70fb23a888004fc6d8f227ae355758c0";
const keyLocation = `https://${host}/${key}.txt`;

const served = await fetch(keyLocation).then((r) => (r.ok ? r.text() : ""));
if (served.trim() !== key) {
  console.error(`${keyLocation} doesn't serve the key yet: deploy first.`);
  process.exit(1);
}

let urlList = process.argv.slice(2).map((p) => `https://${host}${p.startsWith("/") ? p : `/${p}`}`);
if (urlList.length === 0) {
  const xml = await fetch(`https://${host}/sitemap.xml`).then((r) => r.text());
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
// 200 and 202 both mean accepted; 202 while the key is still being checked.
console.log(`IndexNow ${res.status} for ${urlList.length} URLs`, res.ok ? "" : await res.text());
process.exit(res.ok ? 0 : 1);
