import Image from "next/image";
import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/wholesale", label: "Wholesale Services" },
  { href: "/contact", label: "Contact Us" },
];

const services = [
  "Watch Repair",
  "Jewelry Repair",
  "Battery Replacement",
  "Movement Service",
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-[#171717] text-[#f4f4f4]">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/prestige-logo.png"
                alt="Prestige Watch and Jewelry LLC logo"
                width={170}
                height={64}
                className="h-auto w-[120px] md:w-[150px]"
              />
            </Link>
            <div>
              <p className="text-lg font-semibold tracking-[0.08em] text-white">Prestige Watch and Jewelry LLC</p>
              <p className="mt-2 text-sm tracking-[0.2em] text-[#d8d8d8]">RESTORE • MAINTAIN • PRESERVE</p>
            </div>
            <a href="tel:8138096977" className="inline-block text-sm text-[#f4f4f4] transition-colors hover:text-white">
              813-809-6977
            </a>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d4d4d4]">Navigation</p>
            <ul className="mt-4 space-y-3 text-sm text-[#e5e5e5]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d4d4d4]">Services</p>
            <ul className="mt-4 space-y-3 text-sm text-[#e5e5e5]">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#d4d4d4]">Contact</p>
            <div className="mt-4 space-y-3 text-sm text-[#e5e5e5]">
              <p>Prestige Watch and Jewelry LLC</p>
              <a href="tel:8138096977" className="inline-block transition-colors hover:text-white">813-809-6977</a>
              <a href="mailto:prestigewatchjewelry@gmail.com" className="inline-block transition-colors hover:text-white">
                prestigewatchjewelry@gmail.com
              </a>
              <Link href="/contact" className="inline-block transition-colors hover:text-white">
                Request Service
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-[#d4d4d4]">
          © {year} Prestige Watch and Jewelry LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
