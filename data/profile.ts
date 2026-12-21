import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  fullName: "Arjuna Dwi Wijaksono",
  brandMark: "AjunDev.",
  role: "UI/UX Designer & Frontend Developer",
  location: "Sukabumi, Jawa Barat",
  availabilityLabel: "Terbuka untuk Full-Time · Magang · Remote",
  heroHeadline:
    "Merancang dan membangun tampilan web yang rapi, responsif, dan nyaman dipakai.",
  heroSubheadline:
    "Halo, saya Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer & Frontend Developer dari Sukabumi, Jawa Barat. Saya biasa merancang tampilan produk di Figma lalu langsung membangunnya ke kode dengan React, Next.js, TypeScript, dan Tailwind CSS.",
  heroPortrait: {
    id: "arjuna-seated",
    src: "/images/personal/arjuna-seated.jpg",
    alt: "Potret monokrom Arjuna Dwi Wijaksono duduk dengan jas hitam",
    caption: "UI/UX & Frontend · Sukabumi, ID",
  },
  aboutTitle: "Dari desain di Figma, langsung jalan rapi di browser.",
  aboutParagraphs: [
    "Saya mengerjakan UI/UX sekaligus frontend, jadi desain yang saya buat di Figma bisa langsung dibangun ke kode dengan rapi tanpa banyak selisih di detailnya.",
    "Sehari-hari saya menangani mulai dari penyusunan alur layar, komponen dan variable tokens di Figma, sampai implementasi aplikasinya memakai React, Next.js, TypeScript, dan Tailwind CSS.",
  ],
  careerHighlights: [
    {
      metric: "10 Web Live",
      label: "Aplikasi Web di Vercel",
      detail:
        "LajuData, KarsaCV, HuniNusa, Lintas Web, AlurKerja, NusaLoka, ClearLedger, RuangSeduh, BilasRapi, dan JelajahDunia. Semua dilengkapi repo GitHub, validasi Zod, dan pengujian Vitest.",
    },
    {
      metric: "5 Studi Kasus",
      label: "Desain UI/UX di Figma",
      detail:
        "Lintas (iOS HIG Transit, 14 layar & 81 Variables), Teduh (iOS HIG Smart Home, 14 layar & 67 Variables), MedikaLoka (Android Material 3, 13 layar & 65 Variables), Sena (47 tokens), dan Toko Anjani.",
    },
    {
      metric: "WCAG 2.2 AA",
      label: "Rapi di Desain & Kode",
      detail:
        "Terbiasa menjaga kontras warna yang jelas, TypeScript strict, HTML semantik, pengaturan keamanan CSP, dan alur auto-deploy ke Vercel.",
    },
  ],
  education: [
    {
      institution: "Universitas Ibn Khaldun Bogor",
      status: "Mahasiswa Aktif · Saat Ini",
      detail:
        "Sedang kuliah sarjana sambil rutin mengerjakan studi kasus UI/UX dan membangun proyek aplikasi web.",
    },
    {
      institution: "SMK Informatika CBI",
      status: "Lulus",
      detail:
        "Lulus dari jurusan informatika, tempat saya mulai belajar dasar pemrograman web dan rekayasa perangkat lunak.",
    },
  ],
  principles: [
    {
      title: "Alur yang Jelas & Mudah Dipahami",
      description:
        "Menghindari langkah yang berbelit supaya pengguna langsung paham apa yang perlu diklik tanpa harus menebak.",
    },
    {
      title: "Konsisten dari Figma ke Kode",
      description:
        "Memakai grid 8pt, color tokens, dan komponen yang sama dari tahap desain sampai coding, sehingga hasil di browser sesuai dengan desainnya.",
    },
    {
      title: "Ringan & Nyaman untuk Semua Pengguna",
      description:
        "Menjaga kontras teks sesuai standar WCAG 2.2 AA, ukuran tombol minimal 44×44 px, cepat dimuat, dan tetap lancar dipakai lewat keyboard.",
    },
  ],
  skills: [
    {
      name: "UI/UX Design",
      detail:
        "Merancang tampilan web dan mobile yang rapi, responsif, dan jelas alur pakainya.",
    },
    {
      name: "Design System",
      detail:
        "Menyusun variable tokens, skala tipografi, komponen bervarian, dan panduan handoff ke developer.",
    },
    {
      name: "Wireframing & Prototyping",
      detail:
        "Menyusun struktur informasi, alur pengguna, sampai prototipe interaktif Smart Animate untuk menguji skenario pemakaian.",
    },
    {
      name: "Usability Testing",
      detail:
        "Menguji alur tugas langsung ke pengguna untuk menemukan bagian yang membingungkan dan merapikannya.",
    },
    {
      name: "Frontend Engineering",
      detail:
        "Membangun antarmuka responsif dan type-safe menggunakan React 19, Next.js App Router, TypeScript strict, Tailwind CSS, dan Zod.",
    },
    {
      name: "Testing & Deployment",
      detail:
        "Menulis pengujian dengan Vitest dan React Testing Library, menjaga kerapian kode lewat ESLint/Prettier, serta auto-deploy ke Vercel.",
    },
  ],
  tools: [
    {
      name: "Figma",
      category: "UI Design & Prototyping",
      description:
        "Desain antarmuka, variable tokens, auto-layout, component variants, dan prototipe interaktif Smart Animate.",
    },
    {
      name: "Next.js & React",
      category: "Frontend Framework",
      description:
        "Membangun aplikasi web dengan komponen modular, App Router, struktur rapi, dan performa ringan.",
    },
    {
      name: "TypeScript & Tailwind CSS",
      category: "Code & Styling System",
      description:
        "Kode frontend yang aman dengan tipe data ketat, validasi Zod, serta styling yang konsisten dengan design tokens.",
    },
    {
      name: "Git, Vitest & Vercel",
      category: "Quality & Deployment",
      description:
        "Pengelolaan versi di Git/GitHub, pengujian otomatis Vitest & Testing Library, serta deploy produksi di Vercel.",
    },
  ],
  contact: {
    heading: "Ada proyek atau peluang kerja? Yuk ngobrol dulu.",
    description:
      "Lagi cari UI/UX Designer atau Frontend Developer untuk full-time, magang, remote, atau kerja bareng di proyek digital? Kirim pesan lewat form di bawah atau langsung chat saya lewat WhatsApp dan email.",
    email: "arjunadwi.w07@gmail.com",
    whatsappNumber: "+6285174304536",
    whatsappDisplay: "0851-7430-4536",
    whatsappUrl:
      "https://wa.me/6285174304536?text=Halo%20Arjuna%2C%20saya%20lihat%20portofolio%20AjunDev%20dan%20mau%20ngobrol%20lebih%20lanjut.",
    instagramUrl: "https://www.instagram.com/ajuunn07",
    instagramLabel: "Instagram",
    githubUrl: "https://github.com/ajun-dev",
    githubLabel: "GitHub",
    cvPath: "/CV-Arjuna-Dwi-Wijaksono.pdf",
    cvFilename: "CV-Arjuna-Dwi-Wijaksono.pdf",
  },
};
