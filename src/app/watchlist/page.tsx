import Link from "next/link";
import { AuctionCard } from "@/components/AuctionCard";
import { DEMO_AUCTIONS } from "@/lib/auction/demo-data";

export default function WatchlistPage() {
  const watchedDemo = DEMO_AUCTIONS.slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
        Watchlist (Placeholder)
      </h1>
      <p className="mt-1.5 text-sm text-stone-500">
        Track ending-soon lots and receive outbid or closing alerts. Authentication and persistent
        watchlists arrive in Phase 2/3.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {watchedDemo.map((auction) => (
          <AuctionCard key={auction.id} auction={auction} />
        ))}
      </div>

      <div className="mt-8">
        <Link
          href="/auctions"
          className="text-xs font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
        >
          Browse more auctions to watch
        </Link>
      </div>
    </div>
  );
}
