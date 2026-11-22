import { cacheLife } from "next/cache";
import { countFromLinkHeader, shownCount } from "@/lib/github-numbers";

/** The app's repository on GitHub, whose public numbers the trust section shows. */
const repo = "VictorKildahl/cra";

export type GitHubStats = {
  stars: number | null;
  contributors: number | null;
  closedIssues: number | null;
};

/**
 * One GitHub REST request. GITHUB_TOKEN (the site's no-permission token, also used for
 * sponsors) raises the rate limit when it is set; a refused token falls back to an anonymous
 * request, which is plenty at one refresh a day.
 */
async function github(path: string): Promise<Response | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "crabrowser.app",
  };
  const token = process.env.GITHUB_TOKEN;
  try {
    if (token) {
      const res = await fetch(`https://api.github.com${path}`, { headers: { ...headers, Authorization: `Bearer ${token}` } });
      if (res.ok) return res;
      if (res.status !== 401 && res.status !== 403) {
        console.error(`github stats: ${path} answered ${res.status}`);
        return null;
      }
    }
    const res = await fetch(`https://api.github.com${path}`, { headers });
    if (res.ok) return res;
    console.error(`github stats: ${path} answered ${res.status}`);
    return null;
  } catch (error) {
    console.error(`github stats: ${path}`, error);
    return null;
  }
}

async function stars() {
  const res = await github(`/repos/${repo}`);
  return shownCount((await res?.json().catch(() => null))?.stargazers_count);
}

/** Everyone with a commit on the default branch, including authors without a GitHub account (anon=1). */
async function contributors() {
  const res = await github(`/repos/${repo}/contributors?per_page=1&anon=1`);
  if (!res) return null;
  const page = await res.json().catch(() => null);
  if (!Array.isArray(page)) return null;
  return shownCount(countFromLinkHeader(res.headers.get("link"), page.length));
}

/** Issues closed for any reason, fixed or not planned, as GitHub's own search counts them. */
async function closedIssues() {
  const res = await github(`/search/issues?q=${encodeURIComponent(`repo:${repo} is:issue is:closed`)}&per_page=1`);
  return shownCount((await res?.json().catch(() => null))?.total_count);
}

/**
 * Stars, contributors and closed issues, read on the server and kept for a day, so visitors
 * never load anything from GitHub. A number GitHub doesn't give is null and the section leaves
 * it out; then the next try comes after an hour instead of a day.
 */
export async function getGitHubStats(): Promise<GitHubStats> {
  "use cache";
  const [s, c, i] = await Promise.all([stars(), contributors(), closedIssues()]);
  if (s !== null && c !== null && i !== null) cacheLife("days");
  else cacheLife("hours");
  return { stars: s, contributors: c, closedIssues: i };
}
