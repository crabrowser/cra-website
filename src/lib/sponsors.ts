import { cacheLife } from "next/cache";

export type SponsorGoal = { percent: number; target: number; kind: "amount" | "sponsors" };

const query = `query { user(login: "VictorKildahl") { sponsorsListing { activeGoal { kind percentComplete targetValue } } } }`;

/**
 * The GitHub Sponsors goal, read on the server once an hour so visitors never
 * load anything from GitHub. GitHub's API needs a token even for public data:
 * GITHUB_TOKEN can be a fine-grained token with no permissions. Without it, or
 * when GitHub fails, there is no goal and the bar stays hidden.
 */
export async function getSponsorGoal(): Promise<SponsorGoal | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const goal = json?.data?.user?.sponsorsListing?.activeGoal;
    if (!goal) return null;
    return {
      percent: goal.percentComplete,
      target: goal.targetValue,
      kind: goal.kind === "TOTAL_SPONSORS_COUNT" ? "sponsors" : "amount",
    };
  } catch {
    return null;
  }
}
