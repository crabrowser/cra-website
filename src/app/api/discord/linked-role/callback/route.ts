import { discordCopy, discordLinks } from "@/content/discord";
import { support } from "@/content/site";
import { linkRole, linkedRolePaths, linkedRoleStateCookie as STATE_COOKIE } from "@/lib/discord/linked-role";

// Where Discord's consent page returns for the Sponsor role (src/lib/discord/linked-role.ts). Checks the state
// cookie, then tells Discord whether the member's GitHub account sponsors Cra, and says so on a small page.
// Env: DISCORD_APP_ID, DISCORD_CLIENT_SECRET (the application's OAuth2 secret), GITHUB_TOKEN (sees Cra's sponsors).
const copy = discordCopy.linkedRole;

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function page(message: string, withSponsorLink: boolean, status = 200) {
  const sponsor = withSponsorLink ? ` · <a href="${discordLinks.sponsor}">${escape(copy.sponsorLink)}</a>` : "";
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cra on Discord</title><meta name="robots" content="noindex">
<style>body{font:16px/1.5 -apple-system,system-ui,sans-serif;max-width:32rem;margin:18vh auto;padding:0 1.5rem;color:#1d1d1f}
@media(prefers-color-scheme:dark){body{background:#111;color:#f5f5f7}}a{color:#2f55f0}</style></head>
<body><p>${escape(message)}</p><p><a href="${discordLinks.invite}">${escape(copy.back)}</a>${sponsor}</p></body></html>`;
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Set-Cookie": `${STATE_COOKIE}=; Path=${linkedRolePaths.start}; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers
    .get("cookie")
    ?.split(/;\s*/)
    .find((c) => c.startsWith(`${STATE_COOKIE}=`))
    ?.slice(STATE_COOKIE.length + 1);
  if (!code || !state || !cookie || cookie !== state) return page(copy.expired, false, 400);

  const appId = process.env.DISCORD_APP_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const githubToken = process.env.GITHUB_TOKEN;
  if (!appId || !clientSecret || !githubToken) {
    console.error("linked-role: DISCORD_APP_ID, DISCORD_CLIENT_SECRET or GITHUB_TOKEN is missing");
    return page(copy.failed, false, 503);
  }

  const result = await linkRole(
    code,
    {
      appId,
      clientSecret,
      githubToken,
      redirectUri: `${discordLinks.site}${linkedRolePaths.callback}`,
      oneTimeDays: support.sponsors.oneTimeDays,
    },
    fetch,
  );
  switch (result.kind) {
    case "sponsor":
      return page(copy.sponsor(result.login), false);
    case "notSponsor":
      return page(copy.notSponsor(result.login), true);
    case "noGitHub":
      return page(copy.noGitHub, false);
    case "failed":
      console.error(`linked-role: ${result.step} failed${result.status ? ` (${result.status})` : ""}`);
      return page(copy.failed, false, 502);
  }
}
