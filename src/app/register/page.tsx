import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/RegisterForm";
import { sanitizeRedirectPath } from "@/lib/auth/crypto";
import { getSession } from "@/lib/auth/session";

interface RegisterPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const { next } = await searchParams;
  const safeNext = sanitizeRedirectPath(next);
  const session = await getSession();

  if (session) {
    redirect(safeNext);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <p className="text-[11px] font-medium tracking-[0.14em] text-stone-400 uppercase">
        New Account
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">
        Create your Reservyn account
      </h1>
      <p className="mt-1.5 text-sm text-stone-500">
        Sign up as a buyer or seller to place proxy bids and list auction lots.
      </p>

      <div className="mt-8">
        <RegisterForm nextPath={safeNext} />
      </div>
    </div>
  );
}
