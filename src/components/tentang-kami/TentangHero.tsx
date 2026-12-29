import { aboutText } from "@/data/aboutCopy";
import type { ContactLanguage } from "@/data/contactCopy";
import Image from "next/image";
import Link from "next/link";

export default function TentangHero({ language = "id" }: { language?: ContactLanguage }) {
  const t = (text: string) => aboutText(language, text);
  return (
    <section className="relative min-h-[75vh] flex items-center overflow-hidden">

      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner/warehouse.jpg"
          alt={t("PT Selera Sukses Bersama — Gudang Distribusi Frozen Dimsum dan Makanan Premium Indonesia")}
          fill
          className="object-cover object-center"
          priority sizes="100vw"
        />
        {/* Horizontal gradient — white on left, transparent on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.88) 30%, rgba(255,255,255,0.50) 55%, rgba(255,255,255,0) 72%)",
          }}
        />
        {/* Mobile overlay — keeps text readable on small screens */}
        <div className="absolute inset-0 bg-white/70 md:hidden" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full py-20 px-6 sm:px-12 lg:px-20">
        <div className="max-w-xl">

          <span
            className="inline-block bg-teal/10 text-teal text-xs font-semibold px-3 py-1 rounded mb-5 tracking-wider uppercase"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.1s both" }}
          >
            {t("Tentang Kami")}
          </span>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-4"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.25s both" }}
          >
            {t("Mengenal")}{" "}
            <span className="text-teal">PT Selera Sukses Bersama</span>
          </h1>

          <p
            className="text-xs font-semibold text-navy/50 uppercase tracking-widest mb-4"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.35s both" }}
          >
            {t("Distributor & Supplier Frozen Food Terpercaya — Jakarta, Jabodetabek & Indonesia")}
          </p>

          <p
            className="text-sm text-gray-600 leading-relaxed mb-8 max-w-md"
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.45s both" }}
          >
            {t("PT Selera Sukses Bersama adalah distributor dan supplier frozen food, frozen dimsum SKS, dan saus premium The Duck King — melayani hotel, restoran, kafe, retail, dan distributor di Jakarta, Jabodetabek, dan seluruh Indonesia.")}
          </p>

          <div
            style={{ animation: "ssb-fade-up 0.6s ease-out 0.58s both" }}
          >
            <Link href="/hubungi-kami" className="btn-teal">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              {t("HUBUNGI KAMI")}
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
