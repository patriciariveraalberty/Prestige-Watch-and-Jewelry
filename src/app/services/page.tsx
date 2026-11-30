import Image from "next/image";
import Link from "next/link";

const serviceDetails = [
  {
    title: "Watch Repair",
    description:
      "Watch repair involves careful attention to the condition, function, and precision of a timepiece. Prestige supports the maintenance of reliable performance and helps preserve the integrity of watches that are valued for both practical use and lasting craftsmanship.",
    image:
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Jewelry Repair",
    description:
      "Jewelry repair focuses on preserving the appearance and condition of valued pieces. Thoughtful repair work helps maintain the beauty and longevity of jewelry, whether it is part of a daily collection or a treasured item that deserves careful attention.",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Battery Replacement",
    description:
      "Timely battery replacement helps maintain reliable timekeeping and consistent performance. Proper replacement care supports the continued function of watches and helps prevent unnecessary wear or disruption to regular use.",
    image:
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Movement Service",
    description:
      "Movement service focuses on the internal mechanism of a watch and its proper operation. Routine attention to the movement helps support accurate function and protects the long-term performance of the timepiece.",
    image:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="border-b border-black/10 bg-[#171717] text-white">
        <div className="container py-16 md:py-20">
          <p className="section-kicker text-[#d6d6d6]">Our Services</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Trusted watch and jewelry care with a focus on lasting quality.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#e5e5e5] md:text-lg">
            Prestige Watch and Jewelry LLC provides professional care for the pieces that matter most,
            supporting both function and preservation through expert attention and dependable craftsmanship.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container space-y-8">
          {serviceDetails.map((service, index) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-[0_20px_55px_rgba(8,8,8,0.04)]"
            >
              <div className="grid gap-0 lg:grid-cols-2">
                <div className={index % 2 === 0 ? "order-1" : "order-2 lg:order-1"}>
                  <div className="relative h-full min-h-[260px]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                <div className={index % 2 === 0 ? "order-2 p-8 md:p-10 lg:p-12" : "order-1 p-8 md:p-10 lg:p-12"}>
                  <p className="section-kicker">Service {index + 1}</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-[#171717]">{service.description}</p>
                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-full border border-[#8E001B] bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
