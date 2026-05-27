import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ListingCard } from "@/components/ui/ListingCard";
import { Reveal } from "@/components/ui/Reveal";
import { LISTINGS, NEIGHBORHOODS, ADVISORS, PRESS } from "@/lib/listings";

export default function HomePage() {
  const featured = LISTINGS.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[700px] w-full overflow-hidden bg-ink text-bg">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/85" />

        <div className="relative h-full container-max flex flex-col justify-end pb-20 md:pb-28">
          <Reveal>
            <span className="eyebrow !text-bg/70 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              A private brokerage · Est. 2014
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-[-0.025em] text-bg max-w-4xl text-balance">
              Distinguished homes, <em className="italic font-light text-accent">quietly placed.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base md:text-lg text-bg/75 leading-relaxed text-pretty">
              Yantra is a residential brokerage built for the few. We represent
              one in twenty thousand homes — and the families who live in them —
              with discretion, conviction, and care.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <form
              action="/listings"
              className="mt-12 max-w-2xl flex items-center gap-3 border-b border-bg/40 pb-3"
            >
              <Search size={18} className="text-bg/60 shrink-0" />
              <input
                type="search"
                name="q"
                placeholder="City, neighborhood, address, or advisor"
                aria-label="Search listings"
                className="flex-1 bg-transparent outline-none text-base placeholder:text-bg/45 text-bg"
              />
              <button
                type="submit"
                className="text-[11px] uppercase tracking-[0.18em] text-accent hover:text-bg transition-colors"
              >
                Search
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.18em] text-bg/55">
              <span>
                <strong className="text-bg/90 font-medium">$14.2B</strong>{" "}
                · in residential volume
              </span>
              <span>
                <strong className="text-bg/90 font-medium">42</strong> ·
                advisors
              </span>
              <span>
                <strong className="text-bg/90 font-medium">9</strong> · cities
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRESS */}
      <section className="border-y border-border bg-bg-elevated">
        <Container className="py-8">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-70">
            <span className="eyebrow">As seen in</span>
            {PRESS.map((p) => (
              <span
                key={p}
                className="font-display italic text-lg md:text-xl text-ink/75"
              >
                {p}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* FEATURED */}
      <Section>
        <Container>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <Eyebrow>Featured Residences</Eyebrow>
                <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] max-w-2xl text-balance">
                  A considered selection, refreshed each Friday.
                </h2>
              </div>
              <Button href="/listings" variant="outline">
                All Residences
                <ArrowUpRight size={14} />
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {featured.map((l, i) => (
              <Reveal key={l.slug} delay={i * 0.08}>
                <ListingCard listing={l} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* PRIVATE EXCLUSIVES BAND */}
      <section className="relative bg-ink text-bg overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative container-max py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow className="!text-bg/60">Private Exclusives</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-bg text-balance">
                The homes the market <em className="italic font-light text-accent">never sees.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-bg/75 text-lg leading-relaxed">
                One in three Yantra transactions never reaches a public listing
                service. Off-market access is reserved for members of our
                private list — by invitation, after a brief conversation.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/membership" variant="accent">
                  Request Membership
                </Button>
                <Button href="/exclusives" variant="outline" className="border-bg/40 !text-bg hover:!bg-bg hover:!text-ink">
                  Browse Public Exclusives
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              ["2.9%", "higher close price"],
              ["20%", "faster to contract"],
              ["83", "off-market homes / year"],
              ["1,400", "members worldwide"],
            ].map(([n, l]) => (
              <Reveal key={l as string} delay={0.16}>
                <div className="border border-bg/15 p-7">
                  <p className="font-display text-4xl md:text-5xl text-bg leading-none">
                    {n}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-bg/55">
                    {l}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEIGHBORHOODS */}
      <Section>
        <Container>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <Eyebrow>Neighborhoods</Eyebrow>
                <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] max-w-2xl text-balance">
                  Where our clients live, in their own words.
                </h2>
              </div>
              <Button href="/neighborhoods" variant="link">
                All Neighborhoods →
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {NEIGHBORHOODS.map((n, i) => (
              <Reveal key={n.name} delay={i * 0.06}>
                <Link
                  href={`/neighborhoods/${n.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group block"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={`https://images.unsplash.com/${n.image}?auto=format&fit=crop&w=1000&q=80`}
                      alt={n.name}
                      fill
                      sizes="(min-width:1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-editorial)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                    <div className="absolute inset-0 p-6 flex flex-col justify-end text-bg">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-bg/65">
                        {n.region}
                      </p>
                      <h3 className="mt-1 font-display text-2xl text-bg">
                        {n.name}
                      </h3>
                      <p className="mt-3 text-xs text-bg/70 line-clamp-3">
                        {n.blurb}
                      </p>
                      <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-accent">
                        {n.listings} residences →
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* PHILOSOPHY / EDITORIAL */}
      <section className="bg-surface">
        <Container className="py-28 md:py-40 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-center">
          <div className="md:col-span-5 relative aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
              alt=""
              fill
              sizes="(min-width:768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-7">
            <Reveal>
              <Eyebrow>Our Philosophy</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-3xl md:text-5xl leading-[1.1] tracking-[-0.02em] text-balance">
                We do not believe a home is a commodity, and we do not work as
                though it is.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-8 space-y-6 text-ink/80 text-lg leading-relaxed max-w-xl text-pretty">
                <p>
                  Yantra was founded on a quieter idea of what a brokerage can
                  be. We take fewer listings, by design. We work in confidence,
                  by instinct. And we represent each home with the care of an
                  auctioneer, not the urgency of a salesperson.
                </p>
                <p>
                  Across nine cities and three continents, we are a small firm
                  by intention. Our advisors are paid to think, not transact.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10">
                <Button href="/about" variant="link">
                  Read our story →
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ADVISORS */}
      <Section>
        <Container>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <Eyebrow>Senior Advisors</Eyebrow>
                <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] max-w-2xl text-balance">
                  Trusted with the things you do not put in writing.
                </h2>
              </div>
              <Button href="/agents" variant="link">
                Meet the team →
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {ADVISORS.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link
                  href={`/agents/${a.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                    <Image
                      src={`https://images.unsplash.com/${a.avatar}?auto=format&fit=crop&w=900&q=80`}
                      alt={a.name}
                      fill
                      sizes="(min-width:1024px) 33vw, 50vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03] grayscale group-hover:grayscale-0"
                    />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-xl">{a.name}</h3>
                    <p className="mt-1 text-sm text-muted">{a.title}</p>
                    <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-accent">
                      {a.sold} sold
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <section className="bg-ink text-bg">
        <Container className="py-24 md:py-32 text-center">
          <Reveal>
            <Eyebrow className="!text-bg/55 justify-center inline-flex">
              Begin a conversation
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-4xl md:text-7xl leading-[1.05] tracking-[-0.025em] text-bg max-w-4xl mx-auto text-balance">
              The most considered moves are made <em className="italic font-light text-accent">privately.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl mx-auto text-bg/70 text-lg leading-relaxed">
              Whether you are buying, selling, or simply curious about what your
              residence is worth — every conversation begins in confidence.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap gap-4 justify-center">
              <Button href="/contact" variant="accent">
                Speak to an advisor
              </Button>
              <Button href="/valuation" variant="outline" className="border-bg/35 !text-bg hover:!bg-bg hover:!text-ink">
                Request a valuation
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
