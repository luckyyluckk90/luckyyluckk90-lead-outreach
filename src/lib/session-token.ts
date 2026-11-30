/** Shared session token helpers safe for Edge (middleware) and Node. */

export const SESSION_COOKIE = "lo_session";

function toHex(buffer: ArrayBuffer): string {
  return [...new Uint8Array(buffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function computeSessionToken(
  password: string,
  secret: string
): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`lead-outreach:${password}`)
  );
  return toHex(sig);
}

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "changeme";
}

export function sessionSecret(): string {
  return process.env.SESSION_SECRET || adminPassword();
}
