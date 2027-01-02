import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { setSessionCookie } from "@/lib/auth/session";
import { registerUser } from "@/lib/auth/users";

export async function POST(request: NextRequest) {
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local-client";
  const limit = checkRateLimit(`register:${clientIp}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many sign-up attempts. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: {
    name?: unknown;
    email?: unknown;
    password?: unknown;
    city?: unknown;
    role?: unknown;
  };
  try {
    body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      password?: unknown;
      city?: unknown;
      role?: unknown;
    };
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.password !== "string"
  ) {
    return NextResponse.json({ error: "Name, email, and password are required." }, { status: 400 });
  }

  const result = registerUser({
    name: body.name,
    email: body.email,
    password: body.password,
    city: typeof body.city === "string" ? body.city : undefined,
    role: body.role === "SELLER" ? "SELLER" : "BUYER",
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  await setSessionCookie({
    userId: result.user.id,
    name: result.user.name,
    email: result.user.email,
    role: result.user.role,
    isVerified: result.user.isVerified,
  });

  return NextResponse.json(
    {
      user: {
        userId: result.user.id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
      },
    },
    { status: 201 }
  );
}
