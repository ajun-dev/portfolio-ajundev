import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by craft,
 * product depth, prototype fidelity, and human-centered rigor.
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "toko-anjani",
    title: "Toko Anjani",
    categoryLabel: {
      id: "Mobile Store & Admin Web",
      en: "Mobile Store & Admin Web",
    },
    year: "2025",
    filterCategories: ["mobile", "web"],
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
