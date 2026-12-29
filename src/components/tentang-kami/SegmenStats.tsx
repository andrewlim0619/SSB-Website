import { aboutText } from "@/data/aboutCopy";
import type { ContactLanguage } from "@/data/contactCopy";
import FadeUp from "@/components/ui/FadeUp";

const segments = [
  {
    label: "Hotel",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    label: "Restoran",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    label: "Kafe",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3" />
      </svg>
    ),
  },
  {
    label: "Retail",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    label: "Distributor",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    label: "Industri Makanan",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
];

export default function SegmenStats({ language = "id" }: { language?: ContactLanguage }) {
  const t = (text: string) => aboutText(language, text);
  return (
    <>
      {/* Segmen Industri */}
      <section className="py-16 bg-blue-50">
        <div className="container-pad">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

            <FadeUp>
              <span className="text-xs font-bold text-teal uppercase tracking-widest block mb-2">{t("Segmen Kami")}</span>
              <h2 className="text-2xl md:text-3xl font-bold text-navy leading-tight">
                {t("Melayani Berbagai")}<br />{t("Segmen Industri")}
              </h2>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                {t("Kami melayani berbagai pelanggan di Indonesia, mulai dari hotel, restoran, kafe, retail, distributor, hingga industri makanan.")}
              </p>
            </FadeUp>

            <FadeUp delay={80} className="md:col-span-2">
              <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
                {segments.map((s) => (
                  <div
                    key={s.label}
                    className="bg-white rounded-2xl p-4 flex flex-col items-center text-center gap-3 shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center text-navy">
                      {s.icon}
                    </div>
                    <span className="text-xs font-bold text-navy leading-tight">{t(s.label)}</span>
                  </div>
                ))}
              </div>
            </FadeUp>

          </div>
        </div>
      </section>
    </>
  );
}
