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
      "Aplikasi tabel data operasional dan pengiriman B2B yang bisa memuat 10.000 baris data tetap mulus pakai virtualisasi (~22 elemen DOM aktif, filter dan sortir di bawah 10 ms). Dilengkapi multi-sort (Shift+Klik), filter yang tersimpan di URL, aksi massal dengan Undo, panel detail bervalidasi Zod, monitor performa, serta ekspor CSV.",
    highlights: [
      "10.000 Baris Virtualized",
      "Multi-Sort & Filter URL",
      "Bulk Undo & Monitor Performa",
    ],
    image: "/images/projects/laju-data.png",
    imageAlt:
      "Pratinjau konsol data operasional enterprise 10.000 baris ter-virtualisasi LajuData dengan KPI dinamis, filter faset, dan telemetri performa",
    liveUrl: "https://laju-data.vercel.app",
    repoUrl: "https://github.com/ajun-dev/laju-data",
  },
  {
    id: "karsa-cv",
    title: "KarsaCV",
    techLabel: "React 19 · TypeScript · CSS Print A4 · Zod · Figma",
    year: "2026",
    summary:
      "Studio penyusun CV ramah ATS bergaya split-pane hasil Design-to-Code dari sistem desain Figma 1440×900 (62 Variables). Dilengkapi 3 template tipografi A4 satu kolom yang sinkron ke URL, analisis kesiapan ATS deterministik 10 kriteria dengan tombol fokus langsung ke editor, Undo/Redo 25 langkah, cetak PDF A4 vektor native, serta impor dan ekspor cadangan JSON bervalidasi Zod.",
    highlights: [
      "Audit ATS 10 Kriteria",
      "Cetak PDF A4 Vektor",
      "Undo/Redo & Design-to-Code",
    ],
    image: "/images/projects/karsa-cv.png",
    imageAlt:
      "Pratinjau antarmuka studio penyusun CV ramah ATS KarsaCV menampilkan panel editor terstruktur di kiri, pratinjau kertas A4 langsung di kanan, dan skor ATS 100/100",
    liveUrl: "https://karsa-cv.vercel.app",
    repoUrl: "https://github.com/ajun-dev/karsa-cv",
    extraLinks: [
      {
        label: "Prototype Figma",
        url: "https://www.figma.com/proto/SN5lwJ02pe8vrtQNv0pETo/KarsaCV-Web-ATS-Studio?node-id=4-2&starting-point-node-id=4-2&scaling=scale-down-width&content-scaling=fixed",
        kind: "figma",
      },
      {
        label: "File Figma",
        url: "https://www.figma.com/design/SN5lwJ02pe8vrtQNv0pETo/KarsaCV-Web-ATS-Studio?node-id=1-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "huni-nusa",
    title: "HuniNusa",
    techLabel: "React 19 · TypeScript · Recharts · Zod · Figma",
    year: "2026",
    summary:
      "Aplikasi web eksplorasi 12 hunian arsitektur Indonesia hasil Design-to-Code dari sistem desain Figma 1440×900 (72 Variables). Dilengkapi filter tersinkron ke URL, matriks perbandingan hingga 3 properti side-by-side, kalkulator KPR Fixed + Floating dengan rasio DSR, grafik pokok vs bunga Recharts, jadwal amortisasi tahunan, serta ekspor CSV aman OWASP.",
    highlights: [
      "Bandingkan 3 Properti",
      "KPR Fixed + Floating",
      "Recharts & Design-to-Code",
    ],
    image: "/images/projects/huni-nusa.png",
    imageAlt:
      "Pratinjau antarmuka web eksplorasi hunian arsitektur dan simulasi KPR HuniNusa menampilkan katalog properti, ilustrasi fasad vektor, dan compare tray",
    liveUrl: "https://huni-nusa.vercel.app",
    repoUrl: "https://github.com/ajun-dev/huni-nusa",
    extraLinks: [
      {
        label: "Prototype Figma",
        url: "https://www.figma.com/proto/JrsghIXI48LI3G4W5t9bCN/HuniNusa-Web-Property-KPR?node-id=3-8&starting-point-node-id=3-8&scaling=scale-down-width&content-scaling=fixed",
        kind: "figma",
      },
      {
        label: "File Figma",
        url: "https://www.figma.com/design/JrsghIXI48LI3G4W5t9bCN/HuniNusa-Web-Property-KPR?node-id=1-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "lintas-web",
    title: "Lintas Web",
    techLabel: "React 19 · TypeScript · SVG Map · Zod · Figma",
    year: "2026",
    summary:
      "Aplikasi web perencana rute kereta kota Indonesia (MRT, KRL, LRT, Whoosh) hasil Design-to-Code dari sistem desain Figma 1440×900 (81 Variables). Dilengkapi peta jaringan SVG interaktif 19 stasiun, algoritma Dijkstra untuk perbandingan rute Tercepat vs Termurah yang sinkron ke URL, diagram kepadatan 6 gerbong, serta E-Pass QR vektor lokal.",
    highlights: [
      "Peta SVG & Dijkstra",
      "6-Car Occupancy",
      "Vector QR & Design-to-Code",
    ],
    image: "/images/projects/lintas-web.png",
    imageAlt:
      "Pratinjau antarmuka web perencana rute kereta kota Lintas Web menampilkan sidebar perencana rute dan peta skematik SVG interaktif 19 stasiun",
    liveUrl: "https://lintas-web.vercel.app",
    repoUrl: "https://github.com/ajun-dev/lintas-web",
    extraLinks: [
      {
        label: "Prototype Figma",
        url: "https://www.figma.com/proto/nM7kjR37n9RhfKussAxTkc/Lintas-Web-Desktop-Transit?node-id=3-7&starting-point-node-id=3-7&scaling=scale-down-width&content-scaling=fixed",
        kind: "figma",
      },
      {
        label: "File Figma",
        url: "https://www.figma.com/design/nM7kjR37n9RhfKussAxTkc/Lintas-Web-Desktop-Transit?node-id=1-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "alur-kerja",
    title: "AlurKerja",
    techLabel: "React 19 · TypeScript · @dnd-kit · Zod",
    year: "2026",
    summary:
      "Papan Kanban 4 kolom untuk manajemen sprint tim dengan drag-and-drop yang bisa dipakai lewat mouse maupun keyboard (WCAG 2.2 AA). Sudah ada batas WIP, Undo/Redo hingga 30 langkah, Command Palette (Ctrl+K), filter lewat URL, serta impor dan ekspor data JSON atau CSV.",
    highlights: [
      "DnD Mouse & Keyboard",
      "Undo/Redo & Ctrl+K",
      "Ekspor CSV & JSON",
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
      "Galeri interaktif berisi 6 motif arsitektur dan kain tradisional Nusantara yang digambar langsung lewat HTML5 Canvas 60 FPS. Pengunjung bisa melihat catatan tiap motif, mengecek kontras warna WCAG 2.2 secara langsung, menyimpan koleksi favorit, sampai ekspor wallpaper PNG 1920×1080 dan token warna JSON.",
    highlights: [
      "HTML5 Canvas 60 FPS",
      "Cek Kontras WCAG 2.2",
      "Ekspor PNG 1920×1080",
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
      "Dashboard pencatat keuangan pribadi multi-mata uang yang mengambil data kurs langsung dari ECB. Menampilkan perhitungan rasio tabungan, grafik arus kas 6 bulan dengan Recharts, serta fitur impor dan ekspor transaksi ke CSV atau JSON.",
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
      "Web pemesanan kedai kopi spesialti Indonesia dengan pilihan racikan minuman (suhu, jenis susu, tingkat gula), keranjang belanja, dan struk ambil di tempat. Dilengkapi juga kalkulator rasio seduh manual pour-over.",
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
      "Web layanan laundry dengan kalkulator biaya kiloan (kelipatan 0,5 kg) dan satuan, jadwal antar-jemput plus nota digital, pelacak status cucian 5 tahap, serta panduan simbol perawatan kain ISO 3758.",
    highlights: [
      "Validasi Zod & OpenAPI",
      "Pelacak 5 Tahap",
      "Panduan Simbol Kain",
    ],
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
      "Atlas interaktif untuk anak usia 6 sampai 10 tahun lengkap dengan filter benua, kuis bendera dan ibu kota, serta paspor penjelajah untuk mengumpulkan stiker. Dibuat ramah layar sentuh dan tetap bisa dibuka saat offline.",
    highlights: ["Kuis Interaktif", "Paspor & Stiker", "Bisa Dipakai Offline"],
    image: "/images/projects/jelajah-dunia.png",
    imageAlt:
      "Pratinjau tampilan website atlas interaktif, kuis bendera & ibu kota, serta paspor penjelajah anak JelajahDunia",
    liveUrl: "https://jelajah-dunia.vercel.app",
    repoUrl: "https://github.com/ajun-dev/jelajah-dunia",
  },
];
