"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { DEMO_ACCOUNT_HINTS } from "@/lib/auth/demo-accounts";

interface LoginFormProps {
  nextPath: string;
}

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Unable to sign in.");
        setSubmitting(false);
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setSubmitting(false);
    }
  }

  function fillDemoAccount(demoEmail: string, demoPassword: string) {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border border-stone-200 bg-white p-6 sm:p-8"
      >
        <div>
          <label htmlFor="login-email" className="block text-xs font-medium text-stone-700">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rohan.buyer@demo.reservyn.in"
            className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="block text-xs font-medium text-stone-700">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-stone-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          {submitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="text-center text-xs text-stone-500">
        New to Reservyn?{" "}
        <Link
          href={`/register?next=${encodeURIComponent(nextPath)}`}
          className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900"
        >
          Create an account
        </Link>
      </p>

      <section
        aria-label="Demo accounts"
        className="rounded-lg border border-stone-200 bg-white p-5"
      >
        <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
          Demo Accounts (Local &amp; Preview Testing)
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {DEMO_ACCOUNT_HINTS.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => fillDemoAccount(account.email, account.password)}
              className="rounded-md border border-stone-200 bg-stone-50 px-3 py-2 text-left transition-colors hover:border-stone-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              <span className="block text-xs font-semibold text-stone-900">{account.label}</span>
              <span className="mt-0.5 block truncate text-[11px] text-stone-500">
                {account.email}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
