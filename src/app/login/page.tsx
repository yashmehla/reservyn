import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { sanitizeRedirectPath } from "@/lib/auth/crypto";
import { getSession } from "@/lib/auth/session";

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const safeNext = sanitizeRedirectPath(next);
  const session = await getSession();

  if (session) {
    redirect(safeNext);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <p className="text-[11px] font-medium tracking-[0.14em] text-stone-400 uppercase">
        Account Access
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">
        Sign in to Reservyn
      </h1>
      <p className="mt-1.5 text-sm text-stone-500">
        Authentication is required to place bids, list auction lots, and access moderation tools.
      </p>

      <div className="mt-8">
        <LoginForm nextPath={safeNext} />
      </div>
    </div>
  );
}
