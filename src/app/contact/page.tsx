import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-black/10 bg-[#171717] text-white">
        <div className="container py-16 md:py-20">
          <p className="section-kicker text-[#d6d6d6]">Contact Us</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Let&apos;s discuss your watch or jewelry service needs.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#e5e5e5] md:text-lg">
            Prestige Watch and Jewelry LLC is available to help with service inquiries and maintenance questions.
            Please use the form below or call directly for assistance.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-black/10 bg-[#080808] p-8 text-white shadow-[0_20px_55px_rgba(8,8,8,0.12)] md:p-10">
            <p className="section-kicker text-[#cfcfcf]">Business contact</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Prestige Watch and Jewelry LLC</h2>

            <div className="mt-8 space-y-5 text-base text-[#e5e5e5]">
              <p>
                <span className="block text-xs font-medium uppercase tracking-[0.18em] text-[#d4d4d4]">Phone</span>
                <a href="tel:8138096977" className="mt-2 inline-block text-lg font-medium text-white hover:text-[#f0d8dd]">
                  813-809-6977
                </a>
              </p>
              <p>
                <span className="block text-xs font-medium uppercase tracking-[0.18em] text-[#d4d4d4]">Service inquiries</span>
                <span className="mt-2 block max-w-sm leading-7 text-[#e5e5e5]">
                  Customers can contact the business regarding watch repair, jewelry repair, battery replacement,
                  movement service, and other maintenance concerns.
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-[0_20px_55px_rgba(8,8,8,0.04)] md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
