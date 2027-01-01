import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-[#faf9f6]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.08em] text-stone-900 uppercase">
            Reservyn
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Where valuable things find their next owner. Open source under AGPL-3.0.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-stone-500">
          <Link href="/auctions" className="transition-colors hover:text-stone-950">
            Auctions
          </Link>
          <Link href="/sell" className="transition-colors hover:text-stone-950">
            Sell
          </Link>
          <Link href="/watchlist" className="transition-colors hover:text-stone-950">
            Watchlist
          </Link>
          <Link href="/admin" className="transition-colors hover:text-stone-950">
            Moderation
          </Link>
          <a
            href="https://github.com/yashmehla/reservyn"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-stone-950"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
