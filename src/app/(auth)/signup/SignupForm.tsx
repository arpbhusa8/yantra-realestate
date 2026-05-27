"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export function SignupForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    const password = String(fd.get("password") ?? "");
    const fullName = `${fd.get("first") ?? ""} ${fd.get("last") ?? ""}`.trim();

    startTransition(async () => {
      try {
        const supabase = createClient();
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) {
          setError(error.message);
          return;
        }
        setInfo("Application received. Check your email to confirm.");
        setTimeout(() => router.push("/login"), 1500);
      } catch {
        setError(
          "Sign-up is not yet configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
        );
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7">
      <label className="block">
        <span className="eyebrow block mb-2">First name</span>
        <input
          name="first"
          required
          className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
        />
      </label>
      <label className="block">
        <span className="eyebrow block mb-2">Last name</span>
        <input
          name="last"
          required
          className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
        />
      </label>
      <label className="block col-span-2">
        <span className="eyebrow block mb-2">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
        />
      </label>
      <label className="block col-span-2">
        <span className="eyebrow block mb-2">Password</span>
        <input
          type="password"
          name="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
        />
      </label>

      {error && (
        <p className="col-span-2 text-sm text-danger border-l-2 border-danger pl-3">
          {error}
        </p>
      )}
      {info && (
        <p className="col-span-2 text-sm text-success border-l-2 border-success pl-3">
          {info}
        </p>
      )}

      <div className="col-span-2 pt-2">
        <Button
          type="submit"
          size="lg"
          className="w-full justify-center"
          disabled={pending}
        >
          {pending ? "Submitting…" : "Submit application"}
        </Button>
      </div>
      <p className="col-span-2 text-xs text-muted text-pretty">
        By submitting you agree to be contacted by a Yantra advisor. We do not
        share your details with third parties.
      </p>
    </form>
  );
}
