import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  fullName: "Arjuna Dwi Wijaksono",
  brandMark: "AjunDev.",
  role: "UI/UX Designer & Frontend Developer",
  location: "Sukabumi, Jawa Barat",
  availabilityLabel: "Open for collaboration & opportunities",
  heroHeadline:
    "Merancang antarmuka bersih dan membangunnya menjadi kode frontend yang presisi.",
  heroSubheadline:
    "Saya Arjuna Dwi Wijaksono, UI/UX Designer & Frontend Developer berbasis di Sukabumi, Jawa Barat. Saya menjembatani riset pengguna, Design System yang terstruktur, hingga implementasi frontend web yang cepat, responsif, dan mudah digunakan.",
  heroPortrait: {
    id: "arjuna-seated",
    src: "/images/personal/arjuna-seated.jpg",
    alt: "Potret monokrom editorial Arjuna Dwi Wijaksono duduk dengan pose tenang mengenakan jas hitam",
    caption: "UI/UX & Frontend · Sukabumi, ID",
    frameCode: "01 / PORTRAIT",
  },
  aboutTitle:
    "Desain yang tenang terwujud penuh saat dieksekusi dengan kode yang rapi.",
  aboutParagraphs: [
    "Sebagai UI/UX Designer sekaligus Frontend Developer, saya percaya produk digital yang baik tidak hanya terlihat rapi di kanvas Figma, tetapi juga terasa ringan, responsif, dan konsisten saat digunakan langsung di browser.",
    "Dalam setiap proyek—mulai dari aplikasi mobile e-commerce, alur booking layanan, hingga admin dashboard—saya memadukan metode Design Thinking, Design System berbasis variable tokens, serta implementasi frontend modern dengan React, Next.js, TypeScript, dan Tailwind CSS.",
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
        "Mematuhi standar kontras WCAG 2.2 AA, touch target minimal 44x44px, semantic HTML5, dan keyboard navigation yang jelas.",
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
      name: "Wireframing",
      detail:
        "Pemetaan information architecture, user flow, dan struktur layout sejak tahap eksplorasi awal.",
    },
    {
      name: "Prototyping",
      detail:
        "Interactive prototype dengan micro-interaction Smart Animate untuk simulasi alur produk nyata.",
    },
    {
      name: "Usability Testing",
      detail:
        "Pengujian task scenario untuk mengidentifikasi friction dan memvalidasi solusi desain secara objektif.",
    },
    {
      name: "Frontend Development",
      detail:
        "Implementasi antarmuka responsif dan aksesibel menggunakan React, Next.js, TypeScript, dan Tailwind CSS.",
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
      name: "FigCraft",
      category: "Design System Workflow",
      description:
        "Eksplorasi struktur komponen, component mapping, serta dokumentasi layout yang terstruktur.",
    },
    {
      name: "Next.js & React",
      category: "Frontend Framework",
      description:
        "Pengembangan web modern berbasis modular components, App Router, dan performa optimal.",
    },
    {
      name: "TypeScript & Tailwind CSS",
      category: "Code & Styling System",
      description:
        "Type-safe frontend codebase dengan implementasi semantic design tokens yang konsisten.",
    },
  ],
  contact: {
    heading: "Mari berdiskusi tentang produk atau kolaborasi berikutnya.",
    description:
      "Sedang mencari UI/UX Designer & Frontend Developer untuk merancang aplikasi mobile, membangun antarmuka web, atau merapikan Design System tim Anda? Kirim pesan singkat atau hubungi saya langsung melalui saluran di bawah ini.",
    email: "arjunadwi.w07@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/arjuna-dwi-wijaksono",
    linkedinLabel: "LinkedIn",
    githubUrl: "https://github.com/ajun-dev",
    githubLabel: "GitHub",
    cvPath: "/CV-Arjuna-Dwi-Wijaksono.pdf",
    cvFilename: "CV-Arjuna-Dwi-Wijaksono.pdf",
  },
};
