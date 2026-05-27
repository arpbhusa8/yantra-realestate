import Link from "next/link";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ListingCard } from "@/components/ui/ListingCard";
import { LISTINGS } from "@/lib/listings";

export const metadata = {
  title: "Private Exclusives",
  description:
    "Off-market and pre-market residences, reserved for members of the Yantra list.",
};

export default function ExclusivesPage() {
  const exclusives = LISTINGS.filter((l) => l.status === "exclusive");

  return (
    <>
      <section className="relative pt-36 md:pt-44 pb-16 bg-ink text-bg overflow-hidden">
        <Container>
          <Eyebrow className="!text-bg/60">Private Exclusives</Eyebrow>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.05] tracking-[-0.025em] text-bg max-w-4xl text-balance">
            The homes the market <em className="italic font-light text-accent">never sees.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-bg/75 text-pretty">
            One in three Yantra transactions never reaches a public listing
            service. A small selection is made visible here, to invite the
            right conversation. The remainder is shared only with members of
            our private list.
          </p>
          <div className="mt-10 flex gap-4">
            <Button href="/membership" variant="accent">
              Request membership
            </Button>
            <Link
              href="/listings"
              className="text-[11px] uppercase tracking-[0.18em] text-bg/70 hover:text-bg self-center"
            >
              Public residences →
            </Link>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          {exclusives.length === 0 ? (
            <p className="py-24 text-center text-muted">
              No public exclusives at present.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {exclusives.map((l, i) => (
                <ListingCard key={l.slug} listing={l} priority={i < 3} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
