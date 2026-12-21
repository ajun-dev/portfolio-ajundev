import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  fullName: "Arjuna Dwi Wijaksono",
  brandMark: "AjunDev.",
  role: "UI/UX Designer & Frontend Developer",
  location: {
    id: "Sukabumi, Jawa Barat",
    en: "Sukabumi, Indonesia",
  },
  availabilityLabel: {
    id: "Terbuka untuk Full-Time · Magang · Remote",
    en: "Open for Full-Time · Internship · Remote",
  },
  heroHeadline: {
    id: "Merancang dan membangun tampilan web yang rapi, responsif, dan nyaman dipakai.",
    en: "Designing and building clean, responsive web interfaces people enjoy using.",
  },
  heroSubheadline: {
    id: "Halo, saya Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer & Frontend Developer dari Sukabumi, Jawa Barat. Saya biasa merancang tampilan produk di Figma lalu langsung membangunnya ke kode dengan React, Next.js, TypeScript, dan Tailwind CSS.",
    en: "Hi, I am Arjuna Dwi Wijaksono (AjunDev), a UI/UX Designer & Frontend Developer based in Sukabumi, Indonesia. I design product interfaces in Figma and build them directly into production code using React, Next.js, TypeScript, and Tailwind CSS.",
  },
  heroPortrait: {
    id: "arjuna-seated",
    src: "/images/personal/arjuna-seated.jpg",
    alt: {
      id: "Potret monokrom Arjuna Dwi Wijaksono duduk dengan jas hitam",
      en: "Monochrome portrait of Arjuna Dwi Wijaksono seated in a dark suit",
    },
    caption: {
      id: "UI/UX & Frontend · Sukabumi, ID",
      en: "UI/UX & Frontend · Sukabumi, ID",
    },
  },
  aboutTitle: {
    id: "Dari desain di Figma, langsung jalan rapi di browser.",
    en: "From Figma design systems straight into crisp production code.",
  },
  aboutParagraphs: {
    id: [
      "Saya mengerjakan UI/UX sekaligus frontend, jadi desain yang saya buat di Figma bisa langsung dibangun ke kode dengan rapi tanpa banyak selisih di detailnya.",
      "Sehari-hari saya menangani mulai dari penyusunan alur layar, komponen dan variable tokens di Figma, sampai implementasi aplikasinya memakai React, Next.js, TypeScript, dan Tailwind CSS.",
    ],
    en: [
      "I work across both UI/UX design and frontend engineering, which lets me turn Figma layouts directly into production code without losing the small details along the way.",
      "Day to day, I handle user flows, component libraries, and variable tokens in Figma, then ship the full responsive interface with React, Next.js, TypeScript, and Tailwind CSS.",
    ],
  },
  careerHighlights: [
    {
      metric: {
        id: "10 Web Live",
        en: "10 Live Web Apps",
      },
      label: {
        id: "Aplikasi Web di Vercel",
        en: "Deployed on Vercel",
      },
      detail: {
        id: "LajuData, KarsaCV, HuniNusa, Lintas Web, AlurKerja, NusaLoka, ClearLedger, RuangSeduh, BilasRapi, dan JelajahDunia. Semua dilengkapi repo GitHub, validasi Zod, dan pengujian Vitest.",
        en: "LajuData, KarsaCV, HuniNusa, Lintas Web, AlurKerja, NusaLoka, ClearLedger, RuangSeduh, BilasRapi, and JelajahDunia. Every project includes a GitHub repo, Zod validation, and Vitest coverage.",
      },
    },
    {
      metric: {
        id: "5 Studi Kasus",
        en: "5 Case Studies",
      },
      label: {
        id: "Desain UI/UX di Figma",
        en: "UI/UX Systems in Figma",
      },
      detail: {
        id: "Lintas (iOS HIG Transit, 14 layar & 81 Variables), Teduh (iOS HIG Smart Home, 14 layar & 67 Variables), MedikaLoka (Android Material 3, 13 layar & 65 Variables), Sena (47 tokens), dan Toko Anjani.",
        en: "Lintas (iOS HIG Transit, 14 screens & 81 Variables), Teduh (iOS HIG Smart Home, 14 screens & 67 Variables), MedikaLoka (Android Material 3, 13 screens & 65 Variables), Sena (47 tokens), and Toko Anjani.",
      },
    },
    {
      metric: {
        id: "WCAG 2.2 AA",
        en: "WCAG 2.2 AA",
      },
      label: {
        id: "Rapi di Desain & Kode",
        en: "Precision in Design & Code",
      },
      detail: {
        id: "Terbiasa menjaga kontras warna yang jelas, TypeScript strict, HTML semantik, pengaturan keamanan CSP, dan alur auto-deploy ke Vercel.",
        en: "Committed to accessible color contrast, strict TypeScript, semantic HTML, strict CSP security headers, and automated Vercel deployments.",
      },
    },
  ],
  education: [
    {
      institution: "Universitas Ibn Khaldun Bogor",
      status: {
        id: "Mahasiswa Aktif · Saat Ini",
        en: "Current Undergraduate",
      },
      detail: {
        id: "Sedang kuliah sarjana sambil rutin mengerjakan studi kasus UI/UX dan membangun proyek aplikasi web.",
        en: "Pursuing an undergraduate degree while regularly shipping UI/UX case studies and production web applications.",
      },
    },
    {
      institution: "SMK Informatika CBI",
      status: {
        id: "Lulus",
        en: "Graduated",
      },
      detail: {
        id: "Lulus dari jurusan informatika, tempat saya mulai belajar dasar pemrograman web dan rekayasa perangkat lunak.",
        en: "Graduated in Informatics, where I built my foundation in web programming and software engineering.",
      },
    },
  ],
  principles: [
    {
      title: {
        id: "Alur yang Jelas & Mudah Dipahami",
        en: "Clear Flows Without Guesswork",
      },
      description: {
        id: "Menghindari langkah yang berbelit supaya pengguna langsung paham apa yang perlu diklik tanpa harus menebak.",
        en: "Keeping journeys direct and uncluttered so people know what to do next without hunting through menus.",
      },
    },
    {
      title: {
        id: "Konsisten dari Figma ke Kode",
        en: "Consistent From Figma to Code",
      },
      description: {
        id: "Memakai grid 8pt, color tokens, dan komponen yang sama dari tahap desain sampai coding, sehingga hasil di browser sesuai dengan desainnya.",
        en: "Using the same 8pt grid, color tokens, and component states from Figma to React so the live product matches the design.",
      },
    },
    {
      title: {
        id: "Ringan & Nyaman untuk Semua Pengguna",
        en: "Fast & Accessible for Everyone",
      },
      description: {
        id: "Menjaga kontras teks sesuai standar WCAG 2.2 AA, ukuran tombol minimal 44×44 px, cepat dimuat, dan tetap lancar dipakai lewat keyboard.",
        en: "Enforcing WCAG 2.2 AA contrast, 44×44 px touch targets, fast page loads, and full keyboard usability.",
      },
    },
  ],
  skills: [
    {
      name: "UI/UX Design",
      detail: {
        id: "Merancang tampilan web dan mobile yang rapi, responsif, dan jelas alur pakainya.",
        en: "Designing clean, responsive web and mobile interfaces with intuitive user journeys.",
      },
    },
    {
      name: "Design System",
      detail: {
        id: "Menyusun variable tokens, skala tipografi, komponen bervarian, dan panduan handoff ke developer.",
        en: "Building variable tokens, typography scales, component variant sets, and clean developer handoff specs.",
      },
    },
    {
      name: "Wireframing & Prototyping",
      detail: {
        id: "Menyusun struktur informasi, alur pengguna, sampai prototipe interaktif Smart Animate untuk menguji skenario pemakaian.",
        en: "Structuring information architecture, task flows, and interactive Smart Animate prototypes for usability validation.",
      },
    },
    {
      name: "Usability Testing",
      detail: {
        id: "Menguji alur tugas langsung ke pengguna untuk menemukan bagian yang membingungkan dan merapikannya.",
        en: "Testing real user task flows to spot friction early and refine clarity before release.",
      },
    },
    {
      name: "Frontend Engineering",
      detail: {
        id: "Membangun antarmuka responsif dan type-safe menggunakan React 19, Next.js App Router, TypeScript strict, Tailwind CSS, dan Zod.",
        en: "Engineering responsive, type-safe web apps with React 19, Next.js App Router, strict TypeScript, Tailwind CSS, and Zod.",
      },
    },
    {
      name: "Testing & Deployment",
      detail: {
        id: "Menulis pengujian dengan Vitest dan React Testing Library, menjaga kerapian kode lewat ESLint/Prettier, serta auto-deploy ke Vercel.",
        en: "Writing unit and integration tests with Vitest and React Testing Library, enforcing ESLint/Prettier, and automating Vercel releases.",
      },
    },
  ],
  tools: [
    {
      name: "Figma",
      category: {
        id: "UI Design & Prototyping",
        en: "UI Design & Prototyping",
      },
      description: {
        id: "Desain antarmuka, variable tokens, auto-layout, component variants, dan prototipe interaktif Smart Animate.",
        en: "Interface design, variable tokens, auto-layout, component variants, and Smart Animate interactive prototypes.",
      },
    },
    {
      name: "Next.js & React",
      category: {
        id: "Frontend Framework",
        en: "Frontend Framework",
      },
      description: {
        id: "Membangun aplikasi web dengan komponen modular, App Router, struktur rapi, dan performa ringan.",
        en: "Building modular web applications with App Router, clean architecture, and fast client performance.",
      },
    },
    {
      name: "TypeScript & Tailwind CSS",
      category: {
        id: "Code & Styling System",
        en: "Code & Styling System",
      },
      description: {
        id: "Kode frontend yang aman dengan tipe data ketat, validasi Zod, serta styling yang konsisten dengan design tokens.",
        en: "Type-safe frontend code with strict compiler checks, Zod schemas, and token-aligned utility styling.",
      },
    },
    {
      name: "Git, Vitest & Vercel",
      category: {
        id: "Quality & Deployment",
        en: "Quality & Deployment",
      },
      description: {
        id: "Pengelolaan versi di Git/GitHub, pengujian otomatis Vitest & Testing Library, serta deploy produksi di Vercel.",
        en: "Version control on Git/GitHub, automated Vitest & Testing Library suites, and continuous Vercel deployments.",
      },
    },
  ],
  contact: {
    heading: {
      id: "Ada proyek atau peluang kerja? Yuk ngobrol dulu.",
      en: "Have a role or project in mind? Let's talk.",
    },
    description: {
      id: "Lagi cari UI/UX Designer atau Frontend Developer untuk full-time, magang, remote, atau kerja bareng di proyek digital? Kirim pesan lewat form di bawah atau langsung chat saya lewat WhatsApp dan email.",
      en: "Looking for a UI/UX Designer or Frontend Developer for full-time, internship, remote work, or a digital product collaboration? Send a note below or reach out directly via WhatsApp or email.",
    },
    email: "arjunadwi.w07@gmail.com",
    whatsappNumber: "+6285174304536",
    whatsappDisplay: "0851-7430-4536",
    whatsappUrl: {
      id: "https://wa.me/6285174304536?text=Halo%20Arjuna%2C%20saya%20lihat%20portofolio%20AjunDev%20dan%20mau%20ngobrol%20lebih%20lanjut.",
      en: "https://wa.me/6285174304536?text=Hi%20Arjuna%2C%20I%20saw%20your%20AjunDev%20portfolio%20and%20would%20love%20to%20chat.",
    },
    instagramUrl: "https://www.instagram.com/ajuunn07",
    instagramLabel: "Instagram",
    githubUrl: "https://github.com/ajun-dev",
    githubLabel: "GitHub",
    cvPath: "/CV-Arjuna-Dwi-Wijaksono.pdf",
    cvFilename: "CV-Arjuna-Dwi-Wijaksono.pdf",
  },
};
