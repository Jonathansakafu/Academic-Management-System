"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function LoginForm({ t }: { t: Dictionary }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError(t.auth.invalidCredentials);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="email"
          className="block font-body text-xs font-medium tracking-wide uppercase text-ink/60"
        >
          {t.auth.email}
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jina@shule.ac.tz"
          className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink/30 focus-visible:border-gold"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block font-body text-xs font-medium tracking-wide uppercase text-ink/60"
        >
          {t.auth.password}
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink/30 focus-visible:border-gold"
        />
      </div>

      {error && (
        <p className="font-body text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-navy py-2.5 font-body text-sm font-medium text-cream transition hover:bg-navy-light disabled:opacity-60"
      >
        {loading ? t.auth.signingIn : t.auth.signIn}
      </button>

      <p className="text-center font-body text-sm text-ink/60">
        {t.auth.noAccount}{" "}
        <Link
          href="/register"
          className="font-medium text-navy hover:text-gold"
        >
          {t.auth.registerHere}
        </Link>
      </p>
    </form>
  );
}
