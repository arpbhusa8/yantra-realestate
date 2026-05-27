import Image from "next/image";
import { Check } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "Membership",
  description:
    "Yantra Private — by-invitation access to off-market residences, valuations, and white-glove concierge.",
};

const TIERS = [
  {
    name: "Yantra List",
    price: "Complimentary",
    cadence: "by application",
    blurb:
      "A weekly digest of our most considered residences, including off-market homes not yet on the public record.",
    perks: [
      "Friday digest of new and forthcoming listings",
      "Early access (48 hours) to public exclusives",
      "Quarterly market letter from our research desk",
      "Confidential advisor introductions",
    ],
    cta: "Apply to join",
    accent: false,
  },
  {
    name: "Private",
    price: "By application",
    cadence: "invitation only",
    blurb:
      "Reserved for active buyers and sellers in the $5M+ tier. The private exclusives list, with a dedicated senior advisor.",
    perks: [
      "Full off-market inventory access",
      "Dedicated senior advisor",
      "Annual residence valuation",
      "Architectural and design partners network",
      "Priority showings worldwide",
      "Concierge for travel between properties",
    ],
    cta: "Request invitation",
    accent: true,
  },
  {
    name: "Private Office",
    price: "Bespoke",
    cadence: "by introduction",
    blurb:
      "A single point of contact across an entire residential portfolio. For families and offices holding multi-city homes.",
    perks: [
      "Family-office level reporting",
      "Acquisitions desk across nine cities",
      "Discreet representation under non-disclosure",
      "Legal, tax, and architectural coordination",
      "Direct line to senior partners",
    ],
    cta: "Speak with a partner",
    accent: false,
  },
];

const PERKS = [
  {
    title: "The off-market list",
    body: "One in three Yantra sales never reaches a public listing service. Members see them first.",
  },
  {
    title: "A senior advisor on call",
    body: "Every Private member is paired with one of our senior directors — not a junior, not a pool.",
  },
  {
    title: "Annual valuation",
    body: "A discreet, professional valuation of your residence each year, prepared by our research desk.",
  },
  {
    title: "The Yantra Quarterly",
    body: "An honest market letter — what we are seeing across our desks, in plain language, without spin.",
  },
  {
    title: "Architectural partners",
    body: "Curated introductions to the architects, designers, and craftspeople we work with most often.",
  },
  {
    title: "Concierge between homes",
    body: "Travel between your residences arranged by our concierge — pre-arrival, staff, and stocking included.",
  },
];

export default function MembershipPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[85vh] min-h-[640px] overflow-hidden bg-ink text-bg">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/30 to-ink" />
        <Container className="relative h-full flex flex-col justify-end pb-20 md:pb-28">
          <Reveal>
            <Eyebrow className="!text-bg/60">Yantra Private</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.04] tracking-[-0.025em] text-bg max-w-4xl text-balance">
              Access reserved for those who <em className="italic font-light text-accent">prefer not to be seen.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-lg text-bg/75 leading-relaxed text-pretty">
              Membership is by application. There is no fee for the introductory
              list, and no public price for the upper tiers. We work in
              confidence, by referral, with people we have come to know.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* TIERS */}
      <Section>
        <Container>
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <Eyebrow className="justify-center inline-flex">Three tiers, one principle</Eyebrow>
              <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-balance">
                We are not selling access. We are <em className="italic font-light text-accent">offering it.</em>
              </h2>
            </div>
          </Reveal>

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {TIERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <div
                  className={`flex h-full flex-col p-10 ${
                    t.accent
                      ? "bg-ink text-bg"
                      : "bg-bg-elevated border border-border"
                  }`}
                >
                  <h3
                    className={`font-display text-3xl ${
                      t.accent ? "text-bg" : "text-ink"
                    }`}
                  >
                    {t.name}
                  </h3>
                  <p
                    className={`mt-2 text-[11px] uppercase tracking-[0.18em] ${
                      t.accent ? "text-accent" : "text-muted"
                    }`}
                  >
                    {t.cadence}
                  </p>
                  <p
                    className={`mt-8 font-display text-3xl ${
                      t.accent ? "text-bg" : "text-ink"
                    }`}
                  >
                    {t.price}
                  </p>
                  <p
                    className={`mt-6 text-base leading-relaxed text-pretty ${
                      t.accent ? "text-bg/75" : "text-muted"
                    }`}
                  >
                    {t.blurb}
                  </p>
                  <ul className="mt-8 space-y-3.5 flex-1">
                    {t.perks.map((p) => (
                      <li
                        key={p}
                        className={`flex items-start gap-3 text-sm leading-relaxed ${
                          t.accent ? "text-bg/85" : "text-ink/80"
                        }`}
                      >
                        <Check
                          size={14}
                          className={`mt-1 shrink-0 ${
                            t.accent ? "text-accent" : "text-accent"
                          }`}
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    <Button
                      href="/contact"
                      variant={t.accent ? "accent" : "outline"}
                      className="w-full justify-center"
                    >
                      {t.cta}
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* PERKS GRID */}
      <section className="bg-surface">
        <Container className="py-24 md:py-32">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>What members receive</Eyebrow>
              <h2 className="mt-5 font-display text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em] text-balance">
                The kind of details that are difficult to put in a brochure.
              </h2>
            </div>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {PERKS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <div className="border-t border-ink/15 pt-6">
                  <h3 className="font-display text-2xl tracking-[-0.01em]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-ink/75 leading-relaxed text-pretty">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* APPLICATION */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5">
              <Eyebrow>Apply</Eyebrow>
              <h2 className="mt-5 font-display text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em] text-balance">
                A brief application, and a private conversation.
              </h2>
              <p className="mt-6 text-lg text-ink/75 leading-relaxed">
                Most members hear back within two working days. We approach
                every application personally — not as a form, but as the
                beginning of a relationship.
              </p>
            </div>
            <form className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
              <label className="block md:col-span-1">
                <span className="eyebrow block mb-2">First name</span>
                <input
                  required
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block md:col-span-1">
                <span className="eyebrow block mb-2">Last name</span>
                <input
                  required
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block md:col-span-1">
                <span className="eyebrow block mb-2">Email</span>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block md:col-span-1">
                <span className="eyebrow block mb-2">Phone</span>
                <input
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="eyebrow block mb-2">Tier of interest</span>
                <select
                  defaultValue="Private"
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base appearance-none cursor-pointer"
                >
                  <option>Yantra List</option>
                  <option>Private</option>
                  <option>Private Office</option>
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="eyebrow block mb-2">
                  How were you introduced to Yantra? (Optional)
                </span>
                <textarea
                  rows={3}
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base resize-none"
                />
              </label>
              <div className="md:col-span-2 pt-2">
                <Button type="submit" variant="primary" size="lg">
                  Submit application
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </Section>
    </>
  );
}
