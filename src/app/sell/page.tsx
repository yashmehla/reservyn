import Link from "next/link";
import { SellForm } from "@/components/SellForm";
import { getSession } from "@/lib/auth/session";

export default async function SellPage() {
  const session = await getSession();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
        List an Item for Auction
      </h1>
      <p className="mt-1.5 text-sm text-stone-500">
        Create a timed auction lot. This vertical slice form validates fields locally and previews
        the listing submission flow.
      </p>

      {!session ? (
        <div className="mt-8 rounded-lg border border-stone-200 bg-white p-6">
          <p className="text-sm font-semibold text-stone-950">Sign in required to list a lot</p>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
            Only authenticated accounts can create auction listings on Reservyn.
          </p>
          <Link
            href="/login?next=/sell"
            className="mt-4 inline-block rounded-md bg-stone-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
          >
            Sign In to Continue
          </Link>
        </div>
      ) : (
        <SellForm sellerName={session.name} />
      )}
    </div>
  );
}
