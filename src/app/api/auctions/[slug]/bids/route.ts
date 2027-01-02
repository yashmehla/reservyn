import { NextRequest, NextResponse } from "next/server";
import { getAuctionBySlug } from "@/lib/auction/demo-data";
import { applyProxyBid, validateBid } from "@/lib/auction/engine";
import { checkRateLimit } from "@/lib/auth/rate-limit";
import { canPlaceBidOnLot, getSession } from "@/lib/auth/session";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please sign in to place a bid." }, { status: 401 });
  }

  const { slug } = await context.params;
  const auction = getAuctionBySlug(slug);
  if (!auction) {
    return NextResponse.json({ error: "Auction lot not found." }, { status: 404 });
  }

  const eligibility = canPlaceBidOnLot(session, auction.sellerName);
  if (!eligibility.allowed) {
    return NextResponse.json({ error: eligibility.reason }, { status: 403 });
  }

  const rate = checkRateLimit(`bid:${session.userId}:${slug}`, 30, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "You are bidding too quickly. Please wait a moment." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  let body: { amount?: unknown; currentPrice?: unknown; currentMaxBid?: unknown };
  try {
    body = (await request.json()) as {
      amount?: unknown;
      currentPrice?: unknown;
      currentMaxBid?: unknown;
    };
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (typeof body.amount !== "number" || !Number.isInteger(body.amount)) {
    return NextResponse.json(
      { error: "Bid amount must be a whole rupee integer." },
      { status: 400 }
    );
  }

  // Server-side validation against authoritative lot state (or client-tracked demo state >= lot baseline)
  const effectiveCurrentPrice =
    typeof body.currentPrice === "number" && body.currentPrice >= auction.currentPrice
      ? body.currentPrice
      : auction.currentPrice;
  const effectiveMaxBid =
    typeof body.currentMaxBid === "number" && body.currentMaxBid >= auction.currentMaxBid
      ? body.currentMaxBid
      : auction.currentMaxBid;

  const validation = validateBid(effectiveCurrentPrice, body.amount, auction.reservePrice);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.reason }, { status: 400 });
  }

  const proxy = applyProxyBid(effectiveCurrentPrice, effectiveMaxBid, body.amount);

  return NextResponse.json({
    accepted: true,
    leader: proxy.leader,
    bidderName: proxy.leader === "new" ? session.name : "Existing Proxy Leader",
    newCurrentPrice: proxy.newCurrentPrice,
    newMaxBid: proxy.newMaxBid,
    isProxyAutoBid: proxy.leader === "existing",
  });
}
