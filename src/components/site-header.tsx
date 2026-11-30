"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/wholesale", label: "Wholesale Services" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-md">
      <div className="container">
        <nav className="flex items-center justify-between py-4 md:py-5">
          <Link href="/" className="flex items-center" aria-label="Prestige Watch and Jewelry home">
            <Image
              src="/images/prestige-logo.png"
              alt="Prestige Watch and Jewelry LLC logo"
              width={170}
              height={64}
              priority
              className="h-auto w-[120px] md:w-[170px]"
            />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium tracking-[0.12em] text-[#171717] transition-colors duration-200 hover:text-[#8E001B]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center lg:flex">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#8E001B] bg-[#8E001B] px-5 py-2.5 text-sm font-semibold tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#6b0015]"
            >
              Contact Us
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#8E001B] bg-[#8E001B] px-3 py-2 text-xs font-semibold tracking-[0.12em] text-white"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((value) => !value)}
              aria-expanded={isOpen}
              aria-label="Toggle navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-lg text-[#080808]"
            >
              {isOpen ? "×" : "☰"}
            </button>
          </div>
        </nav>

        {isOpen ? (
          <div className="border-t border-black/10 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium tracking-[0.12em] text-[#171717] hover:text-[#8E001B]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
