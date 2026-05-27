import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ListingCard } from "@/components/ui/ListingCard";
import { LISTINGS, getListing, ADVISORS } from "@/lib/listings";
import { formatPrice, formatNumber } from "@/lib/utils";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) return {};
  return {
    title: `${l.title} · ${l.city}`,
    description: l.blurb,
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();

  const advisor = ADVISORS.find(
    (a) => a.name === listing.agent
  ) ?? ADVISORS[0];

  const similar = LISTINGS.filter(
    (l) => l.slug !== listing.slug && l.region === listing.region
  ).slice(0, 3);
  const fillers = LISTINGS.filter(
    (l) => l.slug !== listing.slug && !similar.includes(l)
  ).slice(0, 3 - similar.length);
  const related = [...similar, ...fillers];

  return (
    <>
      {/* HERO GALLERY */}
      <section className="pt-24 md:pt-28">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <Eyebrow>{listing.type} · {listing.region}</Eyebrow>
              <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] tracking-[-0.025em] text-balance">
                {listing.title}
              </h1>
              <p className="mt-3 text-muted inline-flex items-center gap-2">
                <MapPin size={14} />
                {listing.address} · {listing.city}
              </p>
            </div>
            <div className="md:text-right">
              <p className="font-display text-3xl md:text-4xl">
                {formatPrice(listing.price)}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-accent">
                {listing.status === "exclusive" ? "Private Exclusive" : listing.status === "new" ? "Just Listed" : "Available"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-8 relative aspect-[4/3] overflow-hidden">
              <Image
                src={listing.gallery[0]}
                alt={listing.title}
                fill
                priority
                sizes="(min-width:768px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-3">
              {listing.gallery.slice(1, 3).map((src) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] md:aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width:768px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* KEY FACTS STRIP */}
      <section className="mt-12 md:mt-16 border-y border-border bg-bg-elevated">
        <Container className="py-8">
          <dl className="grid grid-cols-2 md:grid-cols-5 gap-y-6 md:gap-0">
            {[
              ["Beds", listing.beds],
              ["Baths", listing.baths],
              ["Interior", `${formatNumber(listing.sqft)} sqft`],
              ["Lot", listing.lotAcres ? `${listing.lotAcres} acres` : "—"],
              ["Built", listing.yearBuilt],
            ].map(([k, v]) => (
              <div key={k as string} className="md:border-l first:md:border-l-0 md:border-border md:pl-8">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 font-display text-2xl md:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section className="pt-16 md:pt-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* DESCRIPTION */}
            <div className="lg:col-span-7 xl:col-span-8">
              <Eyebrow>About this residence</Eyebrow>
              <p className="mt-6 font-display text-2xl md:text-3xl leading-[1.3] tracking-[-0.015em] text-pretty">
                {listing.blurb}
              </p>
              <div className="mt-8 prose-base text-ink/80 text-lg leading-relaxed max-w-2xl text-pretty space-y-6">
                <p>{listing.description}</p>
                <p>
                  Every Yantra residence is represented exclusively, with a
                  dedicated advisor, photographer, and concierge through close.
                  We invite private viewings by appointment only.
                </p>
              </div>

              <div className="mt-14">
                <Eyebrow>Notable features</Eyebrow>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 text-ink/85">
                  {listing.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-base border-b border-border pb-3"
                    >
                      <span className="text-accent mt-2 h-px w-4 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AGENT CTA */}
            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="sticky top-28 border border-border bg-bg-elevated p-8">
                <Eyebrow>Listed by</Eyebrow>
                <div className="mt-6 flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full bg-surface">
                    <Image
                      src={`https://images.unsplash.com/${advisor.avatar}?auto=format&fit=crop&w=200&q=80`}
                      alt={advisor.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg">{advisor.name}</p>
                    <p className="text-xs text-muted">{advisor.title}</p>
                  </div>
                </div>

                <form className="mt-8 space-y-5">
                  <label className="block">
                    <span className="eyebrow block mb-2">Your name</span>
                    <input
                      required
                      className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-2 text-base"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow block mb-2">Email</span>
                    <input
                      type="email"
                      required
                      className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-2 text-base"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow block mb-2">Phone</span>
                    <input
                      className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-2 text-base"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow block mb-2">Message</span>
                    <textarea
                      rows={3}
                      defaultValue={`Please send further information regarding ${listing.title}.`}
                      className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-2 text-base resize-none"
                    />
                  </label>
                  <Button type="submit" className="w-full justify-center">
                    Request a private viewing
                  </Button>
                </form>

                <p className="mt-6 text-xs text-muted text-pretty">
                  Every inquiry is treated in confidence. Yantra does not share
                  client details with third parties.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* SIMILAR */}
      {related.length > 0 && (
        <Section className="bg-surface">
          <Container>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div>
                <Eyebrow>You may also consider</Eyebrow>
                <h2 className="mt-4 font-display text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em]">
                  Other residences of note
                </h2>
              </div>
              <Link
                href="/listings"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink hover:text-accent"
              >
                All Residences <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {related.map((l) => (
                <ListingCard key={l.slug} listing={l} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
