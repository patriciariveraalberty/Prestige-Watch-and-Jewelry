import Link from "next/link";

const businessTypes = [
  "Jewelry Stores",
  "Watch Retailers",
  "Independent Businesses",
  "Commercial Clients",
];

const reasonsToPartner = [
  "Over 25 years of business experience.",
  "Professional watch and jewelry repair services.",
  "Attention to detail.",
  "Commitment to quality workmanship.",
  "A focus on long-term business relationships.",
];

export default function WholesalePage() {
  return (
    <main>
      <section className="border-b border-black/10 bg-[#080808] text-white">
        <div className="container py-16 md:py-20">
          <div className="max-w-4xl">
            <p className="section-kicker">Wholesale Services</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Wholesale Watch &amp; Jewelry Repair
            </h1>
            <h2 className="mt-5 text-xl font-medium leading-8 text-[#e5e5e5] md:text-2xl">
              Your Trusted Partner in Professional Repair Services.
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#d9d9d9]">
              Prestige Watch and Jewelry LLC works with jewelry stores, watch retailers, and other businesses
              seeking dependable wholesale watch and jewelry repair services. With over 25 years of experience,
              we aim to build lasting business relationships through professional workmanship and attention to detail.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
            >
              Contact Us About Wholesale
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="section-kicker">Who We Work With</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              Repair support for businesses that serve watches and jewelry.
            </h2>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {businessTypes.map((businessType) => (
              <li
                key={businessType}
                className="border-b border-black/10 py-5 text-xl font-medium text-[#171717]"
              >
                {businessType}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <p className="section-kicker">Our Partnership Approach</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              Two ways to work with Prestige.
            </h2>
          </div>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <article className="border-t border-[#8E001B] pt-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#080808]">
                Wholesale Repair Services
              </h3>
              <p className="mt-4 text-lg leading-8 text-[#171717]">
                Businesses can send watches and jewelry to Prestige for professional repair services.
              </p>
            </article>
            <article className="border-t border-[#8E001B] pt-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#080808]">
                Ongoing Business Partnerships
              </h3>
              <p className="mt-4 text-lg leading-8 text-[#171717]">
                Businesses can establish ongoing working relationships or service agreements with Prestige for
                their repair needs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-16 text-white md:py-20">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker text-[#d6d6d6]">Why Partner With Prestige?</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Experience and care for your business.
            </h2>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {reasonsToPartner.map((reason) => (
              <li key={reason} className="py-4 text-lg leading-7 text-[#e5e5e5]">
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="bg-[#f4f4f4] px-6 py-10 text-center md:px-12 md:py-12">
            <p className="section-kicker">Wholesale Inquiries</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              Let&apos;s Build a Partnership.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#171717]">
              Interested in wholesale repair services or establishing a business partnership? Contact Prestige
              Watch and Jewelry LLC to discuss your business needs.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
