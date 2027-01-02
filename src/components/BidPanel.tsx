"use client";

import Link from "next/link";
import { useState } from "react";
import { formatINR, getBidIncrement } from "@/lib/auction/engine";
import { DemoBid } from "@/lib/auction/demo-data";

interface BidPanelProps {
  slug: string;
  sellerName: string;
  initialCurrentPrice: number;
  initialMaxBid: number;
  reservePrice: number | null;
  initialBidCount: number;
  initialBids: DemoBid[];
  currentUser: {
    name: string;
    role: string;
  } | null;
}

export function BidPanel({
  slug,
  sellerName,
  initialCurrentPrice,
  initialMaxBid,
  reservePrice,
  initialBidCount,
  initialBids,
  currentUser,
}: BidPanelProps) {
  const [currentPrice, setCurrentPrice] = useState(initialCurrentPrice);
  const [currentMaxBid, setCurrentMaxBid] = useState(initialMaxBid);
  const [bidCount, setBidCount] = useState(initialBidCount);
  const [bids, setBids] = useState<DemoBid[]>(initialBids);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const nextMinBid = currentPrice + getBidIncrement(currentPrice);
  const [bidInput, setBidInput] = useState(String(nextMinBid));

  const reserveMet = reservePrice === null || currentPrice >= reservePrice;
  const isOwnLot =
    currentUser !== null &&
    currentUser.name.trim().toLowerCase() === sellerName.trim().toLowerCase();

  async function handlePlaceBid(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/auctions/${encodeURIComponent(slug)}/bids`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(bidInput),
          currentPrice,
          currentMaxBid,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        leader?: "new" | "existing";
        bidderName?: string;
        newCurrentPrice?: number;
        newMaxBid?: number;
        isProxyAutoBid?: boolean;
      };

      if (
        !res.ok ||
        typeof data.newCurrentPrice !== "number" ||
        typeof data.newMaxBid !== "number"
      ) {
        setFeedback({
          type: "error",
          text: data.error ?? "Unable to place bid.",
        });
        setSubmitting(false);
        return;
      }

      setCurrentPrice(data.newCurrentPrice);
      setCurrentMaxBid(data.newMaxBid);
      setBidCount((c) => c + 1);

      const newEntry: DemoBid = {
        id: `local-${Date.now()}`,
        bidderName: data.bidderName ?? currentUser?.name ?? "Bidder",
        amount: data.newCurrentPrice,
        createdAt: "Just now",
        isProxyAutoBid: data.isProxyAutoBid,
      };

      setBids((prev) => [newEntry, ...prev]);

      const updatedNextMin = data.newCurrentPrice + getBidIncrement(data.newCurrentPrice);
      setBidInput(String(updatedNextMin));

      setFeedback({
        type: "success",
        text:
          data.leader === "new"
            ? `You lead at ${formatINR(data.newCurrentPrice)} (proxy max ${formatINR(data.newMaxBid)}).`
            : `Outbid by an existing proxy bid. Current price is now ${formatINR(data.newCurrentPrice)}.`,
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while submitting bid.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      <section aria-label="Place a bid" className="rounded-lg border border-stone-200 bg-white p-6">
        <div className="flex items-baseline justify-between gap-4 border-b border-stone-100 pb-4">
          <div>
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
              Current Bid
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums text-stone-950">
              {formatINR(currentPrice)}
            </p>
          </div>
          <div className="text-right">
            <span className="inline-block border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium tracking-wide text-stone-700 uppercase">
              {reservePrice === null
                ? "No Reserve"
                : reserveMet
                  ? "Reserve Met"
                  : "Reserve Not Met"}
            </span>
            <p className="mt-1.5 text-xs tabular-nums text-stone-500">{bidCount} total bids</p>
          </div>
        </div>

        {!currentUser ? (
          <div className="mt-5 space-y-3 rounded-md border border-stone-200 bg-stone-50 p-4">
            <p className="text-xs font-medium text-stone-900">Sign in required to bid</p>
            <p className="text-xs leading-relaxed text-stone-600">
              Anonymous bidding is disabled. Sign in with a verified account to place a proxy bid.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/login?next=${encodeURIComponent(`/auctions/${slug}`)}`}
                className="inline-block rounded-md bg-stone-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Sign In to Bid
              </Link>
              <Link
                href={`/register?next=${encodeURIComponent(`/auctions/${slug}`)}`}
                className="inline-block rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Create Account
              </Link>
            </div>
          </div>
        ) : isOwnLot ? (
          <div className="mt-5 rounded-md border border-stone-200 bg-stone-50 p-4 text-xs text-stone-600">
            Signed in as <strong className="text-stone-900">{currentUser.name}</strong>. Sellers
            cannot bid on their own auction lot.
          </div>
        ) : (
          <form onSubmit={handlePlaceBid} className="mt-5 space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="proxy-bid-amount"
                  className="block text-xs font-medium text-stone-700"
                >
                  Maximum Proxy Bid (INR)
                </label>
                <span className="text-[11px] text-stone-500">Bidding as {currentUser.name}</span>
              </div>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="proxy-bid-amount"
                  type="number"
                  min={nextMinBid}
                  step={100}
                  value={bidInput}
                  onChange={(e) => setBidInput(e.target.value)}
                  className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-medium tabular-nums text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
                  required
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0 rounded-md bg-stone-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
                >
                  {submitting ? "Placing..." : "Place Bid"}
                </button>
              </div>
              <p className="mt-2 text-xs text-stone-500">
                Minimum next bid: {formatINR(nextMinBid)} (increment{" "}
                {formatINR(getBidIncrement(currentPrice))}). Bids in the final 2 minutes extend
                closing by 2 minutes.
              </p>
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                  feedback.type === "success"
                    ? "border-stone-300 bg-stone-50 text-stone-900"
                    : "border-red-200 bg-red-50 text-red-900"
                }`}
              >
                {feedback.text}
              </div>
            )}
          </form>
        )}

        <p className="mt-4 border-t border-stone-100 pt-3 text-[11px] text-stone-400">
          Server-verified session and proxy bidding engine.
        </p>
      </section>

      <section aria-label="Bid history" className="rounded-lg border border-stone-200 bg-white p-6">
        <h2 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
          Bid History
        </h2>
        <ul className="mt-4 divide-y divide-stone-100">
          {bids.map((bid) => (
            <li key={bid.id} className="flex items-center justify-between py-2.5 text-sm">
              <div>
                <p className="font-medium text-stone-900">{bid.bidderName}</p>
                <p className="text-xs text-stone-500">
                  {bid.createdAt}
                  {bid.isProxyAutoBid ? " - Proxy auto-bid" : ""}
                </p>
              </div>
              <span className="font-semibold tabular-nums text-stone-950">
                {formatINR(bid.amount)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
