"use client";

import TentangHero from "@/components/tentang-kami/TentangHero";
import PerjalananKami from "@/components/tentang-kami/PerjalananKami";
import VisiMisi from "@/components/tentang-kami/VisiMisi";
import NilaiPerusahaan from "@/components/tentang-kami/NilaiPerusahaan";
import SegmenStats from "@/components/tentang-kami/SegmenStats";
import JangkauanDistribusi from "@/components/tentang-kami/JangkauanDistribusi";
import SertifikasiStandar from "@/components/tentang-kami/SertifikasiStandar";
import BuktiSertifikasi from "@/components/shared/BuktiSertifikasi";
import TentangCTA from "@/components/tentang-kami/TentangCTA";

import { useContactLanguage } from "@/components/hubungi-kami/ContactLanguageProvider";

export default function AboutPage() {
  const { language } = useContactLanguage();
  return (
    <div lang={language}>
      <TentangHero language={language} />
      <PerjalananKami language={language} />
      <VisiMisi language={language} />
      <NilaiPerusahaan language={language} />
      <SegmenStats language={language} />
      <JangkauanDistribusi language={language} />
      <SertifikasiStandar language={language} />
      <BuktiSertifikasi language={language} />
      <TentangCTA language={language} />
    </div>
  );
}
