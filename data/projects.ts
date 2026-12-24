import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by design system depth,
 * visual craft, prototype fidelity, and product relevance.
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "pawon",
    title: "Pawon",
    categoryLabel: {
      id: "UX Case Study · Web & iOS App",
      en: "UX Case Study · Web & iOS App",
    },
    year: "2026",
    filterCategory: "mobile-web",
    summary: {
      id: "Studi kasus UX end-to-end (ISO 9241-210) untuk aplikasi penemuan resep Nusantara, rencana menu mingguan, dan daftar belanja otomatis dengan estimasi anggaran IDR. Mencakup riset pengguna (2 persona, journey map, user flow, IA), 19 wireframe low-fidelity beranotasi, design system (Primitives, Semantic, Mode Light/Dark, 10 Component Sets), 7 halaman Desktop Web (1440×900) + Modal, serta 12 layar iPhone (Apple HIG 393×852) + Bottom Sheet dengan prototipe interaktif.",
      en: "End-to-end UX case study (ISO 9241-210) for an Indonesian recipe discovery, weekly meal planner, and auto-generated grocery list app with IDR budget estimates. Covers user research (2 personas, journey map, user flow, IA), 19 annotated low-fidelity wireframes, a W3C token design system (Primitives, Semantic, Light/Dark modes, 10 Component Sets), 7 Desktop Web pages (1440×900) + Modal, and 12 iPhone screens (Apple HIG 393×852) + Bottom Sheet with interactive prototypes.",
    },
    highlights: {
      id: [
        "Riset UX & 19 Wireframe",
        "Web 1440px & iOS 393pt",
        "Light/Dark Tokens & 10 Sets",
        "QA Sign-Off 0 Defects",
      ],
      en: [
        "UX Research & 19 Wireframes",
        "Web 1440px & iOS 393pt",
        "Light/Dark Tokens & 10 Sets",
        "0-Defect QA Sign-Off",
      ],
    },
    image: "/images/projects/pawon.png",
    imageAlt: {
      id: "Sampul studi kasus UX Pawon menampilkan judul, ringkasan desain, dan ilustrasi hidangan Nusantara Sayur Asem Betawi",
      en: "Pawon UX case study cover featuring title, design summary, and a custom flat vector illustration of Indonesian Sayur Asem Betawi",
    },
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/REZHTFJJTAbBMQCvFVLAHm/Pawon?node-id=6-2&starting-point-node-id=6-2&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/REZHTFJJTAbBMQCvFVLAHm/Pawon?node-id=8-60&starting-point-node-id=8-60&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Wireframe",
          en: "Wireframe",
        },
        url: "https://www.figma.com/proto/REZHTFJJTAbBMQCvFVLAHm/Pawon?node-id=2-412&starting-point-node-id=2-412&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/REZHTFJJTAbBMQCvFVLAHm/Pawon?node-id=0-1",
        kind: "figma",
      },
    ],
  },
  {
    id: "lintas",
    title: "Lintas",
    categoryLabel: {
      id: "iOS HIG Transit App",
      en: "iOS HIG Transit App",
    },
    year: "2026",
    filterCategory: "mobile-web",
    summary: {
      id: "Desain aplikasi iPhone (Apple HIG 393×852) untuk perjalanan kereta urban MRT, KRL, LRT, dan Whoosh dengan Swiss Transit wayfinding, diagram kepadatan 6 gerbong, peta jalur skematik, dan Apple Wallet NFC/QR Tap-In Pass. Mencakup 14 layar interaktif + iOS Modal Sheet, 81 Figma Variables, 9 Component Sets, animasi Smart Animate, kontras WCAG 2.2 AA, dan lulus audit Principal QA dengan 0 defects.",
      en: "iPhone transit app design (Apple HIG 393×852) covering MRT, KRL, LRT, and Whoosh rail lines with Swiss Transit wayfinding, a 6-car occupancy diagram, schematic network map, and an Apple Wallet-style NFC/QR Tap-In Pass. Includes 14 interactive screens + iOS Modal Sheet, 81 Figma Variables, 9 Component Sets, Smart Animate motion, WCAG 2.2 AA contrast, and 0 QA defects.",
    },
    highlights: {
      id: [
        "iOS HIG 393×852",
        "14 Layar & 6-Car Crowd",
        "81 Figma Variables",
        "QA Sign-Off 0 Defects",
      ],
      en: [
        "iOS HIG 393×852",
        "14 Screens & 6-Car Crowd",
        "81 Figma Variables",
        "0-Defect QA Sign-Off",
      ],
    },
    image: "/images/projects/lintas.png",
    imageAlt: {
      id: "Pratinjau antarmuka aplikasi iOS transportasi kereta urban Lintas menampilkan beranda commuter, diagram kepadatan 6 gerbong, dan kartu pass tap-in",
      en: "Preview of Lintas iOS urban rail commuter app featuring the home screen, 6-car occupancy diagram, and tap-in transit pass",
    },
    links: [
      {
        label: {
          id: "Prototype Interaktif",
          en: "Interactive Prototype",
        },
        url: "https://www.figma.com/proto/avT0ZsedMDefMkVGrAluoi/Lintas-iOS-HIG?node-id=3-5&starting-point-node-id=3-5&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/avT0ZsedMDefMkVGrAluoi/Lintas-iOS-HIG?node-id=1-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "teduh",
    title: "Teduh",
    categoryLabel: {
      id: "iOS HIG Smart Home App",
      en: "iOS HIG Smart Home App",
    },
    year: "2026",
    filterCategory: "mobile-web",
    summary: {
      id: "Desain aplikasi iPhone (Apple HIG 393×852) untuk kendali rumah pintar, termostat AC presisi, dimmer lampu hangat, keamanan pintu, otomasi jadwal, dan pantauan konsumsi listrik PLN (kWh). Terdiri dari 14 layar interaktif + iOS Modal Sheet, 67 Figma Variables, 9 Component Sets, animasi Smart Animate, dan kontras warna WCAG 2.2 AA.",
      en: "iPhone smart home and energy app (Apple HIG 393×852) featuring a tactile AC thermostat dial, warm lighting dimmer, smart door security, scheduled routines, and PLN electricity (kWh) cost tracking. Built with 14 interactive screens + iOS Modal Sheet, 67 Figma Variables, 9 Component Sets, Smart Animate transitions, and WCAG 2.2 AA contrast.",
    },
    highlights: {
      id: [
        "iOS HIG 393×852",
        "14 Layar Interaktif",
        "67 Figma Variables",
        "Smart Animate & WCAG 2.2 AA",
      ],
      en: [
        "iOS HIG 393×852",
        "14 Interactive Screens",
        "67 Figma Variables",
        "Smart Animate & WCAG 2.2 AA",
      ],
    },
    image: "/images/projects/teduh.png",
    imageAlt: {
      id: "Pratinjau antarmuka aplikasi iOS rumah pintar dan pemantau energi listrik PLN Teduh menampilkan beranda, kontrol termostat AC, dan halaman energi",
      en: "Preview of Teduh iOS smart home and electricity monitor app displaying the home dashboard, AC thermostat dial, and energy overview",
    },
    links: [
      {
        label: {
          id: "Prototype Interaktif",
          en: "Interactive Prototype",
        },
        url: "https://www.figma.com/proto/rfY6ChIn5evcPP6nsslFaL/Teduh-iOS-HIG?node-id=3-5&starting-point-node-id=3-5&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/rfY6ChIn5evcPP6nsslFaL/Teduh-iOS-HIG?node-id=1-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "medikaloka",
    title: "MedikaLoka",
    categoryLabel: {
      id: "Android M3 Telemedicine App",
      en: "Android M3 Telemedicine App",
    },
    year: "2026",
    filterCategory: "mobile-web",
    summary: {
      id: "Desain aplikasi Android Material Design 3 untuk telemedisin, janji dokter, konsultasi chat, resep digital, rekam medis, dan pengingat obat. Mencakup 13 layar interaktif + Filter Bottom Sheet, 65 Figma Variables, 8 Component Sets, animasi Smart Animate, dan kontras warna WCAG 2.2 AA.",
      en: "Android Material Design 3 telemedicine app covering doctor discovery, appointment booking, consultation chat, digital prescriptions, medical records, and medication reminders. Built with 13 interactive screens + Filter Bottom Sheet, 65 Figma Variables, 8 Component Sets, Smart Animate flows, and WCAG 2.2 AA contrast.",
    },
    highlights: {
      id: [
        "Android Material 3",
        "13 Layar Interaktif",
        "Figma Variables & Smart Animate",
        "WCAG 2.2 AA",
      ],
      en: [
        "Android Material 3",
        "13 Interactive Screens",
        "Figma Variables & Smart Animate",
        "WCAG 2.2 AA",
      ],
    },
    image: "/images/projects/medikaloka.png",
    imageAlt: {
      id: "Pratinjau antarmuka aplikasi Android Material Design 3 telemedisin, profil dokter, dan ruang konsultasi MedikaLoka",
      en: "Preview of MedikaLoka Android Material Design 3 telemedicine app showing doctor discovery, doctor profile, and consultation chat",
    },
    links: [
      {
        label: {
          id: "Prototype Interaktif",
          en: "Interactive Prototype",
        },
        url: "https://www.figma.com/proto/WOZ4EqNkghywenzv1PkvFg/MedikaLoka?node-id=8-5&starting-point-node-id=8-5&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/WOZ4EqNkghywenzv1PkvFg/MedikaLoka?node-id=4-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "sena",
    title: "Sena",
    categoryLabel: {
      id: "Workshop Web & Design System",
      en: "Workshop Web & Design System",
    },
    year: "2026",
    filterCategory: "web-platform",
    summary: {
      id: "Desain web manajemen bengkel dan booking servis motor yang terdiri dari 7 halaman utama, alur booking 3 langkah, pantauan sparepart, serta dashboard admin. Dibangun dengan Design System berisi 47 variable tokens dan prototipe Smart Animate.",
      en: "Motorcycle workshop management and service booking web platform spanning 7 core views, a 3-step booking flow, spare-parts inventory tracking, and an admin dashboard. Powered by a 47-token Figma Design System and Smart Animate prototypes.",
    },
    highlights: {
      id: ["47 Variable Tokens", "3-Step Booking Flow", "Smart Animate"],
      en: ["47 Variable Tokens", "3-Step Booking Flow", "Smart Animate"],
    },
    image: "/images/projects/sena.png",
    imageAlt: {
      id: "Pratinjau antarmuka UI/UX platform manajemen bengkel dan booking servis motor Sena",
      en: "Preview of Sena motorcycle workshop management and service booking UI/UX platform",
    },
    links: [
      {
        label: {
          id: "Prototype Pelanggan",
          en: "Customer Prototype",
        },
        url: "https://www.figma.com/proto/jyR4gBl33a7Ec4S9hB24s9/Sena-%E2%80%94-Platform-Bengkel---Booking-Servis-Motor?node-id=6-35&p=f&t=84MNWBUWfuvlokHp-1&scaling=min-zoom&content-scaling=fixed&page-id=2%3A2&starting-point-node-id=6%3A35&show-proto-sidebar=1",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Admin",
          en: "Admin Prototype",
        },
        url: "https://www.figma.com/proto/jyR4gBl33a7Ec4S9hB24s9/Sena-%E2%80%94-Platform-Bengkel---Booking-Servis-Motor?node-id=10-304&p=f&t=84MNWBUWfuvlokHp-1&scaling=min-zoom&content-scaling=fixed&page-id=2%3A2&starting-point-node-id=10%3A304&show-proto-sidebar=1",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/jyR4gBl33a7Ec4S9hB24s9/Sena-%E2%80%94-Platform-Bengkel---Booking-Servis-Motor?node-id=2-2&t=ZFyyRiKhKy9QjXtY-1",
        kind: "figma",
      },
    ],
  },
  {
    id: "toko-anjani",
    title: "Toko Anjani",
    categoryLabel: {
      id: "Mobile Store & Admin Web",
      en: "Mobile Store & Admin Web",
    },
    year: "2025",
    filterCategory: "mobile-web",
    summary: {
      id: "Desain aplikasi mobile e-commerce pelanggan sekaligus dashboard admin web untuk toko kelontong. Mencakup alur belanja dari pilih produk, checkout, pengiriman, hingga pilihan bayar COD, transfer bank, dan QRIS.",
      en: "End-to-end customer mobile e-commerce app and web admin dashboard for a neighborhood grocery store. Covers product browsing, checkout, delivery tracking, and COD, bank transfer, and QRIS payment flows.",
    },
    highlights: {
      id: ["Design Thinking", "Mobile + Admin Web", "Checkout & QRIS"],
      en: ["Design Thinking", "Mobile + Admin Web", "Checkout & QRIS"],
    },
    image: "/images/projects/toko-anjani.png",
    imageAlt: {
      id: "Pratinjau antarmuka UI/UX Mobile Store dan Admin Web Dashboard Toko Anjani",
      en: "Preview of Toko Anjani customer mobile store and web admin dashboard UI/UX",
    },
    links: [
      {
        label: {
          id: "Prototype",
          en: "Interactive Prototype",
        },
        url: "https://www.figma.com/proto/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=8-14&p=f&t=tDYbxWe0OeAPaAZP-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A3",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=0-1&t=ZFyyRiKhKy9QjXtY-1",
        kind: "figma",
      },
    ],
  },
];
