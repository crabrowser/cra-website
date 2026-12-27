import { cacheLife } from "next/cache";

/**
 * Cra's GitHub star count, read on the server every six hours so visitors never
 * load anything from GitHub. Uses GITHUB_TOKEN when set (the public repo
 * endpoint also answers without one). Null when GitHub fails, so the header
 * shows the GitHub mark without a number.
 */
export async function getStarCount(): Promise<number | null> {
  "use cache";
  // The header is on every page, so each refresh stores every page again. It shows 2.1k, not 2,134.
  cacheLife({ stale: 300, revalidate: 6 * 3600, expire: 7 * 86400 });

  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch("https://api.github.com/repos/crabrowser/cra", {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return typeof json?.stargazers_count === "number" ? json.stargazers_count : null;
  } catch {
    return null;
  }
}
