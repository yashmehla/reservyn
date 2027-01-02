import Link from "next/link";
import { getSession } from "@/lib/auth/session";
import { SignOutButton } from "./SignOutButton";

const NAV_LINKS = [
  { href: "/auctions", label: "Auctions" },
  { href: "/sell", label: "Sell" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/admin", label: "Moderation" },
];

export async function SiteHeader() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
        >
          <span className="text-base font-semibold tracking-[0.08em] text-stone-950 uppercase">
            Reservyn
          </span>
          <span className="hidden text-[11px] font-medium tracking-wider text-stone-400 uppercase sm:inline">
            India
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-sm py-1 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {session ? (
            <>
              <span className="hidden text-xs text-stone-600 sm:inline">
                {session.name}{" "}
                <span className="text-[10px] font-medium tracking-wider text-stone-400 uppercase">
                  ({session.role})
                </span>
              </span>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 sm:text-sm"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="hidden rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 sm:inline-block sm:text-sm"
              >
                Sign Up
              </Link>
            </>
          )}
          <Link
            href="/sell"
            className="rounded-md bg-stone-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 sm:text-sm"
          >
            List Lot
          </Link>
        </div>
      </div>

      {/* Mobile secondary nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-around border-t border-stone-200 bg-white px-2 py-2 text-xs font-medium text-stone-600 md:hidden"
      >
        <Link href="/auctions" className="px-2 py-1 hover:text-stone-950">
          Auctions
        </Link>
        <Link href="/sell" className="px-2 py-1 hover:text-stone-950">
          Sell
        </Link>
        <Link href="/watchlist" className="px-2 py-1 hover:text-stone-950">
          Watchlist
        </Link>
        <Link href="/admin" className="px-2 py-1 hover:text-stone-950">
          Moderation
        </Link>
      </nav>
    </header>
  );
}
