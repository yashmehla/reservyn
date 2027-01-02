import { cookies } from "next/headers";
import { signPayload, verifySignedPayload } from "./crypto";

export type SessionRole = "BUYER" | "SELLER" | "ADMIN";

export interface UserSession {
  userId: string;
  name: string;
  email: string;
  role: SessionRole;
  isVerified: boolean;
  exp: number;
}

export const SESSION_COOKIE_NAME = "reservyn_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function createSessionToken(
  user: Omit<UserSession, "exp">,
  nowMs: number = Date.now()
): string {
  const payload: UserSession = {
    ...user,
    exp: nowMs + SESSION_TTL_SECONDS * 1000,
  };
  return signPayload(payload);
}

export function parseSessionToken(
  token: string | undefined,
  nowMs: number = Date.now()
): UserSession | null {
  if (!token) return null;
  const parsed = verifySignedPayload<UserSession>(token);
  if (!parsed) return null;
  if (typeof parsed.exp !== "number" || parsed.exp <= nowMs) return null;
  if (!parsed.userId || !parsed.email || !parsed.role) return null;
  return parsed;
}

export async function getSession(): Promise<UserSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return parseSessionToken(raw);
}

export async function setSessionCookie(user: Omit<UserSession, "exp">): Promise<void> {
  const token = createSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function canPlaceBidOnLot(
  session: UserSession | null,
  sellerName: string
): { allowed: boolean; reason?: string } {
  if (!session) {
    return { allowed: false, reason: "Authentication required to place a bid." };
  }
  if (!session.isVerified) {
    return { allowed: false, reason: "Account verification is required before bidding." };
  }
  if (session.name.trim().toLowerCase() === sellerName.trim().toLowerCase()) {
    return { allowed: false, reason: "Sellers cannot bid on their own auction lot." };
  }
  return { allowed: true };
}
