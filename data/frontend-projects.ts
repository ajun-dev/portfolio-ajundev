import type { FrontendProject } from "@/types/portfolio";

/**
 * Daftar proyek Frontend Development (format visual + tautan langsung).
 *
 * Cara menambahkan proyek frontend:
 * 1. Simpan screenshot website (rasio 16:10 atau 16:9, .png/.jpg/.webp)
 *    ke folder `public/images/projects/`.
 * 2. Tambahkan objek proyek di array di bawah ini — kartu gambar & tombol
 *    Live Demo / GitHub akan langsung tampil di tab "Frontend Development".
 */
export const FRONTEND_PROJECTS: readonly FrontendProject[] = [
  {
    id: "bilasrapi",
    title: "BilasRapi",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    image: "/images/projects/bilasrapi.png",
    imageAlt:
      "Pratinjau tampilan website layanan laundry modern BilasRapi dengan kalkulator kiloan & satuan, pelacak cucian, dan panduan ISO 3758",
    liveUrl: "https://bilasrapi-taupe.vercel.app",
    repoUrl: "https://github.com/ajun-dev/bilasrapi",
  },
  {
    id: "clearledger",
    title: "ClearLedger",
    techLabel: "React · TypeScript · Recharts · Zod",
    year: "2026",
    image: "/images/projects/clearledger.png",
    imageAlt:
      "Pratinjau tampilan aplikasi manajemen keuangan pribadi dan analitik arus kas multi-mata uang ClearLedger",
    liveUrl: "https://clearledger-omega-five.vercel.app",
    repoUrl: "https://github.com/ajun-dev/clearledger",
  },
  {
    id: "jelajah-dunia",
    title: "JelajahDunia",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    image: "/images/projects/jelajah-dunia.png",
    imageAlt:
      "Pratinjau tampilan website atlas interaktif, kuis bendera & ibu kota, serta paspor penjelajah anak JelajahDunia",
    liveUrl: "https://jelajah-dunia.vercel.app",
    repoUrl: "https://github.com/ajun-dev/jelajah-dunia",
  },
  {
    id: "ruangseduh",
    title: "RuangSeduh",
    techLabel: "React · TypeScript · Tailwind · Zod",
    year: "2026",
    image: "/images/projects/ruangseduh.png",
    imageAlt:
      "Pratinjau tampilan website pemesanan kedai kopi spesialti Indonesia dan kalkulator rasio seduh manual RuangSeduh",
    liveUrl: "https://ruangseduh-three.vercel.app",
    repoUrl: "https://github.com/ajun-dev/ruangseduh",
  },
];
