import { handleInteraction, type Interaction } from "@/lib/discord/commands";
import { verifyDiscordRequest } from "@/lib/discord/verify";

// The Cra bot's interactions endpoint: Discord posts every slash command here (the application's Interactions
// Endpoint URL), signed with the application's key. Answers come from src/lib/discord/commands.ts.
// Env: DISCORD_PUBLIC_KEY (the application's public key, hex), GITHUB_TOKEN (optional, raises GitHub's rate limit).
export async function POST(request: Request) {
  const body = await request.text();
  const ok = await verifyDiscordRequest(
    body,
    request.headers.get("x-signature-ed25519"),
    request.headers.get("x-signature-timestamp"),
    process.env.DISCORD_PUBLIC_KEY,
  );
  if (!ok) return new Response("invalid request signature", { status: 401 });
  let interaction: Interaction;
  try {
    interaction = JSON.parse(body) as Interaction;
  } catch {
    return new Response(null, { status: 400 });
  }
  const answer = await handleInteraction(interaction, { fetch, githubToken: process.env.GITHUB_TOKEN });
  return Response.json(answer);
}

export function GET() {
  return new Response("Cra's Discord bot answers slash commands here.", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
