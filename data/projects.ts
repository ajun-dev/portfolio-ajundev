import type { UiUxProject } from "@/types/portfolio";

/**
 * Daftar proyek UI/UX Design (format visual + tautan langsung).
 *
 * Cara mengganti gambar & link:
 * 1. Simpan screenshot/cover proyek (rasio 16:9, .png/.jpg/.webp)
 *    ke folder `public/images/projects/`.
 * 2. Ganti properti `image` dengan path file tersebut.
 * 3. Atur array `links` — link pertama otomatis menjadi link utama saat gambar diklik.
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "toko-anjani",
    title: "Toko Anjani",
    categoryLabel: "Mobile Store & Admin Web",
    year: "2025",
    filterCategory: "mobile-web",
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
  {
    id: "sena",
    title: "Sena",
    categoryLabel: "Workshop Web & Design System",
    year: "2026",
    filterCategory: "web-platform",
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
];
