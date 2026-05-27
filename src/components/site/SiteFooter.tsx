import Link from "next/link";

const COLS = [
  {
    title: "Discover",
    links: [
      { label: "Listings", href: "/listings" },
      { label: "Private Exclusives", href: "/exclusives" },
      { label: "Neighborhoods", href: "/neighborhoods" },
      { label: "New Developments", href: "/developments" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Sell with Yantra", href: "/sell" },
      { label: "Valuation", href: "/valuation" },
      { label: "Membership", href: "/membership" },
      { label: "Concierge", href: "/concierge" },
    ],
  },
  {
    title: "Firm",
    links: [
      { label: "About", href: "/about" },
      { label: "Advisors", href: "/agents" },
      { label: "Journal", href: "/journal" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    title: "Offices",
    links: [
      { label: "New York", href: "/offices/new-york" },
      { label: "Los Angeles", href: "/offices/los-angeles" },
      { label: "Miami", href: "/offices/miami" },
      { label: "London", href: "/offices/london" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-bg/85 mt-24">
      <div className="container-max py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="font-display text-3xl tracking-[-0.02em] text-bg"
            >
              Yantra<span className="text-accent">.</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bg/65">
              A private brokerage for distinguished residences. Curated by
              advisors who treat every transaction as a confidence.
            </p>
            <form className="mt-8 flex border-b border-bg/25 pb-2 max-w-sm">
              <input
                type="email"
                required
                placeholder="Subscribe to the Journal"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-bg/40 text-bg"
              />
              <button
                type="submit"
                className="text-[11px] uppercase tracking-[0.18em] text-accent hover:text-bg transition-colors"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="eyebrow !text-bg/55 mb-5">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-bg/75 hover:text-accent transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-bg/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-bg/45">
          <p>© {new Date().getFullYear()} Yantra Residential, Inc.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-bg">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-bg">
              Terms
            </Link>
            <Link href="/fair-housing" className="hover:text-bg">
              Fair Housing
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
