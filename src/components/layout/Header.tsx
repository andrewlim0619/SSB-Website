"use client";

import { layoutText } from "@/data/layoutCopy";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useContactLanguage } from "@/components/hubungi-kami/ContactLanguageProvider";
import type { ContactLanguage } from "@/data/contactCopy";

const navLinks = [
  { label: "BERANDA", href: "/" },
  { label: "PRODUK", href: "/produk" },
  { label: "TENTANG KAMI", href: "/tentang-kami" },
  { label: "JASA BOGA", href: "/jasa-boga" },
  { label: "HUBUNGI KAMI", href: "/hubungi-kami" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage } = useContactLanguage();
  const t = (text: string) => layoutText(language, text);

  return (
    <header lang={language} className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top accent bar */}
      <div className="h-2 bg-navy w-full" />

      <div className="container-pad">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/images/logo/SSB_company_logo.png"
              alt="SSB Logo"
              width={42}
              height={38}
              className="object-contain" quality={90}
            />
            <Image
              src="/images/logo/SSB_text_logo.png"
              alt="SSB"
              width={84}
              height={34}
              className="object-contain"
              style={{ height: "auto" }} quality={90}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-bold tracking-wide transition-colors duration-200 hover:text-teal ${
                  pathname === link.href
                    ? "text-teal border-b-2 border-teal pb-0.5"
                    : "text-navy"
                }`}
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>

          {/* Language and mobile menu */}
          <div className="flex items-center gap-3">
              <div className="relative">
                <label htmlFor="contact-language" className="sr-only">Language / Bahasa</label>
                <select
                  id="contact-language"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value as ContactLanguage)}
                  className="appearance-none rounded-xl border border-gray-200 bg-white pl-3 pr-9 py-2.5 text-sm text-navy focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30"
                >
                  <option value="id" lang="id">Indonesia</option>
                  <option value="en" lang="en">English</option>
                </select>
                <svg aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m6 9 6 6 6-6" />
                </svg>
              </div>
            {/* Hamburger */}
            <button
              className="lg:hidden text-navy"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-md">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-6 py-3 text-sm font-semibold border-b border-gray-50 hover:text-teal hover:bg-gray-50 transition-colors ${
                pathname === link.href ? "text-teal" : "text-navy"
              }`}
            >
              {t(link.label)}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
