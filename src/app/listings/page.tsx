import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { ListingCard } from "@/components/ui/ListingCard";
import { LISTINGS } from "@/lib/listings";

const REGIONS = ["All", "New York, NY", "California", "London", "Colorado", "Miami"];
const TYPES = ["All", "Estate", "Penthouse", "Townhouse", "Villa", "Compound"];

export const metadata = {
  title: "Residences",
  description: "Curated estates and exceptional homes for sale, by Yantra.",
};

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; region?: string; type?: string }>;
}) {
  const { q, region, type } = await searchParams;
  let results = LISTINGS;

  if (q) {
    const term = q.toLowerCase();
    results = results.filter(
      (l) =>
        l.title.toLowerCase().includes(term) ||
        l.city.toLowerCase().includes(term) ||
        l.region.toLowerCase().includes(term) ||
        l.agent.toLowerCase().includes(term)
    );
  }
  if (region && region !== "All") {
    results = results.filter((l) => l.region === region);
  }
  if (type && type !== "All") {
    results = results.filter((l) => l.type === type);
  }

  return (
    <>
      <section className="pt-36 md:pt-44 pb-12 border-b border-border">
        <Container>
          <Eyebrow>The Collection</Eyebrow>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.05] tracking-[-0.025em] max-w-3xl text-balance">
            Residences currently <em className="italic font-light text-accent">on offer.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            A finite, considered selection — refreshed each Friday and never
            padded with inventory we would not stand behind.
          </p>

          {/* FILTERS */}
          <form
            method="GET"
            className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
          >
            <label className="md:col-span-5 block">
              <span className="eyebrow block mb-2">Search</span>
              <input
                name="q"
                defaultValue={q ?? ""}
                placeholder="City, address, advisor"
                className="w-full bg-transparent border-b border-ink/40 focus:border-accent outline-none py-3 text-base"
              />
            </label>
            <label className="md:col-span-3 block">
              <span className="eyebrow block mb-2">Region</span>
              <select
                name="region"
                defaultValue={region ?? "All"}
                className="w-full bg-transparent border-b border-ink/40 focus:border-accent outline-none py-3 text-base appearance-none cursor-pointer"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label className="md:col-span-2 block">
              <span className="eyebrow block mb-2">Type</span>
              <select
                name="type"
                defaultValue={type ?? "All"}
                className="w-full bg-transparent border-b border-ink/40 focus:border-accent outline-none py-3 text-base appearance-none cursor-pointer"
              >
                {TYPES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="md:col-span-2 text-[11px] uppercase tracking-[0.18em] bg-ink text-bg py-4 hover:bg-accent transition-colors"
            >
              Refine
            </button>
          </form>
        </Container>
      </section>

      <Section>
        <Container>
          <p className="text-sm text-muted mb-10">
            Showing <strong className="text-ink font-medium">{results.length}</strong>{" "}
            {results.length === 1 ? "residence" : "residences"}.
          </p>
          {results.length === 0 ? (
            <p className="py-24 text-center text-muted">
              No residences match these criteria. Try broadening your search, or{" "}
              <a href="/contact" className="text-accent underline">
                speak with an advisor
              </a>
              .
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {results.map((l, i) => (
                <ListingCard key={l.slug} listing={l} priority={i < 3} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
