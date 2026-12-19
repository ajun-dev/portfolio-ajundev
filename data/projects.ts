import type { UiUxProject } from "@/types/portfolio";

/**
 * Daftar proyek UI/UX Design (format visual + ringkasan studi kasus + tautan langsung,
 * diurutkan berdasarkan kedalaman sistem desain, kualitas visual, dan relevansi produk).
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "medikaloka",
    title: "MedikaLoka",
    categoryLabel: "Android M3 Telemedicine App",
    year: "2026",
    filterCategory: "mobile-web",
    summary:
      "Desain aplikasi Android Material Design 3 untuk layanan telemedisin, janji dokter spesialis, konsultasi chat, resep digital, rekam medis, dan pengingat obat. Terdiri dari 13 layar interaktif + Filter Bottom Sheet overlay, 65 Figma Variables (Primitives & Semantic Tokens), 8 Component Sets, animasi Smart Animate, serta kontras sesuai WCAG 2.2 AA.",
    highlights: [
      "Android Material 3",
      "13 Layar Interaktif",
      "Figma Variables & Smart Animate",
      "WCAG 2.2 AA",
    ],
    image: "/images/projects/medikaloka.png",
    imageAlt:
      "Pratinjau antarmuka aplikasi Android Material Design 3 telemedisin, profil dokter, dan ruang konsultasi MedikaLoka",
    links: [
      {
        label: "Prototype Interaktif",
        url: "https://www.figma.com/proto/WOZ4EqNkghywenzv1PkvFg/MedikaLoka?node-id=8-5&starting-point-node-id=8-5&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: "File Figma",
        url: "https://www.figma.com/design/WOZ4EqNkghywenzv1PkvFg/MedikaLoka?node-id=4-2",
        kind: "figma",
      },
    ],
  },
  {
    id: "sena",
    title: "Sena",
    categoryLabel: "Workshop Web & Design System",
    year: "2026",
    filterCategory: "web-platform",
    summary:
      "Desain web multi-halaman untuk platform manajemen bengkel & booking servis motor: 7 halaman utama, alur booking 3 langkah, live tracking sparepart, dashboard admin bengkel, dan Design System 47 variable tokens.",
    highlights: ["47 Variable Tokens", "3-Step Booking Flow", "Smart Animate"],
    image: "/images/projects/sena.png",
    imageAlt:
      "Pratinjau antarmuka UI/UX platform manajemen bengkel dan booking servis motor Sena",
    links: [
      {
        label: "Prototype Pelanggan",
        url: "https://www.figma.com/proto/jyR4gBl33a7Ec4S9hB24s9/Sena-%E2%80%94-Platform-Bengkel---Booking-Servis-Motor?node-id=6-35&p=f&t=84MNWBUWfuvlokHp-1&scaling=min-zoom&content-scaling=fixed&page-id=2%3A2&starting-point-node-id=6%3A35&show-proto-sidebar=1",
        kind: "prototype",
      },
      {
        label: "Prototype Admin",
        url: "https://www.figma.com/proto/jyR4gBl33a7Ec4S9hB24s9/Sena-%E2%80%94-Platform-Bengkel---Booking-Servis-Motor?node-id=10-304&p=f&t=84MNWBUWfuvlokHp-1&scaling=min-zoom&content-scaling=fixed&page-id=2%3A2&starting-point-node-id=10%3A304&show-proto-sidebar=1",
        kind: "prototype",
      },
      {
        label: "File Figma",
        url: "https://www.figma.com/design/jyR4gBl33a7Ec4S9hB24s9/Sena-%E2%80%94-Platform-Bengkel---Booking-Servis-Motor?node-id=2-2&t=ZFyyRiKhKy9QjXtY-1",
        kind: "figma",
      },
    ],
  },
  {
    id: "toko-anjani",
    title: "Toko Anjani",
    categoryLabel: "Mobile Store & Admin Web",
    year: "2025",
    filterCategory: "mobile-web",
    summary:
      "Perancangan UI/UX mobile e-commerce pelanggan dan dashboard admin web untuk toko kelontong dengan metode Design Thinking, mencakup alur checkout, pengiriman, serta pembayaran COD, transfer bank, dan QRIS.",
    highlights: ["Design Thinking", "Mobile + Admin Web", "Checkout & QRIS"],
    image: "/images/projects/toko-anjani.png",
    imageAlt:
      "Pratinjau antarmuka UI/UX Mobile Store dan Admin Web Dashboard Toko Anjani",
    links: [
      {
        label: "Prototype",
        url: "https://www.figma.com/proto/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=8-14&p=f&t=tDYbxWe0OeAPaAZP-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A3",
        kind: "prototype",
      },
      {
        label: "File Figma",
        url: "https://www.figma.com/design/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=0-1&t=ZFyyRiKhKy9QjXtY-1",
        kind: "figma",
      },
    ],
  },
];
