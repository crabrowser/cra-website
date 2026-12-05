/**
 * Discord signs every interaction it sends: Ed25519 over the timestamp header followed by the raw body, with the
 * application's public key (hex). A request that doesn't verify gets a 401, which Discord itself checks for when
 * the endpoint URL is saved.
 *
 * Imports nothing, so `node --test` runs it as it is.
 */

const hexBytes = (hex: string): Uint8Array<ArrayBuffer> | null => {
  if (!/^(?:[0-9a-f]{2})+$/i.test(hex)) return null;
  const out = new Uint8Array(new ArrayBuffer(hex.length / 2));
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
};

export async function verifyDiscordRequest(
  body: string,
  signature: string | null,
  timestamp: string | null,
  publicKeyHex: string | undefined,
): Promise<boolean> {
  if (!signature || !timestamp || !publicKeyHex) return false;
  const sig = hexBytes(signature);
  const key = hexBytes(publicKeyHex);
  if (!sig || sig.length !== 64 || !key || key.length !== 32) return false;
  try {
    const cryptoKey = await crypto.subtle.importKey("raw", key, { name: "Ed25519" }, false, ["verify"]);
    return await crypto.subtle.verify("Ed25519", cryptoKey, sig, new TextEncoder().encode(timestamp + body));
  } catch {
    return false;
  }
}
