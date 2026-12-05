import { discordLinks } from "@/content/discord";
import { authorizeUrl, linkedRolePaths, linkedRoleStateCookie as STATE_COOKIE } from "@/lib/discord/linked-role";

// The Cra bot's Linked Roles Verification URL (Developer Portal ▸ General Information). Discord sends a member
// here when they pick the Sponsor role; this hands them to Discord's consent page with a state cookie, and
// ./callback finishes the job. Env: DISCORD_APP_ID.
export function GET() {
  const appId = process.env.DISCORD_APP_ID;
  if (!appId) return new Response("The Sponsor role isn't set up yet.", { status: 503 });
  const state = crypto.randomUUID();
  const redirectUri = `${discordLinks.site}${linkedRolePaths.callback}`;
  return new Response(null, {
    status: 302,
    headers: {
      Location: authorizeUrl(appId, redirectUri, state),
      "Set-Cookie": `${STATE_COOKIE}=${state}; Path=${linkedRolePaths.start}; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      "Cache-Control": "no-store",
    },
  });
}
