import Link from "next/link";
import { notFound } from "next/navigation";
import { BidPanel } from "@/components/BidPanel";
import { DEMO_AUCTIONS, getAuctionBySlug } from "@/lib/auction/demo-data";
import { formatINR } from "@/lib/auction/engine";
import { getSession } from "@/lib/auth/session";

interface AuctionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_AUCTIONS.map((lot) => ({ slug: lot.slug }));
}

export default async function AuctionDetailPage({ params }: AuctionDetailPageProps) {
  const { slug } = await params;
  const auction = getAuctionBySlug(slug);

  if (!auction) {
    notFound();
  }

  const session = await getSession();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        href="/auctions"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
      >
        &larr; Back to all auctions
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: Lot Summary & Details */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-lg border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3 text-[11px] font-medium tracking-wider uppercase">
              <span className="text-stone-500">{auction.category}</span>
              <span
                className="tabular-nums text-stone-700"
                aria-label={`Countdown placeholder: ${auction.endsInHours} hours remaining`}
              >
                Ends in {auction.endsInHours}h 00m (Countdown Placeholder)
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
              {auction.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-stone-500">
              <span>Ships from {auction.city}</span>
              <span>Condition: {auction.condition}</span>
              <span className="tabular-nums">
                Starting price: {formatINR(auction.startingPrice)}
              </span>
            </div>

            {/* Visual placeholder for lot photography */}
            <div className="mt-6 flex h-56 items-center justify-center rounded-md border border-dashed border-stone-300 bg-stone-50 text-xs text-stone-400">
              Lot Media Gallery Placeholder ({auction.category})
            </div>

            <div className="mt-6">
              <h2 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
                Item Description
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{auction.description}</p>
            </div>

            <div className="mt-6 border-t border-stone-100 pt-4 text-xs text-stone-500">
              <div className="flex items-center justify-between">
                <span>
                  Seller:{" "}
                  <strong className="font-medium text-stone-900">{auction.sellerName}</strong>
                </span>
                {auction.sellerVerified && (
                  <span className="font-medium text-stone-700">Verified seller</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Bidding Panel & History */}
        <div className="lg:col-span-5">
          <BidPanel
            slug={auction.slug}
            sellerName={auction.sellerName}
            initialCurrentPrice={auction.currentPrice}
            initialMaxBid={auction.currentMaxBid}
            reservePrice={auction.reservePrice}
            initialBidCount={auction.bidCount}
            initialBids={auction.bids}
            currentUser={
              session
                ? {
                    name: session.name,
                    role: session.role,
                  }
                : null
            }
          />
        </div>
      </div>
    </div>
  );
}
