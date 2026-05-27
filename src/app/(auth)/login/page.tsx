import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Container";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your Yantra account.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden lg:block bg-ink">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/10 to-ink/85" />
        <div className="absolute inset-0 p-16 flex flex-col justify-between text-bg">
          <Link href="/" className="font-display text-2xl tracking-[-0.02em]">
            Yantra<span className="text-accent">.</span>
          </Link>
          <blockquote className="max-w-md">
            <p className="font-display text-3xl leading-[1.2] tracking-[-0.01em] text-bg/90 text-pretty">
              &ldquo;The most considered moves are made privately.&rdquo;
            </p>
            <footer className="mt-6 text-[11px] uppercase tracking-[0.18em] text-bg/55">
              — Yantra, est. 2014
            </footer>
          </blockquote>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-20 lg:py-0">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="lg:hidden font-display text-2xl tracking-[-0.02em] block mb-10"
          >
            Yantra<span className="text-accent">.</span>
          </Link>
          <Eyebrow>Members</Eyebrow>
          <h1 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05] tracking-[-0.025em]">
            Welcome back.
          </h1>
          <p className="mt-3 text-muted">
            Sign in to access your saved residences, off-market alerts, and
            advisor messages.
          </p>

          <LoginForm />

          <p className="mt-8 text-sm text-muted">
            Not yet a member?{" "}
            <Link href="/signup" className="text-ink underline decoration-accent underline-offset-4">
              Apply for an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
