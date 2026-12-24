import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by craft,
 * product depth, prototype fidelity, and human-centered rigor.
 */
export const PROJECTS: readonly UiUxProject[] = [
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
      id: "Pratinjau studi kasus UI/UX Nota untuk Web dan iOS dengan rincian invoice dan pajak Indonesia",
      en: "Preview of Nota UI/UX case study for Web and iOS featuring Indonesian invoice and tax breakdown",
    },
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/v44EQAHMntPe5BoNI0DX2M/Nota-%E2%80%94-UI-UX-Case-Study-(Web-%26-iOS)?page-id=1%3A4&node-id=3-2&starting-point-node-id=3%3A2&scaling=scale-down-width&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/v44EQAHMntPe5BoNI0DX2M/Nota-%E2%80%94-UI-UX-Case-Study-(Web-%26-iOS)?page-id=1%3A4&node-id=3-373&starting-point-node-id=3%3A373&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Wireframe",
          en: "Wireframe",
        },
        url: "https://www.figma.com/proto/v44EQAHMntPe5BoNI0DX2M/Nota-%E2%80%94-UI-UX-Case-Study-(Web-%26-iOS)?page-id=1%3A2&node-id=2-264&starting-point-node-id=2%3A264&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/v44EQAHMntPe5BoNI0DX2M/Nota-%E2%80%94-UI-UX-Case-Study-(Web-%26-iOS)?node-id=0-1",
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
