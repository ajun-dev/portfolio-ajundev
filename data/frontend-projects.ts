import type { FrontendProject } from "@/types/portfolio";

/**
 * Daftar proyek Frontend Development (format visual + deskripsi ringkas + tautan langsung).
 */
export const FRONTEND_PROJECTS: readonly FrontendProject[] = [
  {
    id: "bilasrapi",
    title: "BilasRapi",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary:
      "Aplikasi web layanan laundry modern dengan kalkulator estimasi kiloan (presisi 0,5 kg integer) & satuan, penjadwalan antar-jemput bernota digital, pelacak status 5 tahap, dan panduan simbol kain ISO 3758.",
    highlights: ["OpenAPI 3.1 & Zod", "5-Stage Order Tracker", "ISO 3758 SVG"],
    image: "/images/projects/bilasrapi.png",
    imageAlt:
      "Pratinjau tampilan website layanan laundry modern BilasRapi dengan kalkulator kiloan & satuan, pelacak cucian, dan panduan ISO 3758",
    liveUrl: "https://bilasrapi-taupe.vercel.app",
    repoUrl: "https://github.com/ajun-dev/bilasrapi",
  },
  {
    id: "clearledger",
    title: "ClearLedger",
    techLabel: "React · TypeScript · Recharts · Zod",
    year: "2026",
    summary:
      "Dashboard manajemen keuangan pribadi multi-mata uang dengan sinkronisasi kurs langsung ECB, perhitungan rasio tabungan bersih, analitik arus kas 6 bulan, serta ekspor/impor transaksi CSV & JSON.",
    highlights: ["Kurs ECB Live", "Analitik Recharts", "Multi-Mata Uang"],
    image: "/images/projects/clearledger.png",
    imageAlt:
      "Pratinjau tampilan aplikasi manajemen keuangan pribadi dan analitik arus kas multi-mata uang ClearLedger",
    liveUrl: "https://clearledger-omega-five.vercel.app",
    repoUrl: "https://github.com/ajun-dev/clearledger",
  },
  {
    id: "jelajah-dunia",
    title: "JelajahDunia",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary:
      "Atlas interaktif edukatif untuk anak usia 6–10 tahun dilengkapi filter benua, kuis bendera & ibu kota, koleksi paspor penjelajah, serta dukungan mode luring otomatis yang ramah layar sentuh.",
    highlights: ["Kuis Interaktif", "Paspor & Stiker", "Mode Luring"],
    image: "/images/projects/jelajah-dunia.png",
    imageAlt:
      "Pratinjau tampilan website atlas interaktif, kuis bendera & ibu kota, serta paspor penjelajah anak JelajahDunia",
    liveUrl: "https://jelajah-dunia.vercel.app",
    repoUrl: "https://github.com/ajun-dev/jelajah-dunia",
  },
  {
    id: "ruangseduh",
    title: "RuangSeduh",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary:
      "Web pemesanan kedai kopi spesialti Indonesia dengan kustomisasi minuman (suhu, susu, tingkat gula), keranjang & struk ambil-di-kedai, serta kalkulator rasio seduh manual pour-over presisi.",
    highlights: ["Kustomisasi Menu", "Kalkulator Rasio Seduh", "Struk Digital"],
    image: "/images/projects/ruangseduh.png",
    imageAlt:
      "Pratinjau tampilan website pemesanan kedai kopi spesialti Indonesia dan kalkulator rasio seduh manual RuangSeduh",
    liveUrl: "https://ruangseduh-three.vercel.app",
    repoUrl: "https://github.com/ajun-dev/ruangseduh",
  },
];
