import Image from "next/image";
import Link from "next/link";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { NEIGHBORHOODS } from "@/lib/listings";

export const metadata = {
  title: "Neighborhoods",
  description: "Where our clients live, in their own words.",
};

export default function NeighborhoodsPage() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-16 border-b border-border">
        <Container>
          <Eyebrow>Neighborhoods</Eyebrow>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.05] tracking-[-0.025em] max-w-3xl text-balance">
            Where our clients live, in their <em className="italic font-light text-accent">own words.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Considered editorial guides to the neighborhoods our advisors know
            best — and the residences we represent within them.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {NEIGHBORHOODS.map((n, i) => (
              <Reveal key={n.name} delay={(i % 2) * 0.08}>
                <Link
                  href={`/neighborhoods/${n.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group block"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <Image
                      src={`https://images.unsplash.com/${n.image}?auto=format&fit=crop&w=1400&q=80`}
                      alt={n.name}
                      fill
                      sizes="(min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-editorial)] group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-6">
                    <p className="eyebrow">{n.region}</p>
                    <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-[-0.015em]">
                      {n.name}
                    </h2>
                    <p className="mt-4 text-ink/75 leading-relaxed max-w-md">
                      {n.blurb}
                    </p>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-accent">
                      {n.listings} residences →
                    </p>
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
