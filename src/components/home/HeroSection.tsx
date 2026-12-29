"use client";
import { useContactLanguage } from "@/components/hubungi-kami/ContactLanguageProvider";
import { shopText } from "@/data/shopCopy";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  const { language } = useContactLanguage();
  const t = (text: string) => shopText(language, text);
  return (
    <section className="relative md:min-h-screen flex items-start overflow-hidden">

      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner/Homepage%20Banner.png"
          alt="PT Selera Sukses Bersama — Supplier Frozen Dimsum dan Makanan Premium Indonesia"
          fill
          className="object-cover object-center"
          priority sizes="100vw"
        />
        {/* Horizontal gradient — white on left, transparent on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.85) 30%, rgba(255,255,255,0.45) 55%, rgba(255,255,255,0) 70%)",
          }}
        />
        {/* Extra mobile overlay — softens the photo behind the copy on small screens */}
        <div className="absolute inset-0 bg-white/70 md:hidden" />
      </div>

      {/* Text */}
      <div className="relative z-10 w-full pt-9 pb-24 md:pt-12 md:pb-16 px-6 sm:px-12 lg:px-20">
        <div className="max-w-lg">

          <span
            className="inline-block bg-teal/10 text-teal text-xs font-semibold px-3 py-1 rounded mb-4 tracking-wider uppercase"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.1s both" }}
          >
            {t("Distributor & Supplier Frozen Food Indonesia")}
          </span>

          <h1
            className="text-[32px] tracking-tight sm:text-4xl md:tracking-normal lg:text-5xl font-bold text-navy leading-tight mb-4"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.25s both" }}
          >
            {t("Supplier & Distributor")}{" "}
            <span className="text-teal">
              {t("Frozen Food & Dimsum Premium")}
            </span>{" "}
            {t("Jakarta & Indonesia")}
          </h1>

          <p
            className="text-gray-700 text-sm md:text-base mb-3 leading-relaxed"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.4s both" }}
          >
            <span className="md:hidden">
              {t("SSB menyediakan frozen food, dimsum SKS, dan saus The Duck King untuk bisnis kuliner di seluruh Indonesia.")}
            </span>
            <span className="hidden md:inline">
              {t("PT Selera Sukses Bersama adalah distributor dan supplier frozen food, frozen dimsum SKS, serta saus premium The Duck King — melayani hotel, restoran, kafe, retail, dan distributor di Jakarta, Jabodetabek, dan seluruh Indonesia.")}
            </span>
          </p>
          <p
            className="text-gray-600 text-sm mb-8 leading-relaxed"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.4s both" }}
          >
            <span className="md:hidden">
              {t("Halal bersertifikat, kualitas konsisten, distribusi andal.")}
            </span>
            <span className="hidden md:inline">
              {t("Produk halal bersertifikat, kualitas konsisten, distribusi andal — solusi frozen food B2B terpercaya untuk bisnis Anda.")}
            </span>
          </p>

          <div
            className="grid min-[360px]:grid-cols-2 gap-3 md:flex md:flex-wrap"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.55s both" }}
          >
            <Link href="/produk" className="btn-primary justify-center px-3 text-xs min-h-12 md:px-6 md:text-sm">
              {t("LIHAT PRODUK")}
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/hubungi-kami" className="btn-outline justify-center px-3 text-xs min-h-12 md:px-6 md:text-sm">
              {t("HUBUNGI KAMI")}
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
