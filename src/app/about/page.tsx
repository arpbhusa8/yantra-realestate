import Image from "next/image";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "About",
  description:
    "A quieter idea of what a brokerage can be. Yantra was founded in 2014.",
};

const STATS = [
  ["2014", "Founded"],
  ["42", "Advisors"],
  ["9", "Cities"],
  ["$14.2B", "Residential volume"],
];

const VALUES = [
  {
    n: "01",
    title: "Discretion before everything",
    body: "Every conversation is a confidence. Every name a privilege. We do not discuss our clients in public, in print, or to one another.",
  },
  {
    n: "02",
    title: "Fewer listings, by design",
    body: "We take fewer homes. We represent them more carefully. We refuse anything we would not stand behind.",
  },
  {
    n: "03",
    title: "Paid to think",
    body: "Our advisors are paid to consider, not to transact. We do not push a sale. We do not chase a fee.",
  },
  {
    n: "04",
    title: "A long time horizon",
    body: "We are building a firm that will outlast its founders — slowly, in confidence, one relationship at a time.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[80vh] min-h-[600px] overflow-hidden bg-ink text-bg">
        <Image
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink" />
        <Container className="relative h-full flex flex-col justify-end pb-20 md:pb-28">
          <Reveal>
            <Eyebrow className="!text-bg/60">A private brokerage</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.04] tracking-[-0.025em] text-bg max-w-4xl text-balance">
              A quieter idea of what a brokerage <em className="italic font-light text-accent">can be.</em>
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* STORY */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5">
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-5 font-display text-3xl md:text-5xl leading-[1.1] tracking-[-0.02em] text-balance">
                Founded in 2014 with one residence and a long view.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6 text-lg text-ink/80 leading-relaxed text-pretty max-w-2xl">
              <p>
                Yantra was founded by three advisors who had each spent fifteen
                years inside the largest brokerages in New York, London, and
                Los Angeles — and who shared a frustration with the way the
                industry had come to behave.
              </p>
              <p>
                The premise was simple. Take fewer listings. Represent them
                with the care of an auctioneer. Refuse anything we would not
                stand behind. Pay our advisors to think, not to transact. And
                never speak about our clients.
              </p>
              <p>
                Twelve years on, Yantra is still small. We are still private.
                And we are still answerable, first, to the families and homes
                we represent.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* STATS */}
      <section className="bg-ink text-bg">
        <Container className="py-20 md:py-28">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0">
            {STATS.map(([v, l]) => (
              <div key={l} className="md:border-l md:border-bg/15 first:md:border-l-0 md:pl-10">
                <p className="font-display text-5xl md:text-7xl text-bg leading-none">
                  {v}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-bg/55">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* VALUES */}
      <Section>
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Principles</Eyebrow>
            <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-balance">
              Four lines we will not cross.
            </h2>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={(i % 2) * 0.08}>
                <div>
                  <p className="font-display italic text-xl text-accent">{v.n}</p>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl tracking-[-0.01em]">
                    {v.title}
                  </h3>
                  <p className="mt-4 text-ink/75 leading-relaxed text-pretty">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <section className="bg-surface">
        <Container className="py-24 md:py-32 text-center">
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-balance max-w-3xl mx-auto">
            We would be glad to be introduced.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact" variant="primary">
              Speak to an advisor
            </Button>
            <Button href="/membership" variant="outline">
              Apply to Yantra Private
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
