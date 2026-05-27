"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");

    startTransition(async () => {
      try {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          setError(error.message);
          return;
        }
        router.push("/account");
        router.refresh();
      } catch {
        setError(
          "Authentication is not yet configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
        );
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-7">
      <label className="block">
        <span className="eyebrow block mb-2">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
        />
      </label>
      <label className="block">
        <div className="flex items-baseline justify-between mb-2">
          <span className="eyebrow">Password</span>
          <Link
            href="/forgot-password"
            className="text-[11px] uppercase tracking-[0.14em] text-muted hover:text-accent"
          >
            Forgot?
          </Link>
        </div>
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
        />
      </label>

      {error && (
        <p className="text-sm text-danger border-l-2 border-danger pl-3">
          {error}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full justify-center"
        disabled={pending}
      >
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
