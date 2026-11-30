import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-black/10 bg-[#171717] text-white">
        <div className="container grid gap-8 py-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-kicker text-[#d6d6d6]">About Prestige</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Professional service rooted in precision and care.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#e5e5e5] md:text-lg">
              Prestige Watch and Jewelry LLC is a trusted business specializing in watch and jewelry repair,
              maintenance, and restoration. With more than 25 years of experience, the focus remains on
              quality workmanship, attention to detail, and thoughtful service that protects the value and
              longevity of every piece.
            </p>
          </div>

          <div className="relative h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#080808] shadow-[0_24px_80px_rgba(0,0,0,0.25)] sm:h-[360px] md:h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"
              alt="Close-up of luxury watchmaker tools and a wristwatch"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <p className="section-kicker">Our approach</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
              Established experience, refined standards.
            </h2>
            <p className="text-lg leading-8 text-[#171717]">
              Prestige has built a reputation around dependable, professional care for watches and jewelry.
              Every repair and service is approached with the understanding that each item carries personal
              meaning, sentimental value, and practical importance.
            </p>
            <p className="text-lg leading-8 text-[#171717]">
              The business is committed to preserving the function, appearance, and longevity of treasured
              pieces through precise workmanship and careful attention to even the smallest details.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Quality workmanship",
                text: "Thoughtful craftsmanship that values precision and long-term care.",
              },
              {
                title: "Attention to detail",
                text: "Careful inspection and methodical work help preserve the condition of every piece.",
              },
              {
                title: "Professional service",
                text: "Reliable, respectful service tailored to the needs of each client and item.",
              },
              {
                title: "Preservation",
                text: "A focus on maintaining function, condition, and value for years to come.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_12px_35px_rgba(8,8,8,0.04)]">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8E001B]">{item.title}</p>
                <p className="mt-4 text-base leading-7 text-[#171717]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f4f4] py-16 md:py-20">
        <div className="container">
          <div className="rounded-[2rem] border border-black/10 bg-white p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="section-kicker">Our commitment</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#080808] md:text-4xl">
                  RESTORE • MAINTAIN • PRESERVE
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-[#171717]">
                  Maintaining and preserving watches and jewelry requires more than routine care. It takes a
                  disciplined approach to workmanship, a clear understanding of quality, and a commitment to
                  helping each piece continue to serve its purpose beautifully over time.
                </p>
              </div>

              <div className="flex items-center justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#8E001B] bg-[#8E001B] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#6b0015]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
