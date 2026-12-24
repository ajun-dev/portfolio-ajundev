import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  fullName: "Arjuna Dwi Wijaksono",
  brandMark: "AjunDev.",
  role: "UI/UX Designer",
  location: {
    id: "Sukabumi, Jawa Barat",
    en: "Sukabumi, Indonesia",
  },
  availabilityLabel: {
    id: "Terbuka untuk Full-Time · Magang · Remote",
    en: "Open for Full-Time · Internship · Remote",
  },
  heroHeadline: {
    id: "Merancang antarmuka produk digital yang jernih, terstruktur, dan nyaman dipakai.",
    en: "Designing clear, structured digital product interfaces people trust and enjoy using.",
  },
  heroSubheadline: {
    id: "Halo, saya Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer dari Sukabumi, Jawa Barat. Saya merancang alur pengguna, wireframe, design system dengan Figma Variables, hingga prototipe interaktif untuk aplikasi web dan mobile.",
    en: "Hi, I am Arjuna Dwi Wijaksono (AjunDev), a UI/UX Designer based in Sukabumi, Indonesia. I craft user flows, wireframes, token-driven design systems in Figma, and interactive prototypes for web and mobile products.",
  },
  heroPortrait: {
    id: "arjuna-seated",
    src: "/images/personal/arjuna-seated.jpg",
    alt: {
      id: "Potret monokrom Arjuna Dwi Wijaksono duduk dengan jas hitam",
      en: "Monochrome portrait of Arjuna Dwi Wijaksono seated in a dark suit",
    },
    caption: {
      id: "UI/UX Designer · Sukabumi, ID",
      en: "UI/UX Designer · Sukabumi, ID",
    },
  },
  aboutTitle: {
    id: "Dari riset alur pengguna hingga sistem komponen yang siap diuji.",
    en: "From user flow research to token-driven component systems ready for testing.",
  },
  aboutParagraphs: {
    id: [
      "Saya berfokus pada perancangan pengalaman dan antarmuka produk web maupun mobile — mulai dari memetakan kebutuhan pengguna dan menyusun struktur alur, hingga menghasilkan desain yang siap diuji dan diimplementasikan.",
      "Setiap studi kasus saya susun dengan fondasi token warna Light & Dark mode, komponen bervarian yang teratur, tipografi yang tegas, serta prototipe interaktif yang bisa langsung diuji pada skenario nyata.",
    ],
    en: [
      "I focus on designing user experiences and interfaces for web and mobile products — from mapping user needs and structuring flows to delivering prototypes ready for testing and engineering handoff.",
      "Every case study is built on structured Light & Dark color tokens, disciplined component variant sets, clear typographic hierarchy, and interactive prototypes ready for real-task validation.",
    ],
  },
  careerHighlights: [
    {
      metric: {
        id: "End-to-End UX",
        en: "End-to-End UX",
      },
      label: {
        id: "Riset, Wireframe & Prototipe",
        en: "Research, Wireframes & Prototypes",
      },
      detail: {
        id: "Setiap studi kasus mencakup problem statement, persona, user flow, wireframe lo-fi, hingga prototipe interaktif Web dan iOS.",
        en: "Each case study covers problem framing, grounded personas, user flows, lo-fi wireframes, and interactive Web and iOS prototypes.",
      },
    },
    {
      metric: {
        id: "Design System",
        en: "Design System",
      },
      label: {
        id: "Figma Variables & Komponen",
        en: "Figma Variables & Components",
      },
      detail: {
        id: "Terbiasa menyusun token warna, tipografi, spasi 4/8pt, serta komponen bervarian (variant system) dengan Auto-Layout yang rapi untuk handoff.",
        en: "Experienced in structuring color, typography, and 4/8pt spacing tokens alongside Auto-Layout component variant systems for clean handoff.",
      },
    },
    {
      metric: {
        id: "WCAG 2.2 AA",
        en: "WCAG 2.2 AA",
      },
      label: {
        id: "Aksesibilitas & Presisi Visual",
        en: "Accessibility & Visual Precision",
      },
      detail: {
        id: "Menjaga rasio kontras teks minimal 4.5:1, target sentuh minimal 44pt di iOS dan 40px di web, serta hierarki informasi tanpa clutter.",
        en: "Enforcing at least 4.5:1 text contrast, 44pt iOS / 40px web minimum touch targets, and clutter-free information hierarchy.",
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
        id: "Sedang kuliah sarjana sambil rutin mengerjakan studi kasus UI/UX dan mendalami perancangan sistem produk digital.",
        en: "Pursuing an undergraduate degree while regularly crafting UI/UX case studies and digital product design systems.",
      },
    },
    {
      institution: "SMK Informatika CBI",
      status: {
        id: "Lulus",
        en: "Graduated",
      },
      detail: {
        id: "Lulus dari jurusan informatika, tempat saya membangun dasar logika produk digital dan pemahaman teknis antarmuka.",
        en: "Graduated in Informatics, building a technical foundation that helps bridge design decisions with real engineering constraints.",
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
        id: "Menghindari langkah yang berbelit supaya pengguna langsung paham apa yang perlu dilakukan tanpa harus menebak.",
        en: "Keeping journeys direct and uncluttered so people know what to do next without hunting through menus.",
      },
    },
    {
      title: {
        id: "Struktur Data & Tipografi yang Jujur",
        en: "Honest Hierarchy & Real Data",
      },
      description: {
        id: "Merancang antarmuka dengan data nyata, angka tabular, dan garis pemisah tipis alih-alih dekorasi berlebih.",
        en: "Designing interfaces around realistic domain data, tabular numerals, and crisp hairline dividers instead of decorative clutter.",
      },
    },
    {
      title: {
        id: "Ringan & Nyaman untuk Semua Pengguna",
        en: "Accessible for Everyone",
      },
      description: {
        id: "Menjaga kontras teks sesuai standar WCAG 2.2 AA, ukuran tombol minimal 44×44 pt di mobile, dan keterbacaan di mode terang maupun gelap.",
        en: "Enforcing WCAG 2.2 AA contrast, 44×44 pt mobile touch targets, and effortless legibility across light and dark modes.",
      },
    },
  ],
  skills: [
    {
      name: "UI/UX Design",
      detail: {
        id: "Merancang tampilan web dan mobile (iOS HIG & Web) yang rapi, terstruktur, dan jelas alur pakainya.",
        en: "Designing clean, structured web and mobile (iOS HIG & Web) interfaces with intuitive user journeys.",
      },
    },
    {
      name: "Design System",
      detail: {
        id: "Menyusun sistem komponen, skala tipografi, token warna, dan panduan handoff yang konsisten.",
        en: "Building component libraries, typography scales, color tokens, and consistent developer handoff specs.",
      },
    },
    {
      name: "Wireframing & Prototyping",
      detail: {
        id: "Menyusun arsitektur informasi, alur pengguna, wireframe lo-fi, sampai prototipe interaktif untuk menguji skenario pemakaian.",
        en: "Structuring information architecture, user flows, lo-fi wireframes, and interactive prototypes for task validation.",
      },
    },
    {
      name: "Usability & Accessibility QA",
      detail: {
        id: "Mengaudit alur tugas, kontras WCAG 2.2 AA, ukuran target sentuh, dan konsistensi komponen sebelum handoff.",
        en: "Auditing task flows, WCAG 2.2 AA contrast, touch target sizing, and component consistency before handoff.",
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
        id: "Desain antarmuka, Figma Variables, Auto-Layout, component variants, dan prototipe interaktif.",
        en: "Interface design, Figma Variables, Auto-Layout, component variants, and interactive prototypes.",
      },
    },
    {
      name: "FigJam & IA Mapping",
      category: {
        id: "UX Flow & Architecture",
        en: "UX Flow & Architecture",
      },
      description: {
        id: "Pemetaan persona, user flow, sitemap, dan eksplorasi struktur informasi sebelum masuk ke wireframe.",
        en: "Persona framing, user flows, sitemaps, and information architecture exploration prior to wireframing.",
      },
    },
    {
      name: "Design Tokens",
      category: {
        id: "Primitives & Semantic Modes",
        en: "Primitives & Semantic Modes",
      },
      description: {
        id: "Pengelolaan token warna Light/Dark, skala spasi 4/8pt, dan tipografi terstruktur untuk konsistensi lintas platform.",
        en: "Managing Light/Dark color tokens, 4/8pt spacing scales, and structured typography for cross-platform consistency.",
      },
    },
    {
      name: "UX Audit & WCAG",
      category: {
        id: "Quality & Accessibility",
        en: "Quality & Accessibility",
      },
      description: {
        id: "Validasi kontras warna, keterbacaan angka finansial, dan kelengkapan alur interaksi tanpa dead link.",
        en: "Validating color contrast, financial numeral legibility, and complete interaction flows with zero dead links.",
      },
    },
  ],
  contact: {
    heading: {
      id: "Ada proyek atau peluang kerja? Yuk ngobrol dulu.",
      en: "Have a role or project in mind? Let's talk.",
    },
    description: {
      id: "Lagi cari UI/UX Designer untuk full-time, magang, remote, atau kolaborasi perancangan produk digital? Kirim pesan lewat form di bawah atau langsung chat saya lewat WhatsApp dan email.",
      en: "Looking for a UI/UX Designer for full-time, internship, remote work, or a digital product design collaboration? Send a note below or reach out directly via WhatsApp or email.",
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
