"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface RegisterFormProps {
  nextPath: string;
}

export function RegisterForm({ nextPath }: RegisterFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState<"BUYER" | "SELLER">("BUYER");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, city, role, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Unable to create account.");
        setSubmitting(false);
        return;
      }

      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Network error while creating account.");
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border border-stone-200 bg-white p-6 sm:p-8"
      >
        <div>
          <label htmlFor="reg-name" className="block text-xs font-medium text-stone-700">
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya Sharma"
            className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
          />
        </div>

        <div>
          <label htmlFor="reg-email" className="block text-xs font-medium text-stone-700">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-city" className="block text-xs font-medium text-stone-700">
              City (Optional)
            </label>
            <input
              id="reg-city"
              type="text"
              autoComplete="address-level2"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Bengaluru"
              className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
            />
          </div>

          <div>
            <label htmlFor="reg-role" className="block text-xs font-medium text-stone-700">
              Account Type
            </label>
            <select
              id="reg-role"
              value={role}
              onChange={(e) => setRole(e.target.value === "SELLER" ? "SELLER" : "BUYER")}
              className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
            >
              <option value="BUYER">Buyer</option>
              <option value="SELLER">Seller</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="reg-password" className="block text-xs font-medium text-stone-700">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 chars, 1 letter and 1 number"
            className="mt-1.5 w-full rounded-md border border-stone-300 px-3.5 py-2.5 text-sm text-stone-950 focus:border-stone-900 focus:outline-2 focus:outline-stone-900"
          />
        </div>

        <div>
          <label htmlFor="reg-confirm" className="block text-xs font-medium text-stone-700">
            Confirm Password
          </label>
          <input
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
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
          {submitting ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="text-center text-xs text-stone-500">
        Already have an account?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(nextPath)}`}
          className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 hover:decoration-stone-900"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
