import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Container";
import { SignupForm } from "./SignupForm";

export const metadata = {
  title: "Apply for an Account",
  description: "Apply for a Yantra account.",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-20 lg:py-0 order-2 lg:order-1">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="lg:hidden font-display text-2xl tracking-[-0.02em] block mb-10"
          >
            Yantra<span className="text-accent">.</span>
          </Link>
          <Eyebrow>Yantra Account</Eyebrow>
          <h1 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05] tracking-[-0.025em] text-balance">
            Apply for an account.
          </h1>
          <p className="mt-3 text-muted text-pretty">
            Accounts are open to qualified buyers, sellers, and members of
            invited firms. We respond to every application personally within
            two working days.
          </p>

          <SignupForm />

          <p className="mt-8 text-sm text-muted">
            Already a member?{" "}
            <Link href="/login" className="text-ink underline decoration-accent underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden lg:block bg-ink order-1 lg:order-2">
        <Image
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1800&q=80"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/10 to-ink/85" />
        <div className="absolute inset-0 p-16 flex flex-col justify-between text-bg">
          <Link href="/" className="font-display text-2xl tracking-[-0.02em] ml-auto">
            Yantra<span className="text-accent">.</span>
          </Link>
          <blockquote className="max-w-md ml-auto text-right">
            <p className="font-display text-3xl leading-[1.2] tracking-[-0.01em] text-bg/90 text-pretty">
              &ldquo;Distinguished homes, quietly placed.&rdquo;
            </p>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
