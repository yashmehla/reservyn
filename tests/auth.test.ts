import { beforeEach, describe, expect, it } from "vitest";
import {
  hashPassword,
  sanitizeRedirectPath,
  signPayload,
  verifyPassword,
  verifySignedPayload,
} from "../src/lib/auth/crypto";
import { checkRateLimit, clearRateLimitBuckets } from "../src/lib/auth/rate-limit";
import { canPlaceBidOnLot, createSessionToken, parseSessionToken } from "../src/lib/auth/session";
import { DEMO_ACCOUNT_HINTS } from "../src/lib/auth/demo-accounts";
import { authenticateDemoUser, clearRegisteredUsers, registerUser } from "../src/lib/auth/users";

describe("auth crypto & password hashing", () => {
  it("hashes and verifies passwords with per-hash salts", () => {
    const hash1 = hashPassword("SecretPass#2027");
    const hash2 = hashPassword("SecretPass#2027");
    expect(hash1).not.toBe(hash2);
    expect(verifyPassword("SecretPass#2027", hash1)).toBe(true);
    expect(verifyPassword("WrongPass#2027", hash1)).toBe(false);
    expect(verifyPassword("SecretPass#2027", "malformed")).toBe(false);
  });

  it("signs and verifies HMAC payloads and rejects tampering", () => {
    const token = signPayload(
      { userId: "u1", role: "BUYER" },
      "test_secret_at_least_32_characters_long"
    );
    expect(
      verifySignedPayload<{ userId: string }>(token, "test_secret_at_least_32_characters_long")
    ).toEqual({ userId: "u1", role: "BUYER" });

    const tampered = `${token.slice(0, -4)}xxxx`;
    expect(verifySignedPayload(tampered, "test_secret_at_least_32_characters_long")).toBeNull();
  });

  it("sanitizes redirect paths to prevent open redirects", () => {
    expect(sanitizeRedirectPath("/auctions/lot-1")).toBe("/auctions/lot-1");
    expect(sanitizeRedirectPath("https://evil.com")).toBe("/");
    expect(sanitizeRedirectPath("//evil.com")).toBe("/");
    expect(sanitizeRedirectPath("/\\evil.com")).toBe("/");
    expect(sanitizeRedirectPath(undefined)).toBe("/");
  });
});

describe("session tokens & bid authorization", () => {
  it("creates valid session tokens and rejects expired tokens", () => {
    const now = 1_700_000_000_000;
    const token = createSessionToken(
      {
        userId: "u1",
        name: "Rohan K.",
        email: "rohan.buyer@demo.reservyn.in",
        role: "BUYER",
        isVerified: true,
      },
      now
    );

    expect(parseSessionToken(token, now + 1000)?.userId).toBe("u1");
    expect(parseSessionToken(token, now + 10 * 24 * 60 * 60 * 1000)).toBeNull();
  });

  it("blocks unauthenticated, unverified, and self-bidding attempts", () => {
    expect(canPlaceBidOnLot(null, "Aarav Studio Collectibles").allowed).toBe(false);

    expect(
      canPlaceBidOnLot(
        {
          userId: "u1",
          name: "Unverified User",
          email: "u@demo.in",
          role: "BUYER",
          isVerified: false,
          exp: Date.now() + 60_000,
        },
        "Aarav Studio Collectibles"
      ).allowed
    ).toBe(false);

    expect(
      canPlaceBidOnLot(
        {
          userId: "s1",
          name: "Aarav Studio Collectibles",
          email: "aarav.seller@demo.reservyn.in",
          role: "SELLER",
          isVerified: true,
          exp: Date.now() + 60_000,
        },
        "Aarav Studio Collectibles"
      ).allowed
    ).toBe(false);

    expect(
      canPlaceBidOnLot(
        {
          userId: "b1",
          name: "Rohan K.",
          email: "rohan.buyer@demo.reservyn.in",
          role: "BUYER",
          isVerified: true,
          exp: Date.now() + 60_000,
        },
        "Aarav Studio Collectibles"
      ).allowed
    ).toBe(true);
  });

  it("authenticates demo accounts and rejects invalid credentials", () => {
    const buyer = DEMO_ACCOUNT_HINTS[0];
    expect(authenticateDemoUser(buyer.email, buyer.password)?.role).toBe("BUYER");
    expect(authenticateDemoUser(buyer.email, "wrong-password")).toBeNull();
  });
});

describe("sliding-window rate limiter", () => {
  beforeEach(() => {
    clearRateLimitBuckets();
  });

  it("blocks requests exceeding the window limit and resets after window expires", () => {
    const t0 = 1_700_000_000_000;
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000, t0).allowed).toBe(true);
    expect(checkRateLimit("login:1.2.3.4", 2, 60_000, t0 + 1000).allowed).toBe(true);

    const blocked = checkRateLimit("login:1.2.3.4", 2, 60_000, t0 + 2000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    expect(checkRateLimit("login:1.2.3.4", 2, 60_000, t0 + 61_000).allowed).toBe(true);
  });
});

describe("user registration", () => {
  beforeEach(() => {
    clearRegisteredUsers();
  });

  it("registers a new buyer or seller and authenticates them", () => {
    const res = registerUser({
      name: "Ananya Sharma",
      email: "ananya@example.com",
      city: "Pune",
      role: "SELLER",
      password: "Password123",
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.user.role).toBe("SELLER");
      expect(authenticateDemoUser("ananya@example.com", "Password123")?.id).toBe(res.user.id);
    }
  });

  it("rejects duplicate emails, weak passwords, and invalid emails", () => {
    expect(
      registerUser({
        name: "Rohan Duplicate",
        email: DEMO_ACCOUNT_HINTS[0].email,
        password: "Password123",
      })
    ).toEqual({ ok: false, status: 409, error: "An account with this email already exists." });

    expect(
      registerUser({
        name: "Weak Pass",
        email: "weak@example.com",
        password: "short",
      }).ok
    ).toBe(false);

    expect(
      registerUser({
        name: "Bad Email",
        email: "not-an-email",
        password: "Password123",
      }).ok
    ).toBe(false);
  });
});
