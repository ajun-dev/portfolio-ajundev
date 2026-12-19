import type { FrontendProject } from "@/types/portfolio";

/**
 * Daftar proyek Frontend Development (diurutkan berdasarkan hasil audit objektif
 * kompleksitas performa & arsitektur, kualitas visual/UX, relevansi industri, dan standar produksi).
 */
export const FRONTEND_PROJECTS: readonly FrontendProject[] = [
  {
    id: "laju-data",
    title: "LajuData",
    techLabel: "React 19 · TypeScript · TanStack Virtual · Zod",
    year: "2026",
    summary:
      "Konsol data operasional & pengiriman B2B berperforma tinggi dengan virtualisasi 10.000 baris (~22 node DOM aktif, komputasi filter/sort <10 ms), sortir multi-kolom (Shift+Klik), filter faset tersinkron URL, aksi massal dengan Undo, detail drawer tervalidasi Zod, telemetri performa langsung, dan ekspor CSV RFC 4180 aman OWASP.",
    highlights: [
      "10.000 Baris Virtualized",
      "Multi-Sort & URL Sync",
      "Bulk Undo & Live Telemetry",
    ],
    image: "/images/projects/laju-data.png",
    imageAlt:
      "Pratinjau konsol data operasional enterprise 10.000 baris ter-virtualisasi LajuData dengan KPI dinamis, filter faset, dan telemetri performa",
    liveUrl: "https://laju-data.vercel.app",
    repoUrl: "https://github.com/ajun-dev/laju-data",
  },
  {
    id: "alur-kerja",
    title: "AlurKerja",
    techLabel: "React 19 · TypeScript · @dnd-kit · Zod",
    year: "2026",
    summary:
      "Ruang kerja B2B SaaS papan Kanban & manajemen sprint 4 kolom dengan drag-and-drop pointer/keyboard aksesibel (WCAG 2.2 AA), indikator batas WIP, riwayat Undo/Redo 30 snapshot, Command Palette (Ctrl+K), filter tersinkron URL, serta ekspor/impor JSON & CSV RFC 4180 aman OWASP.",
    highlights: [
      "Accessible DnD & WIP Limit",
      "Undo/Redo & Ctrl+K Palette",
      "OWASP CSV & OpenAPI 3.1",
    ],
    image: "/images/projects/alur-kerja.png",
    imageAlt:
      "Pratinjau ruang kerja papan Kanban dan manajemen sprint B2B SaaS AlurKerja dengan 4 kolom, progres story point, dan batas WIP",
    liveUrl: "https://alur-kerja.vercel.app",
    repoUrl: "https://github.com/ajun-dev/alur-kerja",
  },
  {
    id: "nusa-loka",
    title: "NusaLoka",
    techLabel: "React 19 · TypeScript · HTML5 Canvas · Zod",
    year: "2026",
    summary:
      "Galeri digital interaktif & atelier generatif 6 mahakarya arsitektur dan wastra Nusantara dengan perender prosedural High-DPI Canvas, titik anotasi kuratorial, audit kontras pigmen W3C WCAG 2.2 langsung, studio 60 FPS (ekspor wallpaper PNG 1920×1080 & W3C Design Tokens JSON), serta koleksi kurasi lokal.",
    highlights: [
      "6 Procedural Canvas Engines",
      "WCAG 2.2 Contrast & W3C Tokens",
      "1920×1080 HD PNG Export",
    ],
    image: "/images/projects/nusa-loka.png",
    imageAlt:
      "Pratinjau pameran digital interaktif dan atelier motif Nusantara NusaLoka menampilkan karya prosedural Parang Rusak Barong, anotasi kuratorial, dan audit kontras pigmen WCAG 2.2",
    liveUrl: "https://nusa-loka-rho.vercel.app",
    repoUrl: "https://github.com/ajun-dev/nusa-loka",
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
    id: "ruangseduh",
    title: "RuangSeduh",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary:
      "Website pemesanan kedai kopi spesialti Indonesia dengan kustomisasi minuman (suhu, susu, tingkat gula), keranjang & struk ambil-di-kedai, serta kalkulator rasio seduh manual pour-over.",
    highlights: ["Kustomisasi Menu", "Kalkulator Rasio Seduh", "Struk Digital"],
    image: "/images/projects/ruangseduh.png",
    imageAlt:
      "Pratinjau tampilan website pemesanan kedai kopi spesialti Indonesia dan kalkulator rasio seduh manual RuangSeduh",
    liveUrl: "https://ruangseduh-three.vercel.app",
    repoUrl: "https://github.com/ajun-dev/ruangseduh",
  },
  {
    id: "bilasrapi",
    title: "BilasRapi",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary:
      "Aplikasi web layanan laundry modern dengan kalkulator estimasi kiloan (kelipatan 0,5 kg) & satuan, penjadwalan antar-jemput dengan nota digital, pelacak status 5 tahap, dan panduan simbol kain ISO 3758.",
    highlights: ["OpenAPI 3.1 & Zod", "5-Stage Order Tracker", "ISO 3758 SVG"],
    image: "/images/projects/bilasrapi.png",
    imageAlt:
      "Pratinjau tampilan website layanan laundry modern BilasRapi dengan kalkulator kiloan & satuan, pelacak cucian, dan panduan ISO 3758",
    liveUrl: "https://bilasrapi-taupe.vercel.app",
    repoUrl: "https://github.com/ajun-dev/bilasrapi",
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
];
