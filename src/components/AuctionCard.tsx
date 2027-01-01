import Link from "next/link";
import { DemoAuction } from "@/lib/auction/demo-data";
import { formatINR } from "@/lib/auction/engine";

interface AuctionCardProps {
  auction: DemoAuction;
}

export function AuctionCard({ auction }: AuctionCardProps) {
  const reserveMet = auction.reservePrice === null || auction.currentPrice >= auction.reservePrice;

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-stone-200 bg-white p-5 transition-colors hover:border-stone-400">
      <div>
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium tracking-wider uppercase">
          <span className="text-stone-500">{auction.category}</span>
          <span
            className="tabular-nums text-stone-700"
            aria-label={`Ends in ${auction.endsInHours} hours`}
          >
            {auction.endsInHours}h left
          </span>
        </div>

        <h3 className="mt-3 text-base font-medium leading-snug text-stone-950 group-hover:underline group-hover:decoration-stone-400 group-hover:underline-offset-4">
          <Link
            href={`/auctions/${auction.slug}`}
            className="rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
          >
            {auction.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-500">
          {auction.description}
        </p>
      </div>

      <div className="mt-6 border-t border-stone-100 pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
              Current Bid
            </p>
            <p className="mt-0.5 text-lg font-semibold tabular-nums text-stone-950">
              {formatINR(auction.currentPrice)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs tabular-nums text-stone-600">{auction.bidCount} bids</p>
            <p
              className={`mt-0.5 text-[11px] font-medium ${
                reserveMet ? "text-stone-700" : "text-stone-500"
              }`}
            >
              {auction.reservePrice === null
                ? "No reserve"
                : reserveMet
                  ? "Reserve met"
                  : "Reserve not met"}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-stone-400">
          <span>{auction.city}</span>
          {auction.sellerVerified && <span className="text-stone-500">Verified seller</span>}
        </div>
      </div>
    </article>
  );
}
