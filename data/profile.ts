import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  fullName: "Arjuna Dwi Wijaksono",
  brandMark: "AjunDev.",
  role: "UI/UX Designer & Frontend Developer",
  location: "Sukabumi, Jawa Barat",
  availabilityLabel: "Tersedia untuk Full-Time · Magang · Remote",
  heroHeadline:
    "Membangun antarmuka web yang rapi, responsif, dan nyaman dipakai.",
  heroSubheadline:
    "Saya Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer & Frontend Developer yang berdomisili di Sukabumi, Jawa Barat. Saya menjembatani riset pengguna, Design System berbasis tokens, hingga implementasi aplikasi web modern dengan React, Next.js, TypeScript, dan Tailwind CSS.",
  heroPortrait: {
    id: "arjuna-seated",
    src: "/images/personal/arjuna-seated.jpg",
    alt: "Potret monokrom editorial Arjuna Dwi Wijaksono duduk dengan pose tenang mengenakan jas hitam",
    caption: "UI/UX & Frontend · Sukabumi, ID",
  },
  aboutTitle:
    "Desain yang rapi terasa manfaatnya saat dibangun dengan kode yang solid.",
  aboutParagraphs: [
    "Sebagai UI/UX Designer sekaligus Frontend Developer, saya percaya produk digital yang baik tidak hanya terlihat rapi di kanvas Figma, tetapi juga terasa ringan, responsif, dan konsisten saat digunakan langsung di browser.",
    "Dalam setiap proyek — mulai dari aplikasi mobile e-commerce, alur booking layanan, dashboard keuangan, hingga aplikasi web produksi — saya memadukan metode Design Thinking, Design System berbasis variable tokens, serta arsitektur frontend TypeScript yang teruji dan mudah dipelihara.",
  ],
  careerHighlights: [
    {
      metric: "7 Web Live",
      label: "Aplikasi Produksi di Vercel",
      detail:
        "LajuData, AlurKerja, NusaLoka, ClearLedger, RuangSeduh, BilasRapi, dan JelajahDunia — lengkap dengan source code GitHub, validasi Zod, serta pengujian otomatis Vitest.",
    },
    {
      metric: "3 Studi Kasus",
      label: "End-to-End UI/UX Figma",
      detail:
        "MedikaLoka (Android Material Design 3, 13 layar interaktif & 65 Figma Variables), Sena (web bengkel 47 variable tokens), dan Toko Anjani (Mobile & Admin Web).",
    },
    {
      metric: "WCAG 2.2 AA",
      label: "Standar Aksesibilitas & Kualitas",
      detail:
        "Konsisten menerapkan TypeScript strict, kontras warna terukur, semantic HTML5, CSP hardening, dan alur CI/CD auto-deploy.",
    },
  ],
  education: [
    {
      institution: "Universitas Ibn Khaldun Bogor",
      status: "Mahasiswa Aktif · Saat Ini",
      detail:
        "Sedang menempuh pendidikan sarjana sembari aktif merancang proyek UI/UX dan membangun aplikasi web produksi.",
    },
    {
      institution: "SMK Informatika CBI",
      status: "Lulus",
      detail:
        "Menyelesaikan pendidikan kejuruan bidang informatika sebagai fondasi pemrograman web dan rekayasa perangkat lunak.",
    },
  ],
  principles: [
    {
      title: "User-Centered Clarity",
      description:
        "Menyederhanakan alur kompleks menjadi pengalaman yang intuitif berdasarkan riset pengguna dan usability evaluation.",
    },
    {
      title: "Systematic Design-to-Code",
      description:
        "Menerapkan 8pt grid system, semantic color tokens, dan reusable components yang konsisten dari Figma hingga production code.",
    },
    {
      title: "Accessible & Performance-First",
      description:
        "Mematuhi standar kontras WCAG 2.2 AA, touch target minimal 44×44 px, semantic HTML5, dan keyboard navigation yang jelas.",
    },
  ],
  skills: [
    {
      name: "UI/UX Design",
      detail:
        "Perancangan antarmuka web & mobile yang bersih, responsif, dan berorientasi pada task flow pengguna.",
    },
    {
      name: "Design System",
      detail:
        "Penyusunan variable tokens, tipografi, reusable components, dan dokumentasi developer handoff.",
    },
    {
      name: "Wireframing & Prototyping",
      detail:
        "Pemetaan information architecture, user flow, hingga interactive prototype Smart Animate untuk simulasi alur produk nyata.",
    },
    {
      name: "Usability Testing",
      detail:
        "Pengujian task scenario untuk mengidentifikasi friction dan memvalidasi solusi desain secara objektif.",
    },
    {
      name: "Frontend Engineering",
      detail:
        "Implementasi antarmuka responsif dan type-safe menggunakan React 19, Next.js App Router, TypeScript strict, Tailwind CSS, dan Zod.",
    },
    {
      name: "Testing & Deployment",
      detail:
        "Pengujian unit & integrasi (Vitest + React Testing Library), ESLint/Prettier, Git workflow, dan auto-deploy produksi di Vercel.",
    },
  ],
  tools: [
    {
      name: "Figma",
      category: "UI Design & Prototyping",
      description:
        "UI design, variable tokens, auto-layout, component variants, dan interactive prototype Smart Animate.",
    },
    {
      name: "Next.js & React",
      category: "Frontend Framework",
      description:
        "Pengembangan web modern berbasis modular components, App Router, arsitektur berlapis, dan performa optimal.",
    },
    {
      name: "TypeScript & Tailwind CSS",
      category: "Code & Styling System",
      description:
        "Type-safe frontend codebase dengan validasi skema Zod serta implementasi semantic design tokens yang konsisten.",
    },
    {
      name: "Git, Vitest & Vercel",
      category: "Quality & Deployment",
      description:
        "Kontrol versi Git/GitHub, pengujian otomatis Vitest & Testing Library, serta pipeline auto-deploy produksi di Vercel.",
    },
  ],
  contact: {
    heading: "Mari berdiskusi tentang peluang kerja atau proyek berikutnya.",
    description:
      "Sedang mencari UI/UX Designer atau Frontend Developer untuk posisi full-time, magang, remote, maupun kolaborasi produk digital? Kirim pesan singkat atau hubungi saya langsung melalui kontak di bawah ini.",
    email: "arjunadwi.w07@gmail.com",
    whatsappNumber: "+6285174304536",
    whatsappDisplay: "0851-7430-4536",
    whatsappUrl:
      "https://wa.me/6285174304536?text=Halo%20Arjuna%2C%20saya%20melihat%20portofolio%20AjunDev%20dan%20ingin%20berdiskusi%20lebih%20lanjut.",
    instagramUrl: "https://www.instagram.com/ajuunn07",
    instagramLabel: "Instagram",
    githubUrl: "https://github.com/ajun-dev",
    githubLabel: "GitHub",
    cvPath: "/CV-Arjuna-Dwi-Wijaksono.pdf",
    cvFilename: "CV-Arjuna-Dwi-Wijaksono.pdf",
  },
};
