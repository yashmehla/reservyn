import Link from "next/link";
import { AuctionCard } from "@/components/AuctionCard";
import { DEMO_AUCTIONS, DEMO_CATEGORIES } from "@/lib/auction/demo-data";

export default function HomePage() {
  const endingSoon = [...DEMO_AUCTIONS].sort((a, b) => a.endsInHours - b.endsInHours).slice(0, 4);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.14em] text-stone-500 uppercase">
              Open Source Consumer Auctions - India
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.08]">
              Where valuable things find their next owner.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone-600">
              Transparent price discovery for pre-owned, collectible, and surplus goods in INR.
              Built with proxy bidding, anti-sniping protection, and immutable bid audit logs.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/auctions"
                className="rounded-md bg-stone-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Explore Lots
              </Link>
              <Link
                href="/sell"
                className="rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-900 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                List an Item
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ending Soon */}
      <section
        aria-labelledby="ending-soon-heading"
        className="mx-auto max-w-6xl px-4 pt-14 sm:px-6"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3">
          <div>
            <h2 id="ending-soon-heading" className="text-lg font-semibold text-stone-950">
              Ending Soon
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">
              Active timed lots closing in the next few hours.
            </p>
          </div>
          <Link
            href="/auctions"
            className="text-xs font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
          >
            View all lots
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {endingSoon.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-6xl px-4 pt-16 sm:px-6"
      >
        <div className="border-b border-stone-200 pb-3">
          <h2 id="categories-heading" className="text-lg font-semibold text-stone-950">
            Categories
          </h2>
          <p className="mt-0.5 text-xs text-stone-500">Curated consumer categories across India.</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-4">
          {DEMO_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/auctions?category=${cat.slug}`}
              className="flex flex-col justify-between bg-white p-5 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-stone-900"
            >
              <span className="text-sm font-medium text-stone-950">{cat.name}</span>
              <span className="mt-2 text-xs tabular-nums text-stone-500">
                {cat.count} demo lots
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-6xl px-4 pt-16 sm:px-6"
      >
        <div className="border-b border-stone-200 pb-3">
          <h2 id="how-it-works-heading" className="text-lg font-semibold text-stone-950">
            How Reservyn Works
          </h2>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <div className="space-y-2 border-l border-stone-300 pl-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">01</p>
            <h3 className="text-sm font-semibold text-stone-950">Transparent Proxy Bidding</h3>
            <p className="text-xs leading-relaxed text-stone-600">
              Enter your maximum willingness to pay. Reservyn automatically bids only one increment
              above the second-highest bidder.
            </p>
          </div>
          <div className="space-y-2 border-l border-stone-300 pl-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">02</p>
            <h3 className="text-sm font-semibold text-stone-950">Anti-Sniping Protection</h3>
            <p className="text-xs leading-relaxed text-stone-600">
              Any valid bid in the final 2 minutes extends the closing timer by 2 minutes so genuine
              buyers are never edged out at the last second.
            </p>
          </div>
          <div className="space-y-2 border-l border-stone-300 pl-4">
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">03</p>
            <h3 className="text-sm font-semibold text-stone-950">Fulfillment and Audit Trail</h3>
            <p className="text-xs leading-relaxed text-stone-600">
              Integration-ready payment holding and courier tracking modules are paired with
              immutable bid logs and dispute workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Trust and Safety */}
      <section aria-labelledby="trust-heading" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-stone-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
              Trust and Safety
            </p>
            <h2 id="trust-heading" className="mt-1.5 text-lg font-semibold text-stone-950">
              Built for fair price discovery and zero guesswork
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Every lot records reserve status, immutable bid audit logs, seller verification flags,
              and dispute workflows. Payment and shipping adapters are cleanly isolated for Phase 2
              gateway integration.
            </p>
          </div>
          <div className="shrink-0 border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-medium tracking-wide text-stone-700 uppercase">
            AGPL-3.0 Open Source
          </div>
        </div>
      </section>
    </div>
  );
}
