import Image from "next/image";
import Link from "next/link";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ADVISORS } from "@/lib/listings";

export const metadata = {
  title: "Advisors",
  description: "Senior advisors at Yantra, by office.",
};

export default function AgentsPage() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-16 border-b border-border">
        <Container>
          <Eyebrow>The Firm</Eyebrow>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.05] tracking-[-0.025em] max-w-3xl text-balance">
            Senior advisors, by <em className="italic font-light text-accent">name.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Yantra is a small firm by intention. Each of our advisors carries a
            book they would recognize on sight — and treats every transaction
            as a confidence.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {ADVISORS.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.06}>
                <Link href={`/agents/${a.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                    <Image
                      src={`https://images.unsplash.com/${a.avatar}?auto=format&fit=crop&w=900&q=80`}
                      alt={a.name}
                      fill
                      sizes="(min-width:1024px) 33vw, 50vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03] grayscale group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-6">
                    <h2 className="font-display text-2xl">{a.name}</h2>
                    <p className="mt-1 text-sm text-muted">{a.title}</p>
                    <p className="mt-5 text-sm text-ink/75 leading-relaxed line-clamp-3">
                      {a.bio}
                    </p>
                    <div className="mt-6 pt-5 border-t border-border flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-muted">
                      <span>
                        <strong className="text-accent">{a.sold}</strong> sold
                      </span>
                      <span>{a.languages}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
