import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by craft,
 * product depth, prototype fidelity, and human-centered rigor.
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "sini",
    title: "Sini",
    categoryLabel: {
      id: "Web & iOS App · Studio & Ruang Kreatif",
      en: "Web & iOS App · Creative Spaces",
    },
    year: "2026",
    filterCategory: "web-platform",
    summary: {
      id: "Studi kasus UI/UX platform pemesanan studio foto, bilik podcast, ruang kerja, dan ruang rapat per jam di Indonesia. Mencakup pencarian slot jam real-time, add-on peralatan studio, serta akses pintu Smart-Lock PIN.",
      en: "End-to-end UI/UX case study for hourly booking of photo studios, podcast booths, coworking lofts, and meeting rooms in Indonesia. Covers real-time hourly slot selection, studio gear add-ons, and Smart-Lock PIN access.",
    },
    highlights: {
      id: ["Web + iOS HIG", "36+ SVG Icons", "Smart-Lock PIN"],
      en: ["Web + iOS HIG", "36+ SVG Icons", "Smart-Lock PIN"],
    },
    image: "/sini.png",
    imageAlt: {
      id: "Pratinjau antarmuka UI/UX Sini versi iOS Detail Ruang dan Desktop Web Beranda",
      en: "Preview of Sini iOS Room Detail and Desktop Web Home UI/UX",
    },
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/woAqhkYEFc9RphK8QBOrrS/Sini-%E2%80%94-Creative-Space-%26-Studio-Booking-UX-(Web-%26-iOS)?page-id=1%3A5&node-id=2-592&starting-point-node-id=2%3A592&scaling=scale-down-width&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/woAqhkYEFc9RphK8QBOrrS/Sini-%E2%80%94-Creative-Space-%26-Studio-Booking-UX-(Web-%26-iOS)?page-id=1%3A4&node-id=2-2&starting-point-node-id=2%3A2&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/woAqhkYEFc9RphK8QBOrrS/Sini-%E2%80%94-Creative-Space-%26-Studio-Booking-UX-(Web-%26-iOS)?node-id=0-1",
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
