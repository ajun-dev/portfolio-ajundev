import type { FrontendProject } from "@/types/portfolio";

/**
 * Curated Frontend Development projects ordered by architecture complexity,
 * Design-to-Code craft, production engineering quality, and industry relevance.
 */
export const FRONTEND_PROJECTS: readonly FrontendProject[] = [
  {
    id: "laju-data",
    title: "LajuData",
    techLabel: "React 19 · TypeScript · TanStack Virtual · Zod",
    year: "2026",
    summary: {
      id: "Aplikasi tabel data operasional dan pengiriman B2B yang bisa memuat 10.000 baris data tetap mulus pakai virtualisasi (~22 elemen DOM aktif, filter dan sortir di bawah 10 ms). Dilengkapi multi-sort (Shift+Klik), filter yang tersimpan di URL, aksi massal dengan Undo, panel detail bervalidasi Zod, monitor performa, serta ekspor CSV.",
      en: "High-density B2B logistics and operations data grid rendering 10,000 rows smoothly via virtualization (~22 active DOM nodes, sub-10 ms filtering and sorting). Features Shift+Click multi-sort, URL-synced filters, bulk actions with Undo, Zod-validated detail drawer, live telemetry, and safe CSV export.",
    },
    highlights: {
      id: [
        "10.000 Baris Virtualized",
        "Multi-Sort & Filter URL",
        "Bulk Undo & Monitor Performa",
      ],
      en: [
        "10,000 Virtualized Rows",
        "Multi-Sort & URL Filters",
        "Bulk Undo & Telemetry",
      ],
    },
    image: "/images/projects/laju-data.png",
    imageAlt: {
      id: "Pratinjau konsol data operasional enterprise 10.000 baris ter-virtualisasi LajuData dengan KPI dinamis, filter faset, dan telemetri performa",
      en: "Preview of LajuData 10,000-row virtualized operations console with dynamic KPIs, faceted filters, and performance telemetry",
    },
    liveUrl: "https://laju-data.vercel.app",
    repoUrl: "https://github.com/ajun-dev/laju-data",
  },
  {
    id: "karsa-cv",
    title: "KarsaCV",
    techLabel: "React 19 · TypeScript · CSS Print A4 · Zod · Figma",
    year: "2026",
    summary: {
      id: "Studio penyusun CV ramah ATS bergaya split-pane hasil Design-to-Code dari sistem desain Figma 1440×900 (62 Variables). Dilengkapi 3 template tipografi A4 satu kolom yang sinkron ke URL, analisis kesiapan ATS deterministik 10 kriteria dengan tombol fokus langsung ke editor, Undo/Redo 25 langkah, cetak PDF A4 vektor native, serta impor dan ekspor cadangan JSON bervalidasi Zod.",
      en: "Real-time split-pane ATS resume studio built Design-to-Code from a 1440×900 Figma design system (62 Variables). Includes 3 URL-synced single-column A4 templates, a deterministic 10-rule ATS readiness analyzer with direct section jump, 25-step Undo/Redo, native vector A4 PDF print output, and Zod-validated JSON backup import/export.",
    },
    highlights: {
      id: [
        "Audit ATS 10 Kriteria",
        "Cetak PDF A4 Vektor",
        "Undo/Redo & Design-to-Code",
      ],
      en: [
        "10-Rule ATS Audit",
        "Vector A4 PDF Print",
        "Undo/Redo & Design-to-Code",
      ],
    },
    image: "/images/projects/karsa-cv.png",
    imageAlt: {
      id: "Pratinjau antarmuka studio penyusun CV ramah ATS KarsaCV menampilkan panel editor terstruktur di kiri, pratinjau kertas A4 langsung di kanan, dan skor ATS 100/100",
      en: "Preview of KarsaCV ATS resume studio showing the structured editor sidebar on the left, live A4 sheet preview on the right, and a 100/100 ATS score badge",
    },
    liveUrl: "https://karsa-cv.vercel.app",
    repoUrl: "https://github.com/ajun-dev/karsa-cv",
    extraLinks: [
      {
        label: {
          id: "Prototype Figma",
          en: "Figma Prototype",
        },
        url: "https://www.figma.com/proto/SN5lwJ02pe8vrtQNv0pETo/KarsaCV-Web-ATS-Studio?node-id=4-2&starting-point-node-id=4-2&scaling=scale-down-width&content-scaling=fixed",
        kind: "figma",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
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
    summary: {
      id: "Aplikasi web eksplorasi 12 hunian arsitektur Indonesia hasil Design-to-Code dari sistem desain Figma 1440×900 (72 Variables). Dilengkapi filter tersinkron ke URL, matriks perbandingan hingga 3 properti side-by-side, kalkulator KPR Fixed + Floating dengan rasio DSR, grafik pokok vs bunga Recharts, jadwal amortisasi tahunan, serta ekspor CSV aman OWASP.",
      en: "Architectural home explorer featuring 12 Indonesian properties built Design-to-Code from a 1440×900 Figma system (72 Variables). Includes URL-synced filters, a 3-property side-by-side comparison matrix, a Fixed + Floating mortgage simulator with DSR indicator, Recharts principal-vs-interest breakdown, annual amortization table, and OWASP-safe CSV export.",
    },
    highlights: {
      id: [
        "Bandingkan 3 Properti",
        "KPR Fixed + Floating",
        "Recharts & Design-to-Code",
      ],
      en: [
        "3-Home Comparison",
        "Fixed + Floating Mortgage",
        "Recharts & Design-to-Code",
      ],
    },
    image: "/images/projects/huni-nusa.png",
    imageAlt: {
      id: "Pratinjau antarmuka web eksplorasi hunian arsitektur dan simulasi KPR HuniNusa menampilkan katalog properti, ilustrasi fasad vektor, dan compare tray",
      en: "Preview of HuniNusa architectural property explorer and mortgage calculator displaying vector home elevations and the compare tray",
    },
    liveUrl: "https://huni-nusa.vercel.app",
    repoUrl: "https://github.com/ajun-dev/huni-nusa",
    extraLinks: [
      {
        label: {
          id: "Prototype Figma",
          en: "Figma Prototype",
        },
        url: "https://www.figma.com/proto/JrsghIXI48LI3G4W5t9bCN/HuniNusa-Web-Property-KPR?node-id=3-8&starting-point-node-id=3-8&scaling=scale-down-width&content-scaling=fixed",
        kind: "figma",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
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
    summary: {
      id: "Aplikasi web perencana rute kereta kota Indonesia (MRT, KRL, LRT, Whoosh) hasil Design-to-Code dari sistem desain Figma 1440×900 (81 Variables). Dilengkapi peta jaringan SVG interaktif 19 stasiun, algoritma Dijkstra untuk perbandingan rute Tercepat vs Termurah yang sinkron ke URL, diagram kepadatan 6 gerbong, serta E-Pass QR vektor lokal.",
      en: "Indonesian urban rail trip planner (MRT, KRL, LRT, Whoosh) built Design-to-Code from a 1440×900 Figma system (81 Variables). Features an interactive 19-station Swiss schematic SVG map, a deterministic Dijkstra fastest-vs-cheapest solver synced to the URL, a 6-car occupancy diagram, and local vector QR tap-in passes.",
    },
    highlights: {
      id: [
        "Peta SVG & Dijkstra",
        "6-Car Occupancy",
        "Vector QR & Design-to-Code",
      ],
      en: [
        "SVG Map & Dijkstra",
        "6-Car Occupancy",
        "Vector QR & Design-to-Code",
      ],
    },
    image: "/images/projects/lintas-web.png",
    imageAlt: {
      id: "Pratinjau antarmuka web perencana rute kereta kota Lintas Web menampilkan sidebar perencana rute dan peta skematik SVG interaktif 19 stasiun",
      en: "Preview of Lintas Web urban rail planner displaying the route planner sidebar alongside an interactive 19-station schematic SVG network map",
    },
    liveUrl: "https://lintas-web.vercel.app",
    repoUrl: "https://github.com/ajun-dev/lintas-web",
    extraLinks: [
      {
        label: {
          id: "Prototype Figma",
          en: "Figma Prototype",
        },
        url: "https://www.figma.com/proto/nM7kjR37n9RhfKussAxTkc/Lintas-Web-Desktop-Transit?node-id=3-7&starting-point-node-id=3-7&scaling=scale-down-width&content-scaling=fixed",
        kind: "figma",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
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
    summary: {
      id: "Papan Kanban 4 kolom untuk manajemen sprint tim dengan drag-and-drop yang bisa dipakai lewat mouse maupun keyboard (WCAG 2.2 AA). Sudah ada batas WIP, Undo/Redo hingga 30 langkah, Command Palette (Ctrl+K), filter lewat URL, serta impor dan ekspor data JSON atau CSV.",
      en: "Four-column sprint Kanban workspace supporting mouse and full keyboard drag-and-drop (WCAG 2.2 AA). Includes WIP limits, 30-step Undo/Redo history, a Ctrl+K Command Palette, URL-synced filters, and JSON or CSV import/export.",
    },
    highlights: {
      id: ["DnD Mouse & Keyboard", "Undo/Redo & Ctrl+K", "Ekspor CSV & JSON"],
      en: ["Mouse & Keyboard DnD", "Undo/Redo & Ctrl+K", "CSV & JSON Export"],
    },
    image: "/images/projects/alur-kerja.png",
    imageAlt: {
      id: "Pratinjau ruang kerja papan Kanban dan manajemen sprint B2B SaaS AlurKerja dengan 4 kolom, progres story point, dan batas WIP",
      en: "Preview of AlurKerja B2B sprint Kanban board with 4 columns, story point progress, and WIP limit indicators",
    },
    liveUrl: "https://alur-kerja.vercel.app",
    repoUrl: "https://github.com/ajun-dev/alur-kerja",
  },
  {
    id: "nusa-loka",
    title: "NusaLoka",
    techLabel: "React 19 · TypeScript · HTML5 Canvas · Zod",
    year: "2026",
    summary: {
      id: "Galeri interaktif berisi 6 motif arsitektur dan kain tradisional Nusantara yang digambar langsung lewat HTML5 Canvas 60 FPS. Pengunjung bisa melihat catatan tiap motif, mengecek kontras warna WCAG 2.2 secara langsung, menyimpan koleksi favorit, sampai ekspor wallpaper PNG 1920×1080 dan token warna JSON.",
      en: "Interactive gallery of 6 Indonesian heritage architectural and textile motifs rendered live on 60 FPS HTML5 Canvas. Visitors can inspect curatorial notes, run live WCAG 2.2 pigment contrast checks, save favorites, and export 1920×1080 PNG wallpapers or JSON color tokens.",
    },
    highlights: {
      id: [
        "HTML5 Canvas 60 FPS",
        "Cek Kontras WCAG 2.2",
        "Ekspor PNG 1920×1080",
      ],
      en: [
        "60 FPS HTML5 Canvas",
        "WCAG 2.2 Contrast Check",
        "1920×1080 PNG Export",
      ],
    },
    image: "/images/projects/nusa-loka.png",
    imageAlt: {
      id: "Pratinjau pameran digital interaktif dan atelier motif Nusantara NusaLoka menampilkan karya prosedural Parang Rusak Barong, anotasi kuratorial, dan audit kontras pigmen WCAG 2.2",
      en: "Preview of NusaLoka interactive heritage motif exhibition featuring procedural Parang Rusak Barong artwork, curatorial notes, and WCAG 2.2 contrast audit",
    },
    liveUrl: "https://nusa-loka-rho.vercel.app",
    repoUrl: "https://github.com/ajun-dev/nusa-loka",
  },
  {
    id: "clearledger",
    title: "ClearLedger",
    techLabel: "React · TypeScript · Recharts · Zod",
    year: "2026",
    summary: {
      id: "Dashboard pencatat keuangan pribadi multi-mata uang yang mengambil data kurs langsung dari ECB. Menampilkan perhitungan rasio tabungan, grafik arus kas 6 bulan dengan Recharts, serta fitur impor dan ekspor transaksi ke CSV atau JSON.",
      en: "Multi-currency personal finance dashboard powered by live ECB exchange rates. Tracks savings ratios, renders 6-month Recharts cashflow analytics, and supports CSV and JSON transaction import/export.",
    },
    highlights: {
      id: ["Kurs ECB Live", "Analitik Recharts", "Multi-Mata Uang"],
      en: ["Live ECB Rates", "Recharts Analytics", "Multi-Currency"],
    },
    image: "/images/projects/clearledger.png",
    imageAlt: {
      id: "Pratinjau tampilan aplikasi manajemen keuangan pribadi dan analitik arus kas multi-mata uang ClearLedger",
      en: "Preview of ClearLedger multi-currency personal finance and cashflow analytics application",
    },
    liveUrl: "https://clearledger-omega-five.vercel.app",
    repoUrl: "https://github.com/ajun-dev/clearledger",
  },
  {
    id: "ruangseduh",
    title: "RuangSeduh",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary: {
      id: "Web pemesanan kedai kopi spesialti Indonesia dengan pilihan racikan minuman (suhu, jenis susu, tingkat gula), keranjang belanja, dan struk ambil di tempat. Dilengkapi juga kalkulator rasio seduh manual pour-over.",
      en: "Indonesian specialty coffee ordering web app with drink customization (temperature, milk, sweetness), cart management, pickup receipts, and a manual pour-over brew ratio calculator.",
    },
    highlights: {
      id: ["Kustomisasi Menu", "Kalkulator Rasio Seduh", "Struk Digital"],
      en: ["Drink Customizer", "Brew Ratio Calculator", "Digital Receipt"],
    },
    image: "/images/projects/ruangseduh.png",
    imageAlt: {
      id: "Pratinjau tampilan website pemesanan kedai kopi spesialti Indonesia dan kalkulator rasio seduh manual RuangSeduh",
      en: "Preview of RuangSeduh Indonesian specialty coffee ordering app and manual pour-over calculator",
    },
    liveUrl: "https://ruangseduh-three.vercel.app",
    repoUrl: "https://github.com/ajun-dev/ruangseduh",
  },
  {
    id: "bilasrapi",
    title: "BilasRapi",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary: {
      id: "Web layanan laundry dengan kalkulator biaya kiloan (kelipatan 0,5 kg) dan satuan, jadwal antar-jemput plus nota digital, pelacak status cucian 5 tahap, serta panduan simbol perawatan kain ISO 3758.",
      en: "Modern laundry service web app featuring a weight-based (0.5 kg steps) and per-item pricing calculator, pickup scheduling with digital receipts, a 5-stage order tracker, and an ISO 3758 fabric care guide.",
    },
    highlights: {
      id: [
        "Validasi Zod & OpenAPI",
        "Pelacak 5 Tahap",
        "Panduan Simbol Kain",
      ],
      en: ["Zod & OpenAPI", "5-Stage Tracker", "ISO 3758 Care Guide"],
    },
    image: "/images/projects/bilasrapi.png",
    imageAlt: {
      id: "Pratinjau tampilan website layanan laundry modern BilasRapi dengan kalkulator kiloan & satuan, pelacak cucian, dan panduan ISO 3758",
      en: "Preview of BilasRapi modern laundry web app with weight calculator, 5-stage tracker, and ISO 3758 care symbol guide",
    },
    liveUrl: "https://bilasrapi-taupe.vercel.app",
    repoUrl: "https://github.com/ajun-dev/bilasrapi",
  },
  {
    id: "jelajah-dunia",
    title: "JelajahDunia",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    summary: {
      id: "Atlas interaktif untuk anak usia 6 sampai 10 tahun lengkap dengan filter benua, kuis bendera dan ibu kota, serta paspor penjelajah untuk mengumpulkan stiker. Dibuat ramah layar sentuh dan tetap bisa dibuka saat offline.",
      en: "Interactive world atlas designed for kids aged 6 to 10, featuring continent filters, flag and capital quizzes, and a collectible explorer passport. Touch-friendly and resilient offline.",
    },
    highlights: {
      id: ["Kuis Interaktif", "Paspor & Stiker", "Bisa Dipakai Offline"],
      en: ["Interactive Quizzes", "Explorer Passport", "Offline Resilient"],
    },
    image: "/images/projects/jelajah-dunia.png",
    imageAlt: {
      id: "Pratinjau tampilan website atlas interaktif, kuis bendera & ibu kota, serta paspor penjelajah anak JelajahDunia",
      en: "Preview of JelajahDunia kids interactive atlas, flag and capital quiz, and explorer sticker passport",
    },
    liveUrl: "https://jelajah-dunia.vercel.app",
    repoUrl: "https://github.com/ajun-dev/jelajah-dunia",
  },
];
