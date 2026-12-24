import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by craft,
 * product depth, prototype fidelity, and human-centered rigor.
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "langkah",
    title: "Langkah",
    categoryLabel: {
      id: "Web & iOS App · Lari & Komunitas",
      en: "Web & iOS App · Running & Clubs",
    },
    year: "2026",
    filterCategory: "web-platform",
    summary: {
      id: "Studi kasus UI/UX aplikasi pelacakan lari, penemuan rute lokal Indonesia (GBK, Suropati, Tahura Dago), HUD rekam lari kontras tinggi, pelacak keausan sepatu, dan komunitas klub lari untuk Web dan iOS.",
      en: "End-to-end UI/UX case study for an Indonesian running tracker, local route discovery (GBK, Suropati, Tahura Dago), high-contrast live run HUD, shoe mileage wear tracker, and running club companion across Web and iOS.",
    },
    highlights: {
      id: ["Web + iOS HIG", "36+ SVG Icons", "Smart Animate"],
      en: ["Web + iOS HIG", "36+ SVG Icons", "Smart Animate"],
    },
    image: "/langkah.png",
    imageAlt: {
      id: "Pratinjau antarmuka UI/UX Langkah versi Web Analitik dan iOS Live Run HUD",
      en: "Preview of Langkah Web Analytics and iOS Live Run HUD UI/UX",
    },
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/mPDyqSgKR6dIoO1t1Vh1Zp/Langkah-%E2%80%94-Running-%26-Fitness-UX-(Web-%26-iOS)?page-id=1%3A6&node-id=1-1141&starting-point-node-id=1%3A1141&scaling=scale-down-width&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/mPDyqSgKR6dIoO1t1Vh1Zp/Langkah-%E2%80%94-Running-%26-Fitness-UX-(Web-%26-iOS)?page-id=1%3A5&node-id=1-634&starting-point-node-id=1%3A634&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Wireframe",
          en: "Wireframe",
        },
        url: "https://www.figma.com/proto/mPDyqSgKR6dIoO1t1Vh1Zp/Langkah-%E2%80%94-Running-%26-Fitness-UX-(Web-%26-iOS)?page-id=1%3A3&node-id=1-45&starting-point-node-id=1%3A45&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/mPDyqSgKR6dIoO1t1Vh1Zp/Langkah-%E2%80%94-Running-%26-Fitness-UX-(Web-%26-iOS)?node-id=0-1",
        kind: "figma",
      },
    ],
  },
  {
    id: "nota",
    title: "Nota",
    categoryLabel: {
      id: "Web & iOS App · Invoicing & Pajak",
      en: "Web & iOS App · Invoicing & Tax",
    },
    year: "2026",
    filterCategory: "web-platform",
    summary: {
      id: "Studi kasus UI/UX aplikasi invoicing, kuitansi PDF, direktori klien, dan rincian pajak Indonesia (PPN 11% & PPh 23 2%) untuk desainer lepas dan studio kecil. Dirancang di Figma dengan sistem token Light/Dark dan prototipe Web + iOS HIG.",
      en: "UI/UX case study for invoicing, PDF receipts, client directory, and Indonesian tax breakdown (PPN 11% & PPh 23 2%) tailored for independent designers and small studios. Built in Figma with Light/Dark variable tokens and Web + iOS HIG prototypes.",
    },
    highlights: {
      id: ["Web + iOS HIG", "Figma Variables", "PPN 11% & PPh 23"],
      en: ["Web + iOS HIG", "Figma Variables", "PPN 11% & PPh 23"],
    },
    image: "/images/projects/nota.png",
    imageAlt: {
      id: "Pratinjau antarmuka UI/UX Nota versi Web dan iOS untuk invoicing dan pelacakan pajak Indonesia",
      en: "Preview of Nota Web and iOS UI/UX for Indonesian invoicing and tax tracking",
    },
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/Tlz9wDuhhphbizNHJQnn4B/Nota-%E2%80%94-Invoicing-%26-Tax-(Web-%26-iOS)?page-id=1%3A4&node-id=3-2&starting-point-node-id=3%3A2&scaling=scale-down-width&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/Tlz9wDuhhphbizNHJQnn4B/Nota-%E2%80%94-Invoicing-%26-Tax-(Web-%26-iOS)?page-id=1%3A4&node-id=3-492&starting-point-node-id=3%3A492&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/Tlz9wDuhhphbizNHJQnn4B/Nota-%E2%80%94-Invoicing-%26-Tax-(Web-%26-iOS)?node-id=0-1",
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
