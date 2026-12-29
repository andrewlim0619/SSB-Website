"use client";
import { useContactLanguage } from "@/components/hubungi-kami/ContactLanguageProvider";
import { shopText } from "@/data/shopCopy";
import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

export default function MarketplaceSection() {
  const { language } = useContactLanguage();
  const t = (text: string) => shopText(language, text);
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      {/* Background: homepage banner */}
      <Image
        src="/images/banner/homepage_banner.png"
        alt="Background"
        fill
        className="object-cover object-center"
        priority={false} sizes="100vw"
      />

      {/* Mobile: soft full overlay so text is readable on portrait screens */}
      <div className="absolute inset-0 bg-white/40 md:hidden" />

      {/* Teal gradient — very faded */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0,168,150,0.15) 0%, rgba(0,168,150,0.08) 45%, rgba(0,168,150,0.02) 70%, rgba(0,168,150,0.00) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-pad">
        <FadeUp className="max-w-lg">
          <p className="text-teal text-xs font-bold uppercase tracking-widest mb-2">
            {t("Belanja Online")}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-3 leading-snug">
            {t("Tersedia di Marketplace Terpercaya")}
          </h2>
          <p className="text-gray-700 text-sm mb-8 leading-relaxed">
            {t("Temukan berbagai produk pilihan kami melalui marketplace resmi untuk kemudahan pembelian retail.")}
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="https://www.tokopedia.com/theduckking"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl px-5 py-3 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
              style={{ minWidth: 160, height: 60 }}
            >
              <Image
                src="/images/icons/tokopedia_full_logo.png"
                alt="Tokopedia"
                width={140}
                height={38}
                className="object-contain"
                quality={90}
              />
            </a>
            <a
              href="https://www.blibli.com/brand/the-duck-king-sauce"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl px-5 py-3 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow"
              style={{ minWidth: 120, height: 60 }}
            >
              <Image
                src="/images/icons/blibli_logo.png"
                alt="Blibli"
                width={100}
                height={34}
                className="object-contain"
                quality={90}
              />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
