import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

let warnedMissingSecret = false;

/**
 * Returns the HMAC signing key.
 * Uses AUTH_SECRET when configured (>= 32 chars). Otherwise derives a
 * deployment-consistent fallback from platform environment metadata so
 * serverless routes (login, page SSR, API handlers) share the same key.
 */
export function getAuthSecret(): string {
  const configured = process.env.AUTH_SECRET?.trim();
  if (configured && configured.length >= 32) {
    return configured;
  }

  if (process.env.NODE_ENV === "production" && !warnedMissingSecret) {
    warnedMissingSecret = true;
    console.warn(
      "[Auth] AUTH_SECRET is missing or shorter than 32 chars; using deployment-scoped fallback secret."
    );
  }

  const seed = [
    process.env.VERCEL_PROJECT_ID ?? "",
    process.env.VERCEL_URL ?? "",
    process.env.DATABASE_URL ?? "",
    "reservyn-demo-session-fallback",
  ].join("|");

  return createHash("sha256").update(seed).digest("hex");
}

export function hashPassword(password: string, salt?: string): string {
  const actualSalt = salt ?? randomBytes(16).toString("hex");
  const derived = scryptSync(password, actualSalt, 64).toString("hex");
  return `${actualSalt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;

  const actualBuf = scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}

export function signPayload<T extends object>(
  payload: T,
  secret: string = getAuthSecret()
): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySignedPayload<T>(token: string, secret: string = getAuthSecret()): T | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = createHmac("sha256", secret).update(encoded).digest("base64url");
  const actualBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (actualBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(actualBuf, expectedBuf)) return null;

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

/**
 * Prevents open-redirect attacks by allowing only same-origin relative paths.
 */
export function sanitizeRedirectPath(nextPath: string | null | undefined): string {
  if (!nextPath) return "/";
  const trimmed = nextPath.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return "/";
  }
  return trimmed;
}
