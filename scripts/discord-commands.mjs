#!/usr/bin/env node
// Registers the Cra bot's slash commands with Discord, from the same definitions the interactions endpoint
// answers (src/content/discord.ts), so the two can't drift. A PUT replaces the whole set: a command removed
// there disappears from Discord too. It also registers the Sponsor role's Linked Roles records
// (src/lib/discord/linked-role.ts), which belong to the application, not to a server.
//
//   DISCORD_APP_ID=… DISCORD_BOT_TOKEN=… node scripts/discord-commands.mjs            # every server, ~1 h to show
//   DISCORD_GUILD_ID=1574814912541364416 … node scripts/discord-commands.mjs          # Cra's server only, at once
//   node scripts/discord-commands.mjs --dry-run                                        # print what would be sent
//
// Needs Node 22.18+ (it imports the .ts file directly).

import { discordCommands } from "../src/content/discord.ts";
import { linkedRoleMetadata } from "../src/lib/discord/linked-role.ts";

const dryRun = process.argv.includes("--dry-run");
const { DISCORD_APP_ID: app, DISCORD_BOT_TOKEN: token, DISCORD_GUILD_ID: guild } = process.env;

if (dryRun) {
  console.log(JSON.stringify({ commands: discordCommands, roleConnectionMetadata: linkedRoleMetadata }, null, 2));
  process.exit(0);
}
if (!app || !token) {
  console.error("Set DISCORD_APP_ID and DISCORD_BOT_TOKEN (and DISCORD_GUILD_ID for one server).");
  process.exit(2);
}

const url = guild
  ? `https://discord.com/api/v10/applications/${app}/guilds/${guild}/commands`
  : `https://discord.com/api/v10/applications/${app}/commands`;

const res = await fetch(url, {
  method: "PUT",
  headers: { Authorization: `Bot ${token}`, "Content-Type": "application/json", "User-Agent": "Cra-Discord-Bot" },
  body: JSON.stringify(discordCommands),
});
const text = await res.text();
if (!res.ok) {
  console.error(`Discord answered ${res.status}: ${text}`);
  process.exit(1);
}
const registered = JSON.parse(text);
console.log(`Registered ${registered.length} commands ${guild ? `in server ${guild}` : "globally"}: ${registered.map((c) => `/${c.name}`).join(" ")}`);

const metadataRes = await fetch(`https://discord.com/api/v10/applications/${app}/role-connections/metadata`, {
  method: "PUT",
  headers: { Authorization: `Bot ${token}`, "Content-Type": "application/json", "User-Agent": "Cra-Discord-Bot" },
  body: JSON.stringify(linkedRoleMetadata),
});
const metadataText = await metadataRes.text();
if (!metadataRes.ok) {
  console.error(`Discord answered ${metadataRes.status} to the Linked Roles records: ${metadataText}`);
  process.exit(1);
}
console.log(`Registered the Linked Roles records: ${JSON.parse(metadataText).map((m) => m.key).join(" ")}`);
