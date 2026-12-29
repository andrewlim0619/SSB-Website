import type { ContactLanguage } from "./contactCopy";

const english: Record<string, string> = {
  "BERANDA": "HOME",
  "PRODUK": "PRODUCTS",
  "TENTANG KAMI": "ABOUT US",
  "JASA BOGA": "FOODSERVICE",
  "HUBUNGI KAMI": "CONTACT US",
  "Beranda": "Home",
  "Produk": "Products",
  "Tentang Kami": "About Us",
  "Jasa Boga": "Foodservice",
  "Hubungi Kami": "Contact Us",
  "Kantor Kami": "Our Office",
  "LOKASI": "LOCATION",
  "Buka di Google Maps": "Open in Google Maps",
  "Navigasi": "Navigation",
  "Kontak": "Contact",
  "Mulai Sekarang": "Get Started",
  "Punya Ide Produk atau": "Have a Product Idea or",
  "Kebutuhan Khusus?": "Specific Requirements?",
  "Tim kami siap membantu Anda mengembangkan solusi makanan terbaik untuk bisnis Anda.": "Our team is ready to help you develop the right food solutions for your business.",
  "HUBUNGI KAMI SEKARANG": "CONTACT US TODAY"
};

export function layoutText(language: ContactLanguage, text: string): string {
  return language === "en" ? english[text] ?? text : text;
}
