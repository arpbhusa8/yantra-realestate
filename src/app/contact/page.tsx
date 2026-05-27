import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Contact",
  description: "Speak with a Yantra advisor in confidence.",
};

const OFFICES = [
  { city: "New York", address: "11 Howard Street, NY 10013", phone: "+1 (212) 555 0410" },
  { city: "Los Angeles", address: "9200 Sunset Boulevard, CA 90069", phone: "+1 (310) 555 0118" },
  { city: "Miami", address: "1111 Lincoln Road, FL 33139", phone: "+1 (305) 555 0292" },
  { city: "London", address: "1 Carlos Place, Mayfair W1K 3AT", phone: "+44 20 7946 0212" },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-12">
        <Container>
          <Eyebrow>Begin a conversation</Eyebrow>
          <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.05] tracking-[-0.025em] max-w-4xl text-balance">
            We would be glad to hear from <em className="italic font-light text-accent">you.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Every inquiry is read by a senior advisor, in confidence, and
            answered personally within two working days.
          </p>
        </Container>
      </section>

      <Section className="pt-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <form className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
              <label className="block">
                <span className="eyebrow block mb-2">First name</span>
                <input
                  required
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block">
                <span className="eyebrow block mb-2">Last name</span>
                <input
                  required
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block">
                <span className="eyebrow block mb-2">Email</span>
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block">
                <span className="eyebrow block mb-2">Phone</span>
                <input
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="eyebrow block mb-2">I am interested in</span>
                <select
                  defaultValue="Buying"
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base appearance-none cursor-pointer"
                >
                  <option>Buying</option>
                  <option>Selling</option>
                  <option>A valuation of my residence</option>
                  <option>Membership</option>
                  <option>Working at Yantra</option>
                  <option>Press</option>
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="eyebrow block mb-2">Message</span>
                <textarea
                  rows={5}
                  className="w-full bg-transparent border-b border-ink/30 focus:border-accent outline-none py-3 text-base resize-none"
                />
              </label>
              <div className="md:col-span-2 pt-2">
                <Button type="submit" size="lg">
                  Send in confidence
                </Button>
              </div>
            </form>

            <aside className="lg:col-span-5 space-y-10">
              <div>
                <Eyebrow>By post</Eyebrow>
                <ul className="mt-6 space-y-7">
                  {OFFICES.map((o) => (
                    <li key={o.city} className="border-b border-border pb-7">
                      <p className="font-display text-2xl">{o.city}</p>
                      <p className="mt-2 text-sm text-muted">{o.address}</p>
                      <a
                        href={`tel:${o.phone.replace(/\s/g, "")}`}
                        className="mt-2 inline-block text-[11px] uppercase tracking-[0.18em] text-accent hover:underline"
                      >
                        {o.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
