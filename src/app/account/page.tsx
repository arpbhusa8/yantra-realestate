import Link from "next/link";
import { redirect } from "next/navigation";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Your Account" };

export default async function AccountPage() {
  let email = "";
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/login");
    email = user.email ?? "";
  } catch {
    redirect("/login");
  }

  return (
    <Section className="pt-32">
      <Container>
        <Eyebrow>Your Account</Eyebrow>
        <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.025em]">
          Welcome back.
        </h1>
        <p className="mt-4 text-muted">{email}</p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ["Saved Residences", "Homes you have marked for follow-up.", "/account/saved"],
            ["Off-Market Alerts", "Quiet updates from your advisor.", "/account/alerts"],
            ["Advisor Messages", "Your private correspondence with Yantra.", "/account/messages"],
          ].map(([title, body, href]) => (
            <Link
              key={title}
              href={href}
              className="block border border-border bg-bg-elevated p-8 hover:border-ink transition-colors"
            >
              <h2 className="font-display text-2xl">{title}</h2>
              <p className="mt-3 text-sm text-muted">{body}</p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-accent">
                Open →
              </p>
            </Link>
          ))}
        </div>

        <form action="/auth/signout" method="POST" className="mt-16">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </Container>
    </Section>
  );
}
