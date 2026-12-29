import { foodserviceText } from "@/data/foodserviceCopy";
import type { ContactLanguage } from "@/data/contactCopy";
import Image from "next/image";
import FadeUp from "@/components/ui/FadeUp";

const platforms = [
  { name: "99 Ranch Market",     image: "/images/client%20logos/platform/99_ranch_market_logo.png",             scale: 1.4 },
  { name: "Allfresh",            image: "/images/client%20logos/platform/Allfresh.jpg",                         scale: 1.2 },
  { name: "Diamond Supermarket", image: "/images/client%20logos/platform/Diamond-Supermarket_processed.png",    scale: 1.2 },
  { name: "Foodhall",            image: "/images/client%20logos/platform/Logo-Foodhall-800x480_processed.png",  scale: 1.1 },
  { name: "Grand Lucky",         image: "/images/client%20logos/platform/GrandLucky_Superstore_.svg",          scale: 1.3 },
  { name: "Papaya Market",       image: "/images/client%20logos/platform/Papaya-Market_processed.png",          scale: 1.3 },
  { name: "Rumah Buah",          image: "/images/client%20logos/platform/logo-partner-13-rumah-buah-logo.jpeg", scale: 1.4 },
];

const doubled = [...platforms, ...platforms];

export default function SaluranPenjualan({ language = "id" }: { language?: ContactLanguage }) {
  const t = (text: string) => foodserviceText(language, text);
  return (
    <section className="py-16 bg-white relative overflow-hidden">

      <div className="container-pad">
        <FadeUp className="text-center mb-12">
          <span className="text-xs font-bold text-teal uppercase tracking-widest block mb-2">{t("Platform Kami")}</span>
          <h2 className="text-2xl md:text-3xl font-bold text-navy">{t("Saluran Penjualan Kami")}</h2>
          <p className="text-sm text-gray-500 mt-2">{t("Temukan produk SSB di berbagai platform terpercaya.")}</p>
        </FadeUp>
      </div>

      {/* Marquee — full bleed so fade reaches screen edges */}
      <div
        className="overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      >
        <div
          className="flex gap-5 w-max"
          style={{ animation: "ssb-marquee 30s linear infinite" }}
        >
          {doubled.map((p, i) => (
            <div
              key={i}
              className="flex-shrink-0 bg-white border border-gray-200 rounded-2xl px-7 py-4 flex items-center justify-center shadow-sm"
              style={{ width: "160px", height: "80px" }}
            >
              <div className="relative w-full h-full" style={{ transform: `scale(${p.scale})` }}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-contain"
                  sizes="160px" quality={90}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
