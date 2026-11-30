import Image from "next/image";
import Link from "next/link";

const serviceCards = [
  {
    title: "Watch Repair",
    description: "Precision care for timepieces that require functional and cosmetic attention.",
    href: "/services",
  },
  {
    title: "Jewelry Repair",
    description: "Expert care for preserving the beauty, structure, and condition of valued pieces.",
    href: "/services",
  },
  {
    title: "Battery Replacement",
    description: "Timely replacement to keep watches performing reliably and consistently.",
    href: "/services",
  },
  {
    title: "Movement Service",
    description: "Focused attention on the internal mechanism to support proper operation.",
    href: "/services",
  },
];

export default function Home() {
  return (
    <main>
      <section className="border-b border-black/10 bg-[#080808] text-white">
        <div className="container grid gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="max-w-xl">
            <Image
              src="/prestige-logo-black.png"
              alt="Prestige Watch and Jewelry LLC"
              width={420}
              height={252}
              priority
              className="mb-5 h-auto w-[190px] md:w-[240px]"
            />
            <p className="section-kicker">RESTORE • MAINTAIN • PRESERVE</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Expert Watch & Jewelry Repair. Timeless Craftsmanship.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#d9d9d9]">
              With over 25 years of experience, Prestige provides meticulous care for watches and jewelry,
              helping clients preserve function, beauty, and lasting value.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
              >
                Explore Our Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white/50 hover:bg-white/5"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#080808] shadow-[0_24px_80px_rgba(0,0,0,0.25)] md:h-[540px]">
            <Image
              src="/images/prestige-rolex.png"
              alt="Luxury watch close-up"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f4f4f4]">Crafted with care</p>
              <p className="mt-2 text-xl font-medium text-white">Precision. Reliability. Preservation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">Introduction</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              Established expertise in watch and jewelry care.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-[#171717]">
            <p>
              Prestige Watch and Jewelry LLC is an established business specializing in watch and jewelry repair,
              maintenance, and preservation. The focus is simple: provide professional service with precision,
              respect, and an unwavering commitment to quality.
            </p>
            <p>
              Whether the need is a careful repair, replacement, or routine maintenance, every piece is approached
              with the attention it deserves and the understanding that lasting value comes from thoughtful care.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <p className="section-kicker">Experience</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              25+ Years of Experience
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              "Careful handling and a respect for detail are essential in every repair.",
              "Professional workmanship supports the long-term reliability of watches and jewelry.",
              "Experience helps ensure that each service is approached with patience and precision.",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-black/10 bg-[#f4f4f4] p-6">
                <p className="text-lg leading-8 text-[#171717]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="section-kicker">Our Services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              Watch and jewelry care designed for lasting performance.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {serviceCards.map((service) => (
              <div key={service.title} className="flex flex-col rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_16px_40px_rgba(8,8,8,0.04)]">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8E001B]">Service</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#080808]">{service.title}</h3>
                <p className="mt-4 flex-1 text-base leading-7 text-[#171717]">{service.description}</p>
                <Link href={service.href} className="mt-6 inline-flex self-start text-sm font-semibold uppercase tracking-[0.18em] text-[#8E001B] hover:text-[#6b0015]">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#171717] py-16 text-white md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-kicker text-[#d6d6d6]">Wholesale Services</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Your Business. Our Craftsmanship. A Trusted Partnership.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#e5e5e5]">
              Prestige Watch and Jewelry LLC provides wholesale watch and jewelry repair services for jewelry
              stores, watch retailers, and other businesses. With over 25 years of experience, we offer
              professional repair support and opportunities for ongoing business partnerships.
            </p>
            <Link
              href="/wholesale"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
            >
              Inquire About Wholesale Services
            </Link>
          </div>

          <div className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d6d6d6]">Who We Partner With</p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {[
                "Jewelry Stores",
                "Watch Retailers",
                "Independent Businesses",
                "Commercial Clients",
              ].map((partner) => (
                <li key={partner} className="border-b border-white/15 py-4 text-lg text-white">
                  {partner}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-16 text-white md:py-20">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <p className="section-kicker text-[#d6d6d6]">Brand Philosophy</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              RESTORE • MAINTAIN • PRESERVE
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-[#e5e5e5]">
              Every watch and piece of jewelry deserves careful attention and lasting care. Prestige is dedicated
              to preserving the function, appearance, and longevity of the items clients trust to us, helping
              them remain as meaningful and useful as the day they were first treasured.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="rounded-[2rem] border border-black/10 bg-white p-8 md:p-12">
            <div className="flex flex-col gap-6 text-center md:text-left lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="section-kicker">Contact</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
                  Ready to speak with Prestige?
                </h2>
                <p className="mt-4 text-lg leading-8 text-[#171717]">
                  Call <a href="tel:8138096977" className="font-semibold text-[#8E001B]">813-809-6977</a> to discuss your service inquiry.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
