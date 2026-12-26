import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by craft,
 * product depth, prototype fidelity, and human-centered rigor.
 */
export const PROJECTS: readonly UiUxProject[] = [
  {
    id: "coretax-djp-lapor-spt",
    title: "DJP Online / Coretax — Lapor SPT Tahunan",
    categoryLabel: {
      id: "Redesign Web & Mobile iOS",
      en: "Web & Mobile iOS Redesign",
    },
    year: "2026",
    filterCategories: ["mobile", "web"],
    summary: {
      id: "Studi kasus konsep independen (non-afiliasi DJP / Kemenkeu) untuk menyederhanakan pelaporan SPT Tahunan Orang Pribadi (Formulir 1770 S — Sederhana) menjadi Guided Wizard 5 langkah berbahasa awam, lengkap dengan data pre-populated Bukti Potong A1, transparansi status Nihil / Kurang Bayar, dan arsip BPE.",
      en: "Independent concept redesign (non-affiliated with DJP / Kemenkeu) simplifying annual individual tax filing (Form 1770 S — Sederhana) into a plain-language 5-step Guided Wizard with pre-populated A1 slips, transparent Nil / Underpaid summaries, and printable BPE archives.",
    },
    highlights: {
      id: [
        "12 Mobile + 6 Web Hi-Fi",
        "Before / After & UT Kit",
        "WCAG 2.2 AA · 8pt Grid",
      ],
      en: [
        "12 Mobile + 6 Web Hi-Fi",
        "Before / After & UT Kit",
        "WCAG 2.2 AA · 8pt Grid",
      ],
    },
    image: "/coretax-spt.png",
    imageAlt: {
      id: "Pratinjau berdampingan layar Desktop Web ringkasan status SPT Nihil dan iPhone Bukti Penerimaan Elektronik (BPE) DJP Online / Coretax",
      en: "Side-by-side preview of the Desktop Web Nil tax summary wizard and iPhone BPE receipt screen for DJP Online / Coretax",
    },
    imageAspect: "4/3",
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/XTFg0hzGxrFO8Gh6nbIDW7/Coretax-DJP-Redesign-Lapor-SPT-Tahunan?node-id=4-2&starting-point-node-id=4%3A2&page-id=1%3A5&scaling=min-zoom&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/XTFg0hzGxrFO8Gh6nbIDW7/Coretax-DJP-Redesign-Lapor-SPT-Tahunan?node-id=2-2&starting-point-node-id=2%3A2&page-id=1%3A4&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/XTFg0hzGxrFO8Gh6nbIDW7/Coretax-DJP-Redesign-Lapor-SPT-Tahunan?node-id=0-1",
        kind: "figma",
      },
    ],
    caseStudy: {
      disclaimer: {
        id: "Studi kasus konsep independen (tidak terafiliasi dengan Direktorat Jenderal Pajak / Kementerian Keuangan RI). Data wajib pajak & nominal merupakan simulasi fiktif. Tidak ada data partisipan UT fiktif, kutipan rekaan, atau klaim kenaikan konversi palsu.",
        en: "Independent concept redesign (non-affiliated with DJP / Ministry of Finance Indonesia). Taxpayer records and figures are simulated. Zero fabricated participant counts, fake quotes, or invented filing-completion lift metrics.",
      },
      role: {
        id: "UI/UX Designer, UX Researcher & Design-Ops",
        en: "UI/UX Designer, UX Researcher & Design-Ops",
      },
      scope: {
        id: "Desktop Web (1440×900) & Mobile iOS (393×852)",
        en: "Desktop Web (1440×900) & Mobile iOS (393×852)",
      },
      standards: [
        "10 Usability Heuristics",
        "WCAG 2.2 AA / AAA",
        "8pt Grid",
        "Plain Language",
      ],
      figjamUrl: "https://www.figma.com/board/ebflsTfjuDXTTBcrVQDl5F",
      figjamLabel: {
        id: "Buka FigJam Board (Riset, Flow & UT Plan)",
        en: "Open FigJam Board (Research, Flow & UT Plan)",
      },
      overviewParagraphs: {
        id: [
          "Studi kasus ini berfokus pada satu layanan publik tahunan berfriksi tinggi bagi pekerja di Indonesia: Pelaporan SPT Tahunan Orang Pribadi (Formulir 1770 S — Sederhana). Tujuannya adalah menurunkan kecemasan salah isi dengan bahasa awam yang tenang, alur bertahap yang jelas, serta transparansi penuh terhadap hasil akhir Nihil, Kurang Bayar, maupun Lebih Bayar.",
          "Seluruh proses dimulai dari FigJam board (5 masalah audit heuristik & WCAG 2.2 AA, 2 persona: Nadia 24 & Bambang 47, diagram User Flow end-to-end, Sitemap, 5 skenario UT siap diuji, dan Iteration Log), lalu diterjemahkan ke Design System Figma Variables Light/Dark, 36 ikon SVG single-stroke, papan Before vs After, 12 layar Mobile iOS + 2 sheets, serta 6 layar Desktop Web + 1 modal rumus pajak.",
        ],
        en: [
          "This case study reimagines one high-friction public service flow in Indonesia: annual individual income tax filing (Form 1770 S — Sederhana). The goal is lowering filing anxiety through calm plain-language guidance, clear step-by-step progress, and transparent Nil / Underpaid / Overpaid outcomes.",
          "Work progressed from a dedicated FigJam board (5 heuristic & WCAG 2.2 AA issues, 2 personas: Nadia 24 & Bambang 47, end-to-end User Flow diagram, Sitemap, 5 ready-to-run UT tasks, and Iteration Log) into a Figma Design System with Light/Dark variables, 36 single-stroke SVG icons, a Before vs After board, 12 iOS screens + 2 sheets, and 6 Desktop Web screens + 1 formula modal.",
        ],
      },
      deliverables: {
        id: [
          "FigJam Board (7 bagian: Brief Non-Afiliasi, 5 Masalah, 2 Persona, Flow Diagram, Sitemap, UT Kit & Iteration Log)",
          "Design System (Primitives + Semantic Light/Dark Variables, Spacing 8pt, 36 ikon SVG stroke, 7 Component Sets)",
          "12 Layar Hi-Fi Mobile iPhone (393×852) + 2 Bottom Sheet + Prototype Mobile (47 interaksi, 0 dead links)",
          "6 Layar Hi-Fi Desktop Web (1440×900) + 1 Modal Rumus Pajak + Prototype Web (46 interaksi, 0 dead links)",
          "Papan Before vs After (3 layar kritis) + Wireframe statis grayscale (tanpa tombol Play Wireframe)",
        ],
        en: [
          "FigJam Board (7 sections: Non-affiliation brief, 5 Problems, 2 Personas, Flow Diagram, Sitemap, UT Kit & Iteration Log)",
          "Design System (Primitives + Semantic Light/Dark Variables, 8pt Spacing, 36 SVG stroke icons, 7 Component Sets)",
          "12 Hi-Fi iPhone Screens (393×852) + 2 Bottom Sheets + Mobile Prototype (47 interactions, 0 dead links)",
          "6 Hi-Fi Desktop Web Screens (1440×900) + 1 Formula Modal + Web Prototype (46 interactions, 0 dead links)",
          "Before vs After Board (3 critical screens) + Static grayscale wireframes (no Wireframe play button)",
        ],
      },
      problems: [
        {
          id: "P1",
          rule: "H2 Match System & Real World",
          title: {
            id: "Jargon Pajak Tanpa Bahasa Awam",
            en: "Tax Jargon Without Plain-Language Guidance",
          },
          description: {
            id: "Istilah A1, PTKP, dan PPh Final ditampilkan mentah tanpa penjelasan sederhana bagi pekerja yang baru pertama kali melapor.",
            en: "Terms like A1, PTKP, and Final Tax appear raw without plain-language explanations for first-time filers.",
          },
          userImpact: {
            id: "Takut salah isi dan cenderung menunda pelaporan.",
            en: "Anxiety about making mistakes causes delayed filing.",
          },
          businessImpact: {
            id: "Lonjakan antrean call center dan loket KPP menjelang 31 Maret.",
            en: "Heavy call-center and tax-office queue surges ahead of March 31.",
          },
        },
        {
          id: "P2",
          rule: "H1 Visibility of System Status · H7 Flexibility",
          title: {
            id: "Formulir Panjang Tanpa Progres & Simpan Draf",
            en: "Long Forms Without Progress or Auto-Save Drafts",
          },
          description: {
            id: "Wajib pajak tidak mengetahui sisa langkah pengisian maupun apakah data tersimpan otomatis bila sesi terputus.",
            en: "Taxpayers cannot tell how many steps remain or whether entries auto-save if a session times out.",
          },
          userImpact: {
            id: "Cemas kehilangan isian di tengah proses.",
            en: "Fear of losing entered data mid-way.",
          },
          businessImpact: {
            id: "Drop-off pelaporan sebelum tahap kirim selesai.",
            en: "Abandonment before completing submission.",
          },
        },
        {
          id: "P3",
          rule: "H5 Error Prevention · H9 Error Recovery",
          title: {
            id: "Validasi Terlambat & Pesan Error Kaku",
            en: "Late Validation & Rigid Error Codes",
          },
          description: {
            id: "Pesan kesalahan baru muncul di akhir dengan kode teknis tanpa petunjuk jelas kolom mana yang perlu diperbaiki.",
            en: "Errors surface only at submission with terse technical codes instead of actionable field guidance.",
          },
          userImpact: {
            id: "Bingung menemukan dan memperbaiki kesalahan.",
            en: "Confusion locating and correcting mistakes.",
          },
          businessImpact: {
            id: "Pengulangan pengiriman gagal & beban bantuan meningkat.",
            en: "Repeated failed submissions and higher support volume.",
          },
        },
        {
          id: "P4",
          rule: "H1 Visibility · H6 Recognition Over Recall",
          title: {
            id: "Status Nihil / Kurang / Lebih Bayar Tidak Transparan",
            en: "Opaque Nil / Underpaid / Overpaid Tax Status",
          },
          description: {
            id: "Sulit memahami mengapa status akhir Nihil atau muncul selisih Kurang Bayar yang memerlukan Kode Billing.",
            en: "Hard to see why a return ends at Nil or requires a Billing Code for an Underpaid balance.",
          },
          userImpact: {
            id: "Kecemasan salah bayar atau terkena sanksi administrasi.",
            en: "Worry about overpaying, underpaying, or incurring penalties.",
          },
          businessImpact: {
            id: "Peningkatan klarifikasi dan salah setor pajak.",
            en: "More billing clarifications and mistaken payments.",
          },
        },
        {
          id: "P5",
          rule: "WCAG 2.2 AA (1.4.3, 2.5.8, 3.3.1)",
          title: {
            id: "Aksesibilitas & Kontras Lemah Lintas Usia",
            en: "Weak Accessibility & Contrast Across Age Groups",
          },
          description: {
            id: "Teks kecil, target klik rapat di ponsel, dan penandaan error yang hanya mengandalkan warna merah.",
            en: "Small text, tight mobile targets, and errors indicated by red color alone.",
          },
          userImpact: {
            id: "Menyulitkan wajib pajak senior maupun pengguna ponsel satu tangan.",
            en: "Creates friction for older taxpayers and one-handed mobile users.",
          },
          businessImpact: {
            id: "Risiko inklusi dan kepercayaan pada layanan publik digital.",
            en: "Erodes inclusion and trust in digital public services.",
          },
        },
      ],
      beforeAfter: [
        {
          id: "CBA1",
          linkedProblem: "P1 & P2",
          title: {
            id: "Formulir & Istilah Pajak → Guided Wizard",
            en: "Tax Jargon & Dense Form → Guided Wizard",
          },
          before: {
            id: "Semua kolom kode 1101, PTKP, dan PPh ditampilkan sekaligus tanpa progres langkah maupun tooltip awam.",
            en: "Raw fields (1101, PTKP, PPh) shown together without step progress or plain-language helpers.",
          },
          after: {
            id: "Wizard 5 langkah dengan data Bukti Potong A1 otomatis, indikator Draf Tersimpan, dan Sheet glosarium awam.",
            en: "5-step wizard with pre-populated A1 data, auto-save draft indicator, and a plain-language glossary sheet.",
          },
        },
        {
          id: "CBA2",
          linkedProblem: "P4",
          title: {
            id: "Ringkasan Status SPT (Nihil / Kurang Bayar)",
            en: "Tax Outcome Summary (Nil / Underpaid)",
          },
          before: {
            id: "Kotak angka padat tanpa penjelasan asal nilai atau artinya bagi wajib pajak.",
            en: "Dense numeric boxes with no explanation of how the final amount was calculated.",
          },
          after: {
            id: "Banner hijau tenang 'Status SPT: Nihil (Rp0)' disertai alur hitung akurat: Bruto Rp96jt − Biaya Jabatan Rp4,8jt − PTKP Rp54jt = PKP Rp37,2jt → PPh 5% Rp1.860.000 − A1 Rp1.860.000 = Rp0.",
            en: "Calm green 'Status: Nil (Rp0 due)' banner with exact math: Gross Rp96M − Deduction Rp4.8M − PTKP Rp54M = Taxable Rp37.2M → 5% Tax Rp1,860,000 − A1 Rp1,860,000 = Rp0.",
          },
        },
        {
          id: "CBA3",
          linkedProblem: "P3 & P5",
          title: {
            id: "Konfirmasi & Bukti Lapor BPE Resmi",
            en: "Calm Confirmation & Official BPE Archive",
          },
          before: {
            id: "Popup kirim singkat tanpa tombol salin kode atau akses cepat arsip tahunan.",
            en: "Brief confirmation popup with no copyable code or direct multi-year archive access.",
          },
          after: {
            id: "Halaman sukses tenang dengan BPE-2027-481029, tombol Salin, Sheet Unduh PDF A4, dan Arsip 2024–2026.",
            en: "Calm completion screen showing BPE-2027-481029, one-tap copy, PDF A4 download sheet, and 2024–2026 archive.",
          },
        },
      ],
      testingStatus: {
        id: "Siap Diuji",
        en: "Ready to Test",
      },
      testingNote: {
        id: "5 skenario tugas UT disiapkan di FigJam untuk pengujian moderasi bersama 3–5 responden nyata (teman/keluarga). Baris P1–P3 sengaja kosong siap diisi dan 2 baris ditandai eksplisit sebagai [Contoh].",
        en: "5 UT task scenarios are prepared in FigJam for moderated testing with 3–5 real participants. Rows P1–P3 remain blank ready to fill, with 2 rows explicitly tagged as [Example].",
      },
      utTasks: [
        {
          id: "T1",
          scenario: {
            id: "Cek apakah SPT tahun pajak 2026 harus dilaporkan dan dokumen apa yang perlu disiapkan.",
            en: "Check whether the 2026 tax return is due and what documents are needed.",
          },
          startPoint: { id: "Beranda 2026", en: "Home 2026" },
          successCriteria: {
            id: "Menemukan batas 31 Mar 2027 dan checklist A1 tanpa ragu.",
            en: "Finds the March 31, 2027 deadline and A1 checklist without hesitation.",
          },
          followUpQuestion: {
            id: "Seberapa mudah memahami persiapan awal?",
            en: "How easy was it to understand what to prepare?",
          },
        },
        {
          id: "T2",
          scenario: {
            id: "Periksa Bukti Potong A1 PT Nusantara Karya Mandiri lalu cari arti istilah PTKP.",
            en: "Inspect the A1 slip for PT Nusantara Karya Mandiri and look up PTKP meaning.",
          },
          startPoint: { id: "Langkah 2 (A1)", en: "Step 2 (A1)" },
          successCriteria: {
            id: "Membuka detail A1 dan memunculkan penjelasan bahasa awam PTKP.",
            en: "Opens A1 details and reads the plain-language PTKP explanation.",
          },
          followUpQuestion: {
            id: "Apakah penjelasan PTKP mudah dimengerti?",
            en: "Was the PTKP explanation clear?",
          },
        },
        {
          id: "T3",
          scenario: {
            id: "Tinjau daftar harta Anda lalu lanjutkan sampai melihat hasil akhir perhitungan SPT.",
            en: "Review saved assets and proceed to the final tax calculation summary.",
          },
          startPoint: { id: "Langkah 3–4", en: "Steps 3–4" },
          successCriteria: {
            id: "Menemukan status Nihil (Rp0) dan memahami asal angkanya.",
            en: "Finds Nil status (Rp0) and understands how it was derived.",
          },
          followUpQuestion: {
            id: "Apa yang membuat Anda yakin angkanya benar?",
            en: "What made you confident the calculation was accurate?",
          },
        },
        {
          id: "T4",
          scenario: {
            id: "Bandingkan layar status Nihil dan Kurang Bayar untuk tahu tindakan selanjutnya.",
            en: "Compare the Nil and Underpaid screens to identify the next required action.",
          },
          startPoint: { id: "Langkah 4 Varian", en: "Step 4 Variant" },
          successCriteria: {
            id: "Mengetahui Kurang Bayar perlu Kode Billing sebelum selesai.",
            en: "Recognizes Underpaid status requires a Billing Code before filing.",
          },
          followUpQuestion: {
            id: "Apakah perbedaan status terasa jelas?",
            en: "Was the difference between statuses unmistakable?",
          },
        },
        {
          id: "T5",
          scenario: {
            id: "Selesaikan simulasi kirim SPT lewat OTP lalu temukan cara mengunduh bukti BPE PDF.",
            en: "Complete simulated OTP submission and locate the BPE PDF download option.",
          },
          startPoint: { id: "Langkah 5 → BPE", en: "Step 5 → BPE" },
          successCriteria: {
            id: "Mencentang persetujuan, menyalin kode BPE, & membuka opsi unduh.",
            en: "Checks consent, copies BPE code, and opens PDF download options.",
          },
          followUpQuestion: {
            id: "Apakah Anda merasa tenang bukti sudah resmi tersimpan?",
            en: "Did you feel confident your official receipt was saved?",
          },
        },
      ],
      analysisRows: [
        {
          task: "T2",
          participant: { id: "[Contoh] Sampel A", en: "[Example] Sample A" },
          worked: {
            id: "[Contoh] Langsung melihat nominal Bukti Potong A1 otomatis.",
            en: "[Example] Immediately spotted pre-populated A1 slip values.",
          },
          didntWork: {
            id: "[Contoh] Mengira kode PTKP TK/0 harus diubah manual.",
            en: "[Example] Thought PTKP TK/0 code had to be edited manually.",
          },
          insight: {
            id: "[Contoh] Beri teks bantu 'Sudah sesuai status KTP/KK' tepat di bawah TK/0.",
            en: "[Example] Add helper text 'Matches your KTP/KK status' under TK/0.",
          },
          priority: "P1",
          isExample: true,
        },
        {
          task: "T3",
          participant: { id: "[Contoh] Sampel B", en: "[Example] Sample B" },
          worked: {
            id: "[Contoh] Memahami status akhir Nihil berarti Rp0 yang dibayar.",
            en: "[Example] Understood final Nil status means Rp0 due.",
          },
          didntWork: {
            id: "[Contoh] Ingin memastikan apakah tabungan lama perlu diketik ulang.",
            en: "[Example] Wondered if older savings needed to be re-entered.",
          },
          insight: {
            id: "[Contoh] Tambahkan label 'Dibawa dari SPT 2025' di daftar harta.",
            en: "[Example] Label carried-over items with 'Carried from 2025 filing'.",
          },
          priority: "P2",
          isExample: true,
        },
        {
          task: "T1–T5",
          participant: { id: "P1 (Siap Diuji)", en: "P1 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
        {
          task: "T1–T5",
          participant: { id: "P2 (Siap Diuji)", en: "P2 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
        {
          task: "T1–T5",
          participant: { id: "P3 (Siap Diuji)", en: "P3 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
      ],
      iterations: [
        {
          id: "IT-01",
          label: { id: "Iterasi Audit Heuristik", en: "Heuristic Audit Iteration" },
          finding: {
            id: "Istilah A1 & PTKP tanpa konteks memicu keraguan.",
            en: "Raw A1 & PTKP terms triggered hesitation.",
          },
          change: {
            id: "Tambahkan tooltip bahasa awam + Bottom Sheet glosarium.",
            en: "Added plain-language tooltips + Bottom Sheet glossary.",
          },
          expectedImpact: {
            id: "Wajib pajak memahami istilah inti tanpa membuka Google.",
            en: "Taxpayers grasp core terms without searching externally.",
          },
          retestPlan: {
            id: "Uji T2: cek apakah peserta paham tanpa bertanya.",
            en: "Re-test T2: check comprehension without facilitator prompts.",
          },
        },
        {
          id: "IT-02",
          label: { id: "Iterasi Audit Heuristik", en: "Heuristic Audit Iteration" },
          finding: {
            id: "Formulir panjang tanpa indikasi langkah & simpan otomatis.",
            en: "Long form lacked step progress & auto-save reassurance.",
          },
          change: {
            id: "Pecah menjadi Guided Wizard 5 langkah + indikator Draf Tersimpan.",
            en: "Split into a 5-step Guided Wizard + Auto-Save Draft indicator.",
          },
          expectedImpact: {
            id: "Menurunkan kecemasan kehilangan data saat sesi terputus.",
            en: "Lowers fear of losing entries mid-filing.",
          },
          retestPlan: {
            id: "Uji T1–T3: ukur keyakinan melanjutkan esok hari.",
            en: "Re-test T1–T3: gauge confidence resuming later.",
          },
        },
        {
          id: "IT-03",
          label: { id: "Iterasi Audit WCAG AA", en: "WCAG AA Audit Iteration" },
          finding: {
            id: "Status Nihil/Kurang Bayar kurang tegas bagi mata lelah.",
            en: "Nil/Underpaid outcomes lacked strong visual & math clarity.",
          },
          change: {
            id: "Perjelas banner berikon + rumus Bruto → PTKP → PPh 5% = Rp1.860.000 − A1 = Rp0.",
            en: "Strengthened icon-paired banners + exact 5% tax breakdown to Rp0.",
          },
          expectedImpact: {
            id: "Meningkatkan keterbacaan lintas usia dan kejelasan status.",
            en: "Improves readability across ages and outcome confidence.",
          },
          retestPlan: {
            id: "Uji T3–T4: cek perbedaan tindakan Nihil vs Kurang Bayar.",
            en: "Re-test T3–T4: confirm Nil vs. Underpaid next-step clarity.",
          },
        },
        {
          id: "IT-04",
          label: { id: "[Contoh Re-test]", en: "[Example Re-test]" },
          finding: {
            id: "Ketakutan kehilangan bukti lapor setelah klik kirim.",
            en: "Fear of losing receipt proof after submitting.",
          },
          change: {
            id: "Layar sukses tenang + kode BPE-2027-481029 siap salin & arsip PDF.",
            en: "Calm success view + copyable BPE-2027-481029 & PDF archive.",
          },
          expectedImpact: {
            id: "Pengguna yakin pelaporan sudah sah tercatat.",
            en: "Reassures taxpayers their return is officially recorded.",
          },
          retestPlan: {
            id: "Uji T5: pastikan peserta yakin bukti resmi tersimpan.",
            en: "Re-test T5: verify receipt retrieval confidence.",
          },
        },
      ],
      challenges: [
        {
          title: {
            id: "Menyederhanakan Istilah Hukum Tanpa Mengurangi Akurasi Pajak",
            en: "Simplifying Tax Terms Without Losing Legal Accuracy",
          },
          detail: {
            id: "Formulir pajak wajib akurat secara angka (PKP, tarif progresif 5%, PTKP), tetapi bahasanya sering mengintimidasi pemula. Memisahkan angka resmi dengan teks bantu bahasa awam dan Modal Rumus menjaga keduanya tetap selaras.",
            en: "Tax filings require exact math (PKP, 5% bracket, PTKP) while official terms intimidate beginners. Pairing exact rows with plain tooltips and an optional Formula Modal preserved both rigor and warmth.",
          },
        },
        {
          title: {
            id: "Menjaga Fokus Layanan Publik Tanpa Distraksi Foto",
            en: "Keeping Public-Service Forms Calm and Distraction-Free",
          },
          detail: {
            id: "Pelaporan pajak menuntut konsentrasi pada angka dan aturan resmi. Pendekatan tipografi Swiss, ruang putih lega, dan palet civic navy dipilih sengaja agar pengguna fokus pada setiap langkah dan terhindar dari beban kognitif berlebih.",
            en: "Tax filing demands focus on exact numbers and official rules. Swiss typography, generous whitespace, and a calm civic navy palette were chosen intentionally to keep cognitive load low across every wizard step.",
          },
        },
      ],
      futureImprovements: {
        id: [
          "Menjalankan sesi Usability Testing moderasi bersama 3–5 wajib pajak nyata (pemula & senior) untuk mengisi baris P1–P3.",
          "Menambahkan alur lengkap Formulir 1770 SS (bruto ≤ Rp60jt) & 1770 bagi pekerja dengan penghasilan rendah maupun lebih dari satu pemberi kerja.",
          "Menambahkan pratinjau Mode Gelap penuh pada seluruh layar interaktif Web & iOS.",
        ],
        en: [
          "Run moderated Usability Testing with 3–5 real taxpayers (first-time & senior) to populate rows P1–P3.",
          "Extend the guided wizard pattern to Form 1770 SS (gross ≤ Rp60M) and Form 1770 for multi-employer or freelance earners.",
          "Add full Dark Mode interactive prototype frames across Web & iOS.",
        ],
      },
      keyTakeaways: {
        id: [
          "Pada layanan publik, bahasa awam dan rasa aman jauh lebih penting dibanding elemen visual dekoratif.",
          "Akurasi matematika pajak (Rp96jt → PKP Rp37,2jt → PPh Rp1,86jt − A1 = Rp0) adalah fondasi kepercayaan desain.",
          "Menyediakan tombol salin kode BPE dan arsip multi-tahun langsung di alur akhir memutus kecemasan pasca-lapor.",
        ],
        en: [
          "In public-service UX, plain language and reassurance matter far more than decorative flourish.",
          "Accurate tax math (Rp96M → Rp37.2M taxable → Rp1.86M tax − A1 = Rp0) is foundational to user trust.",
          "Surfacing a copyable BPE code and multi-year archive directly at completion eliminates post-filing anxiety.",
        ],
      },
    },
  },
  {
    id: "access-by-kai-reschedule-refund",
    title: "Access by KAI — Ubah Jadwal & Refund",
    categoryLabel: {
      id: "Redesign Web & Mobile iOS",
      en: "Web & Mobile iOS Redesign",
    },
    year: "2026",
    filterCategories: ["mobile", "web"],
    summary: {
      id: "Studi kasus konsep independen (non-afiliasi PT KAI) untuk menyederhanakan alur berfriksi tinggi: Ubah Jadwal (Reschedule) dan Pembatalan / Refund tiket kereta. Memperjelas aturan batas waktu, perhitungan selisih biaya 25%, denah kursi aksesibel, serta pelacakan refund 4 tahap.",
      en: "Independent concept redesign (non-affiliated with PT KAI) simplifying one high-friction train ticketing flow: Reschedule & Cancellation / Refund. Clarifies cut-off rules, itemized 25% fee difference math, accessible seat selection, and 4-stage refund tracking.",
    },
    highlights: {
      id: [
        "12 Mobile + 6 Web Hi-Fi",
        "Before / After & UT Kit",
        "WCAG 2.2 AA · 8pt Grid",
      ],
      en: [
        "12 Mobile + 6 Web Hi-Fi",
        "Before / After & UT Kit",
        "WCAG 2.2 AA · 8pt Grid",
      ],
    },
    image: "/kai-reschedule.png",
    imageAlt: {
      id: "Pratinjau berdampingan layar iPhone pilih kursi aksesibel dan layar Desktop Web rincian biaya ubah jadwal Access by KAI",
      en: "Side-by-side preview of the iPhone accessible seat selector and Desktop Web fare difference breakdown for Access by KAI",
    },
    links: [
      {
        label: {
          id: "Prototype Web",
          en: "Web Prototype",
        },
        url: "https://www.figma.com/proto/GjqiHIVfP9WYGV6PdU46Lw/Access-by-KAI-Redesign-Ubah-Jadwal-Refund?node-id=7-2&starting-point-node-id=7%3A2&page-id=1%3A5&scaling=min-zoom&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Mobile",
          en: "Mobile Prototype",
        },
        url: "https://www.figma.com/proto/GjqiHIVfP9WYGV6PdU46Lw/Access-by-KAI-Redesign-Ubah-Jadwal-Refund?node-id=4-2&starting-point-node-id=4%3A2&page-id=1%3A4&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/GjqiHIVfP9WYGV6PdU46Lw/Access-by-KAI-Redesign-Ubah-Jadwal-Refund?node-id=0-1",
        kind: "figma",
      },
    ],
    caseStudy: {
      disclaimer: {
        id: "Studi kasus konsep independen (tidak terafiliasi dengan PT Kereta Api Indonesia / Persero). Seluruh temuan awal berasal dari audit heuristik & aksesibilitas — tidak ada angka partisipan fiktif, kutipan rekaan, atau klaim persentase konversi palsu.",
        en: "Independent concept redesign (non-affiliated with PT Kereta Api Indonesia). All initial findings come from heuristic & accessibility audits — no fabricated participant counts, fake quotes, or invented conversion lift metrics.",
      },
      role: {
        id: "UI/UX Designer, UX Researcher & Design QA",
        en: "UI/UX Designer, UX Researcher & Design QA",
      },
      scope: {
        id: "Web Desktop (1440×900) & Mobile iOS (393×852)",
        en: "Desktop Web (1440×900) & Mobile iOS (393×852)",
      },
      standards: [
        "10 Usability Heuristics",
        "WCAG 2.2 AA",
        "8pt Grid",
        "Apple HIG",
      ],
      figjamUrl: "https://www.figma.com/board/MN253Rwd1p6G1HGud7MnMj",
      figjamLabel: {
        id: "Buka FigJam Board (Riset, Flow & UT Plan)",
        en: "Open FigJam Board (Research, Flow & UT Plan)",
      },
      overviewParagraphs: {
        id: [
          "Proyek ini memfokuskan pendalaman UX pada satu alur paling sensitif secara finansial dan waktu bagi penumpang kereta api jarak jauh di Indonesia: mengubah jadwal keberangkatan (reschedule) dan mengajukan pembatalan / refund tiket.",
          "Seluruh proses dikerjakan berurutan mulai dari papan riset FigJam (audit 5 masalah inti, 2 persona realistis, user flow end-to-end, sitemap, skenario Usability Testing siap diuji, dan log iterasi), dilanjutkan dengan Design System berbasis Figma Variables Light/Dark, 36 ikon SVG single-stroke, 5 foto realistis pencahayaan alami, papan Before vs After, hingga prototipe interaktif Web dan iOS.",
        ],
        en: [
          "This case study focuses deeply on one financially and time-sensitive journey for Indonesian intercity rail passengers: rescheduling a booked departure and requesting a ticket cancellation / refund.",
          "Work progressed from a structured FigJam research board (5 core audit problems, 2 grounded personas, end-to-end user flow diagram, sitemap, ready-to-run UT kit, and iteration log) into a Figma Design System with Light/Dark variables, 36 single-stroke SVG icons, 5 natural daylight railway photographs, a Before vs After comparison board, and interactive Web & iOS prototypes.",
        ],
      },
      deliverables: {
        id: [
          "FigJam Board (7 bagian: Masalah, Persona, Flow Diagram, Sitemap, UT Kit & Iteration Log)",
          "Design System (Light/Dark Variables, 8pt Grid, 36 ikon SVG stroke, komponen interaktif)",
          "12 Layar Hi-Fi Mobile iPhone (393×852) + 2 Bottom Sheet + Prototype Mobile",
          "6 Layar Hi-Fi Desktop Web (1440×900) + 1 Modal Tarif + Prototype Web",
          "Papan Before vs After (3 layar kritis) + Wireframe statis referensi",
        ],
        en: [
          "FigJam Board (7 sections: Problems, Personas, User Flow Diagram, Sitemap, UT Kit & Iteration Log)",
          "Design System (Light/Dark Variables, 8pt Grid, 36 SVG stroke icons, interactive components)",
          "12 Hi-Fi iPhone Screens (393×852) + 2 Bottom Sheets + Mobile Prototype",
          "6 Hi-Fi Desktop Web Screens (1440×900) + 1 Tariff Modal + Web Prototype",
          "Before vs After Board (3 critical screens) + Static lo-fi reference wireframes",
        ],
      },
      problems: [
        {
          id: "P1",
          rule: "H1 Visibility of System Status · H5 Error Prevention",
          title: {
            id: "Aturan & Batas Waktu Tersembunyi",
            en: "Hidden Reschedule / Refund Rules & Cut-off Time",
          },
          description: {
            id: "Penumpang tidak langsung melihat batas waktu perubahan dan potongan administrasi 25% di halaman detail tiket.",
            en: "Passengers cannot immediately see exact cut-off deadlines and the 25% administrative fee on the ticket detail screen.",
          },
          userImpact: {
            id: "Takut kehilangan uang secara mendadak saat jadwal berubah.",
            en: "Anxiety about losing money unexpectedly when plans shift.",
          },
          businessImpact: {
            id: "Lonjakan pertanyaan dan komplain ke call center.",
            en: "Higher call-center complaint volume and manual support load.",
          },
        },
        {
          id: "P2",
          rule: "H2 Match Real World · H4 Consistency",
          title: {
            id: "Perhitungan Selisih Biaya Membingungkan",
            en: "Confusing Multi-Step Cost Difference Calculation",
          },
          description: {
            id: "Sulit membandingkan harga tiket awal, potongan 25%, harga jadwal baru, dan total selisih bayar sebelum konfirmasi.",
            en: "Hard to compare original fare, 25% fee, new schedule fare, and final amount due before confirming.",
          },
          userImpact: {
            id: "Ragu menekan tombol bayar karena takut nominal keliru.",
            en: "Hesitation at checkout due to fear of paying the wrong amount.",
          },
          businessImpact: {
            id: "Potensi drop-off di tengah alur ubah jadwal mandiri.",
            en: "Risk of abandonment during self-service rescheduling.",
          },
        },
        {
          id: "P3",
          rule: "WCAG 2.2 AA (1.4.3 Contrast · 2.5.8 Target Size)",
          title: {
            id: "Target Sentuh Kecil & Kontras Denah Kursi Rendah",
            en: "Tiny Tap Targets & Low-Contrast Seat Map Status",
          },
          description: {
            id: "Status kursi tersedia, terisi, dan dipilih hanya mengandalkan perbedaan warna tipis dengan area ketuk rapat.",
            en: "Available, occupied, and selected seats rely mainly on subtle color shifts inside tight tap areas.",
          },
          userImpact: {
            id: "Rentan salah ketuk dan menyulitkan pengguna low-vision.",
            en: "Accidental mis-taps and difficulty for low-vision travelers.",
          },
          businessImpact: {
            id: "Keluhan aksesibilitas dan permintaan revisi kursi.",
            en: "Accessibility complaints and avoidable seat-change requests.",
          },
        },
        {
          id: "P4",
          rule: "H5 Error Prevention · H9 Error Recovery",
          title: {
            id: "Peringatan Pembatalan Terasa Menakutkan & Minim Recovery",
            en: "Irreversible-Feeling Cancellation & Weak Recovery",
          },
          description: {
            id: "Peringatan batal terasa final tanpa menampilkan nominal refund diterima dan estimasi 30–45 hari kerja ke rekening.",
            en: "Cancel warning feels abrupt without showing the net refund estimate or 30–45 working-day bank transfer ETA.",
          },
          userImpact: {
            id: "Panik dan khawatir dana hilang tanpa kejelasan.",
            en: "Panic and uncertainty over whether funds will return safely.",
          },
          businessImpact: {
            id: "Risiko pembatalan tidak sengaja & eskalasi CS.",
            en: "Avoidable mistaken cancellations and support escalations.",
          },
        },
        {
          id: "P5",
          rule: "H1 Visibility of System Status",
          title: {
            id: "Pelacakan Status Refund Terpecah",
            en: "Fragmented Refund Status Tracking",
          },
          description: {
            id: "Setelah pengajuan batal terkirim, tidak ada timeline 4 tahap atau kode referensi siap salin untuk memantau dana.",
            en: "After submitting a refund, users lack a 4-stage timeline or one-tap copyable reference code.",
          },
          userImpact: {
            id: "Menunggu pencairan tanpa kepastian progres.",
            en: "Waiting weeks without clear progress visibility.",
          },
          businessImpact: {
            id: "Penumpukan tiket pertanyaan status pengembalian dana.",
            en: "Repeated inbound inquiries asking where a refund stands.",
          },
        },
      ],
      beforeAfter: [
        {
          id: "BA1",
          linkedProblem: "P1",
          title: {
            id: "Detail Tiket & Aturan Ubah Jadwal / Refund",
            en: "Ticket Detail & Upfront Reschedule / Refund Rules",
          },
          before: {
            id: "Batas waktu reschedule tersembunyi di tautan Syarat & Ketentuan; potongan 25% baru terlihat di akhir.",
            en: "Cut-off deadline hidden inside Terms links; 25% fee only revealed near final confirmation.",
          },
          after: {
            id: "Banner batas waktu & biaya 25% (Rp105.000/penumpang) langsung terbaca di atas tombol Ubah Jadwal & Batalkan.",
            en: "High-contrast cut-off banner showing exact 25% fee (Rp105,000/passenger) right above primary CTAs.",
          },
        },
        {
          id: "BA2",
          linkedProblem: "P2 & P3",
          title: {
            id: "Perhitungan Selisih Biaya & Denah Kursi",
            en: "Itemized Cost Difference & Accessible Seat Map",
          },
          before: {
            id: "Hanya menampilkan satu angka akhir tanpa perbandingan jelas tiket lama vs jadwal baru; kursi rapat minim simbol.",
            en: "Single opaque fee number without old vs. new comparison; tight seats relying on color alone.",
          },
          after: {
            id: "Tabel berbaris (Awal Rp420.000 − Saldo + Biaya 25% Rp105.000 + Jadwal Baru Rp460.000 = Selisih Rp145.000) & kursi 44×44pt berikon/label.",
            en: "Itemized breakdown (Original Rp420,000 − Credit + 25% Fee Rp105,000 + New Fare Rp460,000 = Due Rp145,000) & 44×44pt icon+label seats.",
          },
        },
        {
          id: "BA3",
          linkedProblem: "P4 & P5",
          title: {
            id: "Pembatalan Aman & Pelacakan Refund 4 Tahap",
            en: "Safe Cancellation & 4-Stage Refund Tracker",
          },
          before: {
            id: "Pop-up batal singkat tanpa nominal diterima atau jalur pemantauan setelah pembatalan selesai.",
            en: "Abrupt confirmation pop-up with no net refund estimate or post-submission tracking timeline.",
          },
          after: {
            id: "Ringkasan refund Rp315.000 + ETA 30–45 hari kerja, checkbox kesadaran, konfirmasi akhir, dan timeline 4 tahap + salin kode referensi.",
            en: "Upfront Rp315,000 refund summary + 30–45 working-day ETA, safety checkbox, final confirm step, and 4-stage tracker with copyable code.",
          },
        },
      ],
      testingStatus: {
        id: "Siap Diuji",
        en: "Ready to Test",
      },
      testingNote: {
        id: "Seluruh skenario UT disiapkan di FigJam untuk pengujian moderasi ringan bersama 3–5 responden nyata (teman/keluarga). Baris P1–P3 sengaja dikosongkan dan 2 baris ditandai eksplisit sebagai [Contoh].",
        en: "All UT tasks are prepared in FigJam for lightweight moderated testing with 3–5 real participants. Rows P1–P3 remain blank ready to fill, with 2 rows explicitly tagged as [Example].",
      },
      utTasks: [
        {
          id: "T1",
          scenario: {
            id: "Cek apakah tiket Argo Bromo Anggrek (GMR → SBI) masih bisa diubah jadwal dan berapa potongan biayanya.",
            en: "Check whether the Argo Bromo Anggrek (GMR → SBI) ticket can still be rescheduled and how much the fee is.",
          },
          startPoint: { id: "Tiket Saya", en: "My Tickets" },
          successCriteria: {
            id: "Menemukan batas waktu & angka potongan 25% tanpa menebak.",
            en: "Finds cut-off deadline and 25% fee clearly without guessing.",
          },
          followUpQuestion: {
            id: "Seberapa jelas aturan potongan & batas waktunya?",
            en: "How clear were the fee rule and deadline?",
          },
        },
        {
          id: "T2",
          scenario: {
            id: "Ubah jadwal hanya untuk 1 penumpang (Hendra) ke keberangkatan yang lebih sesuai.",
            en: "Reschedule only 1 passenger (Hendra) to a better departure option.",
          },
          startPoint: { id: "Detail Tiket", en: "Ticket Detail" },
          successCriteria: {
            id: "Memilih 1 penumpang, membuka daftar kereta, melihat selisih harga langsung.",
            en: "Selects 1 passenger, views alternative trains, and reads live price differences.",
          },
          followUpQuestion: {
            id: "Apakah Anda merasa tenang memilih jadwal baru?",
            en: "Did you feel confident choosing a replacement train?",
          },
        },
        {
          id: "T3",
          scenario: {
            id: "Pilih kursi baru dekat jendela pada gerbong Eksekutif 2 yang masih tersedia.",
            en: "Pick an available window seat inside coach Eksekutif 2.",
          },
          startPoint: { id: "Pilih Kursi", en: "Seat Selection" },
          successCriteria: {
            id: "Membedakan kursi tersedia, terisi, dan dipilih dengan yakin (ikon + label).",
            en: "Confidently distinguishes available, occupied, and selected seats (icon + label).",
          },
          followUpQuestion: {
            id: "Apakah status kursi terasa mudah dibedakan?",
            en: "Were seat statuses easy to tell apart?",
          },
        },
        {
          id: "T4",
          scenario: {
            id: "Periksa rincian biaya ubah jadwal lalu lanjutkan hingga simulasi tiket baru terbit.",
            en: "Review the itemized fare difference and complete the simulated reschedule.",
          },
          startPoint: { id: "Rincian Biaya", en: "Fare Breakdown" },
          successCriteria: {
            id: "Memahami rumus selisih bayar Rp145.000 bukan harga penuh Rp460.000.",
            en: "Understands the Rp145,000 difference due rather than the full Rp460,000 fare.",
          },
          followUpQuestion: {
            id: "Ada angka yang terasa membingungkan atau kurang jelas?",
            en: "Was any number confusing or unclear?",
          },
        },
        {
          id: "T5",
          scenario: {
            id: "Ajukan pembatalan tiket simulasi dan cari cara memantau status pengembalian dana.",
            en: "Submit a simulated cancellation and locate how to track the refund.",
          },
          startPoint: { id: "Detail Tiket", en: "Ticket Detail" },
          successCriteria: {
            id: "Mengetahui estimasi refund Rp315.000, mencentang konfirmasi aman, lalu menyalin kode referensi.",
            en: "Sees Rp315,000 refund estimate, checks safety box, and copies the reference code.",
          },
          followUpQuestion: {
            id: "Apakah estimasi 30–45 hari kerja cukup jelas?",
            en: "Was the 30–45 working-day ETA clear enough?",
          },
        },
      ],
      analysisRows: [
        {
          task: "T1",
          participant: {
            id: "[Contoh] Sampel A",
            en: "[Example] Sample A",
          },
          worked: {
            id: "[Contoh] Langsung melihat banner batas waktu & biaya 25% di atas tombol.",
            en: "[Example] Spotted deadline banner and 25% fee above primary CTAs immediately.",
          },
          didntWork: {
            id: "[Contoh] Mencari rincian apakah biaya 25% berlaku per penumpang atau per booking.",
            en: "[Example] Looked for clarification on whether 25% fee applies per passenger or per booking.",
          },
          insight: {
            id: "[Contoh] Tambahkan keterangan \"per penumpang\" tepat di samping nominal potongan.",
            en: "[Example] Add explicit \"per passenger\" wording right beside the fee amount.",
          },
          priority: "P2",
          isExample: true,
        },
        {
          task: "T4",
          participant: {
            id: "[Contoh] Sampel B",
            en: "[Example] Sample B",
          },
          worked: {
            id: "[Contoh] Memahami perbandingan harga tiket lama vs jadwal baru.",
            en: "[Example] Understood old vs. new ticket fare comparison.",
          },
          didntWork: {
            id: "[Contoh] Sempat mengira total bayar adalah Rp460.000, bukan selisih Rp145.000.",
            en: "[Example] Briefly mistook Rp460,000 new fare as the amount charged instead of Rp145,000 difference.",
          },
          insight: {
            id: "[Contoh] Pertegas bobot tipografi dan label \"Total Selisih Bayar Sekarang\".",
            en: "[Example] Strengthen visual hierarchy and label \"Total Difference Due Now\".",
          },
          priority: "P1",
          isExample: true,
        },
        {
          task: "T1–T5",
          participant: { id: "P1 (Siap Diuji)", en: "P1 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
        {
          task: "T1–T5",
          participant: { id: "P2 (Siap Diuji)", en: "P2 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
        {
          task: "T1–T5",
          participant: { id: "P3 (Siap Diuji)", en: "P3 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
      ],
      iterations: [
        {
          id: "IT-01",
          label: { id: "Iterasi Audit Heuristik", en: "Heuristic Audit Iteration" },
          finding: {
            id: "Aturan ubah jadwal 25% & cut-off tidak tampak di layar awal tiket.",
            en: "25% reschedule fee & cut-off rule were not visible on the initial ticket screen.",
          },
          change: {
            id: "Menambahkan DeadlineNoticeBanner kontras tinggi tepat di atas CTA Ubah Jadwal & Batalkan.",
            en: "Added high-contrast DeadlineNoticeBanner directly above Reschedule & Cancel CTAs.",
          },
          expectedImpact: {
            id: "Pengguna tahu kelayakan tiket sebelum masuk form.",
            en: "Users know ticket eligibility before entering the form.",
          },
          retestPlan: {
            id: "Uji T1: ukur waktu menemukan aturan tanpa bantuan.",
            en: "Re-test T1: measure time to locate rules unassisted.",
          },
        },
        {
          id: "IT-02",
          label: { id: "Iterasi Audit Heuristik", en: "Heuristic Audit Iteration" },
          finding: {
            id: "Rumus selisih harga reschedule kurang terbaca cepat.",
            en: "Reschedule price-difference math was hard to scan quickly.",
          },
          change: {
            id: "Mengubah ringkasan biaya menjadi tabel perbandingan berbaris (Tiket Awal, Biaya 25%, Jadwal Baru, Total Selisih).",
            en: "Changed the fee summary into an itemized row table (Original Fare, 25% Fee, New Fare, Total Difference).",
          },
          expectedImpact: {
            id: "Menurunkan keraguan & salah paham nominal bayar.",
            en: "Lowers hesitation and misunderstanding of amount due.",
          },
          retestPlan: {
            id: "Uji T4: minta partisipan menyebutkan jumlah akhir yang dibayar.",
            en: "Re-test T4: ask participants to state the final amount due.",
          },
        },
        {
          id: "IT-03",
          label: { id: "Iterasi Audit WCAG 2.2 AA", en: "WCAG 2.2 AA Audit Iteration" },
          finding: {
            id: "Status kursi hanya berbeda warna & ukuran tap sempit.",
            en: "Seat status relied solely on color with cramped tap targets.",
          },
          change: {
            id: "Menaikkan ukuran kursi ke 44×44pt dengan kombinasi warna + label kode + ikon status (X / Check).",
            en: "Raised seat cells to 44×44pt combining color + code label + status symbol (X / A).",
          },
          expectedImpact: {
            id: "Lebih ramah pengguna low-vision & navigasi satu tangan.",
            en: "More friendly for low-vision and one-handed mobile navigation.",
          },
          retestPlan: {
            id: "Uji T3: amati kesalahan ketuk di ponsel nyata.",
            en: "Re-test T3: observe tap errors on physical phones.",
          },
        },
        {
          id: "IT-04",
          label: { id: "[Contoh Re-test]", en: "[Example Re-test]" },
          finding: {
            id: "Risiko salah klik pembatalan tiket tanpa memahami ETA refund.",
            en: "Risk of accidental ticket cancellation without understanding the refund ETA.",
          },
          change: {
            id: "Menyediakan checkbox kesadaran eksplisit, modal konfirmasi akhir, dan timeline 4 tahap + salin kode referensi.",
            en: "Added an explicit awareness checkbox, final confirmation step, and 4-stage timeline with copyable reference code.",
          },
          expectedImpact: {
            id: "Mengurangi kepanikan & kebutuhan menghubungi CS.",
            en: "Reduces panic and need to contact customer support.",
          },
          retestPlan: {
            id: "Uji T5: validasi kejelasan ETA 30–45 hari kerja.",
            en: "Re-test T5: validate clarity of the 30–45 working-day ETA.",
          },
        },
      ],
      challenges: [
        {
          title: {
            id: "Menyeimbangkan Transparansi Tarif Tanpa Kepadatan Informasi",
            en: "Balancing Fee Transparency Without Visual Clutter",
          },
          detail: {
            id: "Menampilkan angka tiket awal, potongan 25%, harga baru, dan total selisih di layar iPhone 393px berisiko membuat UI penuh sesak. Solusinya adalah tata letak hairline divider tanpa card berlapis (anti-card-soup) serta tipografi tabular-nums.",
            en: "Showing original fare, 25% fee, new fare, and net due on a 393px phone risks clutter. Using hairline dividers instead of nested cards plus tabular numerals kept scanning effortless.",
          },
        },
        {
          title: {
            id: "Menjaga Nada Empatik pada Alur Pembatalan Berisiko Tinggi",
            en: "Keeping Cancellation Calm Yet Error-Resistant",
          },
          detail: {
            id: "Jika peringatan terlalu menakutkan, pengguna panik; jika terlalu ringan, risiko salah klik naik. Kombinasi estimasi refund hijau tenang, checkbox kesadaran eksplisit, dan layar konfirmasi akhir menjaga keseimbangan keamanan dan ketenangan.",
            en: "Harsh warnings trigger panic while minimal warnings risk accidental cancels. Pairing a calm green refund estimate, explicit safety checkbox, and final review step balanced protection and reassurance.",
          },
        },
      ],
      futureImprovements: {
        id: [
          "Menjalankan sesi Usability Testing moderasi bersama 3–5 pengguna nyata untuk mengisi baris P1–P3 dan memvalidasi kejelasan rumus selisih harga.",
          "Menambahkan mode Dark penuh pada preview Web/Mobile interaktif untuk menguji kenyamanan penggunaan saat perjalanan malam.",
          "Menjelajahi skenario reschedule multi-penumpang dengan harga kelas berbeda dalam satu transaksi.",
        ],
        en: [
          "Run moderated Usability Testing with 3–5 real travelers to fill rows P1–P3 and validate fee-math clarity.",
          "Add full Dark mode prototype frames to validate comfort during overnight rail journeys.",
          "Explore mixed-class multi-passenger reschedule edge cases within a single transaction.",
        ],
      },
      keyTakeaways: {
        id: [
          "Pada alur transaksi berisiko tinggi, kejelasan aturan di depan jauh lebih mengurangi kecemasan dibanding animasi dekoratif.",
          "Kepatuhan aksesibilitas (44×44pt, kontras AA, indikator non-warna) langsung meningkatkan kemudahan pakai bagi seluruh penumpang.",
          "Kejujuran riset (memisahkan audit heuristik dari data partisipan nyata) membangun kredibilitas jauh lebih kuat dibanding metrik rekaan.",
        ],
        en: [
          "In high-stakes transactional flows, upfront rule clarity reduces anxiety far more than decorative polish.",
          "Accessibility discipline (44×44pt targets, AA contrast, non-color indicators) immediately helps every passenger.",
          "Research honesty (separating heuristic audits from real participant data) builds far stronger credibility than fabricated metrics.",
        ],
      },
    },
  },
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
      id: "Desain aplikasi mobile e-commerce pelanggan sekaligus dashboard admin web untuk toko kelontong di Kp. Cipanggulaan. Mencakup alur belanja dari pilih produk, keranjang, hingga pemisahan logika 10 metode bayar (QRIS, COD, E-Wallet, dan Virtual Account).",
      en: "End-to-end customer mobile e-commerce app and web admin dashboard for a neighborhood grocery store in Kp. Cipanggulaan. Covers product browsing, cart, and exclusive 10-method payment flows (QRIS, COD, E-Wallet, and Bank Virtual Account).",
    },
    highlights: {
      id: ["Design Thinking", "Mobile + Admin Web", "QRIS, COD & VA"],
      en: ["Design Thinking", "Mobile + Admin Web", "QRIS, COD & VA"],
    },
    image: "/images/projects/toko-anjani.png",
    imageAlt: {
      id: "Pratinjau antarmuka UI/UX Mobile Store dan Admin Web Dashboard Toko Anjani",
      en: "Preview of Toko Anjani customer mobile store and web admin dashboard UI/UX",
    },
    imageAspect: "16/9",
    links: [
      {
        label: {
          id: "Prototype Store",
          en: "Store Prototype",
        },
        url: "https://www.figma.com/proto/17frt55d3dt0YxT0eMAu6O/Toko-Anjani?node-id=4-3&starting-point-node-id=4%3A3&page-id=0%3A1&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Admin",
          en: "Admin Prototype",
        },
        url: "https://www.figma.com/proto/17frt55d3dt0YxT0eMAu6O/Toko-Anjani?node-id=4046-559&page-id=4046%3A515&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/17frt55d3dt0YxT0eMAu6O/Toko-Anjani?t=MVZqFMXwem2Uoy8n-1",
        kind: "figma",
      },
    ],
    caseStudy: {
      disclaimer: {
        id: "Seluruh inventaris layar, alur pengguna, dan temuan audit bersumber langsung dari pembacaan read-only file desain Toko Anjani (17frt55d3dt0YxT0eMAu6O — Store, Admin, dan Wireframe). Pengujian pengguna nyata berstatus Siap Diuji — tanpa data partisipan atau metrik rekaan.",
        en: "All screen inventories, user flows, and audit findings are sourced directly from a read-only inspection of the Toko Anjani Figma file (17frt55d3dt0YxT0eMAu6O — Store, Admin, and Wireframe). Moderated user testing is labeled Ready to Test — no fabricated participant data or metrics.",
      },
      role: {
        id: "UI/UX Designer & UX Researcher",
        en: "UI/UX Designer & UX Researcher",
      },
      scope: {
        id: "Mobile Store (412×917) & Web Admin (1440×1024)",
        en: "Mobile Store (412×917) & Web Admin (1440×1024)",
      },
      standards: [
        "Material Design 3",
        "Apple HIG",
        "WCAG 2.2 AA",
        "10 Usability Heuristics",
        "ISO 9241-210",
      ],
      figjamUrl: "https://www.figma.com/board/K2aMSfgJs3Z0mHoHRCzoHo",
      figjamLabel: {
        id: "Buka FigJam Board (Riset, Flow & UT Plan)",
        en: "Open FigJam Board (Research, Flow & UT Plan)",
      },
      overviewParagraphs: {
        id: [
          "Toko Anjani dirancang sebagai ekosistem belanja toko kelontong dua sisi: aplikasi Mobile pelanggan (Store) untuk mencari sembako harian, memanfaatkan voucher, dan membayar via COD/transfer/QRIS, serta dashboard Web pengelola (Admin) untuk memantau ringkasan penjualan, mengelola stok produk, memperbarui status pesanan, mengelola pengguna, dan mengunduh laporan.",
          "File desain terbaru dilengkapi papan pendamping FigJam yang memetakan 6 temuan audit heuristik & WCAG 2.2 AA nyata, 2 persona (Kinara & Ilham), 2 diagram alur pengguna (Store & Admin), Information Architecture (Sitemap), 5 skenario Usability Testing siap diuji, dan Iteration Log terstruktur (v1 → v2).",
        ],
        en: [
          "Toko Anjani is designed as a two-sided neighborhood grocery ecosystem: a customer Mobile Store app for daily essentials, vouchers, and COD/transfer/QRIS payments, plus an Admin Web dashboard to monitor sales KPIs, manage product inventory, update order statuses, manage users, and export reports.",
          "The latest design file is paired with a dedicated FigJam companion board documenting 6 real heuristic & WCAG 2.2 AA findings, 2 grounded personas (Kinara & Ilham), 2 user flow diagrams (Store & Admin), an Information Architecture sitemap, 5 ready-to-run Usability Testing scenarios, and a structured v1 → v2 iteration log.",
        ],
      },
      deliverables: {
        id: [
          "Companion FigJam Board (8 bagian: TA-01 s.d. TA-12 teraudit, 2 Persona, 2 User Flow Diagram, Sitemap, UT Kit & Iteration Log)",
          "Halaman Store Mobile (412×917) — Bottom Nav M3/HIG berlabel, 10 Metode Bayar eksklusif (QRIS, COD, E-Wallet, VA), UI States, & Modal Konfirmasi Merah",
          "Halaman Admin Web (1440×1024) — Dashboard KPI, Produk CRUD, Pesanan, Pengguna, Laporan, & Modal Konfirmasi Hapus Merah",
          "Halaman Thumbnail, Moodboard & Style Tile (Mobile + Admin 1920×1080), & Wireframe Lo-Fi (31 layar)",
          "30 Figma Variables (Primitives, Semantic Color M3 & WCAG 2.2 AA, Spacing/Touch/Radius 8pt)",
        ],
        en: [
          "Companion FigJam Board (8 sections: TA-01 through TA-12 audited, 2 Personas, 2 User Flow Diagrams, Sitemap, UT Kit & Iteration Log)",
          "Mobile Store (412×917) — M3/HIG labeled Bottom Nav, 10 exclusive payment methods (QRIS, COD, E-Wallet, VA), UI States, & Red Confirmation Modals",
          "Admin Web (1440×1024) — KPI Dashboard, Product CRUD, Orders, Users, Reports, & Red Delete Confirmation Modals",
          "Thumbnail, Moodboard & Style Tile (Mobile + Admin 1920×1080), & Lo-Fi Wireframes (31 screens)",
          "30 Figma Variables (Primitives, Semantic Color M3 & WCAG 2.2 AA, Spacing/Touch/Radius 8pt)",
        ],
      },
      problems: [
        {
          id: "TA-01",
          rule: "WCAG 2.2 AA 1.4.3 Contrast",
          title: {
            id: "Kontras Accent Color #F2B50B & Paint Styles Pucat",
            en: "Low Contrast on #F2B50B Accent & Pale Paint Styles",
          },
          description: {
            id: "Teks putih di atas tombol kuning #F2B50B hanya ~1.84:1, disertai Paint Styles Placeholder (#7E7E7E) & Inactive (#ACACAC) yang pucat.",
            en: "White text on #F2B50B buttons measures ~1.84:1 contrast, alongside pale Placeholder (#7E7E7E) & Inactive (#ACACAC) styles.",
          },
          userImpact: {
            id: "Teks tombol dan KPI sulit dibaca terutama di luar ruangan.",
            en: "Button labels and KPI figures are hard to read, especially outdoors.",
          },
          businessImpact: {
            id: "Keraguan menekan CTA utama dan menurunkan persepsi kerapian produk.",
            en: "Hesitation on primary CTAs and lower perceived visual polish.",
          },
        },
        {
          id: "TA-02",
          rule: "Testability & Design-Ops",
          title: {
            id: "Belum Ada Flow Starting Point Khusus di Halaman Admin",
            en: "No Dedicated Flow Starting Point on Admin Page",
          },
          description: {
            id: "Store sudah memiliki Flow 1 (4:3), namun halaman Admin (4046:515) belum menetapkan Login Admin (4046:559) sebagai flow starting point prototipe.",
            en: "Store defines Flow 1 (4:3), while the Admin page (4046:515) does not yet declare Login Admin (4046:559) as a prototype starting point.",
          },
          userImpact: {
            id: "Alur admin lebih sulit dijalankan langsung saat pengujian moderasi.",
            en: "Admin flows are harder to launch directly during moderated testing.",
          },
          businessImpact: {
            id: "Validasi operasional pengelola toko berpotensi tertunda.",
            en: "Operational validation for store admins may be delayed.",
          },
        },
        {
          id: "TA-03",
          rule: "H5 Error Prevention & H9 Recovery",
          title: {
            id: "Perlu Dialog Konfirmasi Sebelum Hapus Produk/Pengguna",
            en: "Missing Pre-Delete Confirmation Dialogs in Admin",
          },
          description: {
            id: "Pop-up berhasil hapus sudah tersedia, namun dialog konfirmasi pencegahan sebelum eksekusi hapus belum tampak pada alur.",
            en: "Post-delete success pop-ups exist, yet explicit preventive confirmation dialogs before deleting records are not visible.",
          },
          userImpact: {
            id: "Risiko salah menghapus data produk atau akun pengguna.",
            en: "Risk of accidentally deleting product records or user accounts.",
          },
          businessImpact: {
            id: "Potensi gangguan pencatatan stok dan riwayat order.",
            en: "Potential disruption to inventory records and order history.",
          },
        },
        {
          id: "TA-04",
          rule: "WCAG 2.2 AA 2.5.8 Target Size",
          title: {
            id: "Ukuran Target Sentuh Kontrol Mobile < 44pt",
            en: "Small Mobile Touch Targets Under 44pt",
          },
          description: {
            id: "Beberapa aksi mobile seperti tombol Salin (96:972) serta kontrol kecil keranjang/carousel memiliki tinggi di bawah rekomendasi 44pt.",
            en: "Several mobile actions such as Copy (96:972) and small cart/carousel controls sit below the 44pt touch-target guideline.",
          },
          userImpact: {
            id: "Rawan salah ketuk saat digunakan dengan satu tangan.",
            en: "Prone to accidental mis-taps during one-handed use.",
          },
          businessImpact: {
            id: "Menambah friksi pada momen krusial pembayaran QRIS.",
            en: "Adds friction during critical QRIS checkout steps.",
          },
        },
      ],
      beforeAfter: [
        {
          id: "TBA1",
          linkedProblem: "TA-01",
          title: {
            id: "Rencana Peningkatan Kontras #F2B50B & Paint Styles",
            en: "Planned Contrast Upgrade for #F2B50B & Pale Styles",
          },
          before: {
            id: "Kondisi saat ini (v1): teks putih di #F2B50B (~1.84:1), Placeholder #7E7E7E, dan Inactive #ACACAC.",
            en: "Current file (v1): white text on #F2B50B (~1.84:1), Placeholder #7E7E7E, and Inactive #ACACAC.",
          },
          after: {
            id: "Usulan iterasi (v2 di FigJam): teks #2F2F2C di #F2B50B (7.28:1 AAA) & amber gelap #9A5B00 di putih (5.43:1 AA).",
            en: "Proposed v2 (documented in FigJam): #2F2F2C ink on #F2B50B (7.28:1 AAA) & dark amber #9A5B00 on white (5.43:1 AA).",
          },
        },
        {
          id: "TBA2",
          linkedProblem: "TA-02 & TA-03",
          title: {
            id: "Flow Admin & Pencegahan Hapus Data",
            en: "Admin Flow Entry & Preventive Delete Confirmation",
          },
          before: {
            id: "Kondisi saat ini (v1): 0 flow starting point di Admin & langsung pop-up sukses hapus tanpa konfirmasi.",
            en: "Current file (v1): 0 Admin flow starts & success pop-up without a visible pre-delete confirmation step.",
          },
          after: {
            id: "Usulan iterasi (v2 di FigJam): tetapkan Flow Admin di Login Admin (4046:559) & tambah modal konfirmasi sebelum hapus.",
            en: "Proposed v2 (documented in FigJam): assign Flow Admin at Login Admin (4046:559) & add explicit delete confirmation modals.",
          },
        },
        {
          id: "TBA3",
          linkedProblem: "TA-04",
          title: {
            id: "Target Sentuh Mobile & Skalabilitas Design System",
            en: "Mobile Touch Targets & Design System Scaling",
          },
          before: {
            id: "Kondisi saat ini (v1): aksi Salin & kontrol kecil < 44pt, hanya 1 Figma Variable lintas 194 komponen/set.",
            en: "Current file (v1): Copy & small controls < 44pt, and only 1 Figma Variable across 194 components/sets.",
          },
          after: {
            id: "Usulan iterasi (v2 di FigJam): perluas hit-area ≥ 44×44pt + toast tersalin & bangun token warna/spacing inti.",
            en: "Proposed v2 (documented in FigJam): expand hit-areas to ≥ 44×44pt + copy toast & build core color/spacing tokens.",
          },
        },
      ],
      testingStatus: {
        id: "Siap Diuji",
        en: "Ready to Test",
      },
      testingNote: {
        id: "5 skenario tugas UT (T1–T3 Store, T4–T5 Admin) telah disiapkan di FigJam baru bersama tabel analisis template kosong (P1–P3) dan 2 baris [Contoh]. Belum ada klaim skor partisipan nyata.",
        en: "5 UT task scenarios (T1–T3 Store, T4–T5 Admin) are prepared in the new FigJam board with blank P1–P3 analysis rows and 2 [Example] rows. No fabricated participant scores are reported.",
      },
      utTasks: [
        {
          id: "T1",
          scenario: {
            id: "[Store] Cari sembako harian di kategori lalu tambahkan ke keranjang belanja.",
            en: "[Store] Browse daily groceries by category and add an item to the cart.",
          },
          startPoint: { id: "HOME (13:42)", en: "HOME (13:42)" },
          successCriteria: {
            id: "Menemukan produk, membuka detail, lalu berhasil tambah ke keranjang.",
            en: "Finds product, opens detail, and adds it to the cart.",
          },
          followUpQuestion: {
            id: "Seberapa cepat produk harian ditemukan?",
            en: "How quickly did you find daily essentials?",
          },
        },
        {
          id: "T2",
          scenario: {
            id: "[Store] Terapkan voucher, isi catatan pengiriman, lalu selesaikan checkout via QRIS.",
            en: "[Store] Apply a voucher, add delivery notes, and complete QRIS checkout.",
          },
          startPoint: { id: "KERANJANG (79:14424)", en: "Cart (79:14424)" },
          successCriteria: {
            id: "Memilih QRIS, menyalin kode bila perlu, hingga pop-up berhasil.",
            en: "Selects QRIS, copies code if needed, and reaches order confirmation.",
          },
          followUpQuestion: {
            id: "Apakah tombol aksi (termasuk Salin) mudah ditekan?",
            en: "Were action buttons (including Copy) easy to tap?",
          },
        },
        {
          id: "T3",
          scenario: {
            id: "[Store] Cek status pesanan terbaru dan temukan Daftar Alamat di Profil.",
            en: "[Store] Check recent order status and locate Saved Addresses under Profile.",
          },
          startPoint: { id: "RIWAYAT PESANAN (85:642)", en: "Order History (85:642)" },
          successCriteria: {
            id: "Memahami tab Dikemas/Dikirim/Selesai & menemukan menu Daftar Alamat.",
            en: "Understands status tabs and locates Saved Addresses.",
          },
          followUpQuestion: {
            id: "Informasi status apa yang paling Anda cari?",
            en: "What status detail matters most to you?",
          },
        },
        {
          id: "T4",
          scenario: {
            id: "[Admin] Tambahkan produk baru lengkap dengan stok, harga beli/jual, dan simpan.",
            en: "[Admin] Add a new product with stock and buy/sell prices, then save.",
          },
          startPoint: { id: "Dashboard (4046:595)", en: "Dashboard (4046:595)" },
          successCriteria: {
            id: "Membuka Produk → Tambah Produk, mengisi field wajib, dan melihat konfirmasi.",
            en: "Opens Product → Add Product, fills required fields, sees confirmation.",
          },
          followUpQuestion: {
            id: "Apakah alur tambah & simpan produk terasa jelas?",
            en: "Was the add-and-save product flow clear?",
          },
        },
        {
          id: "T5",
          scenario: {
            id: "[Admin] Periksa rincian pesanan, ubah status pesanan, lalu unduh Laporan Penjualan.",
            en: "[Admin] Review an order detail, update its status, and export the Sales Report.",
          },
          startPoint: { id: "Pesanan (4046:1238)", en: "Orders (4046:1238)" },
          successCriteria: {
            id: "Membuka Rincian Pesanan, memperbarui status, lalu mengunduh laporan.",
            en: "Opens order detail, updates status, and triggers report export.",
          },
          followUpQuestion: {
            id: "Ada label header atau menu yang membingungkan?",
            en: "Were any header actions or labels confusing?",
          },
        },
      ],
      analysisRows: [
        {
          task: "T2",
          participant: { id: "[Contoh] Sampel A", en: "[Example] Sample A" },
          worked: {
            id: "[Contoh] Lancar memilih metode bayar QRIS.",
            en: "[Example] Easily selected QRIS payment method.",
          },
          didntWork: {
            id: "[Contoh] Kesulitan mengetuk tombol Salin dengan satu tangan.",
            en: "[Example] Struggled tapping the Copy button one-handed.",
          },
          insight: {
            id: "[Contoh] Naikkan area sentuh tombol Salin minimal 44pt & beri toast feedback.",
            en: "[Example] Expand Copy button target to 44pt+ with toast feedback.",
          },
          priority: "P1",
          isExample: true,
        },
        {
          task: "T5",
          participant: { id: "[Contoh] Sampel B", en: "[Example] Sample B" },
          worked: {
            id: "[Contoh] Cepat menemukan tabel Laporan Penjualan & unduh.",
            en: "[Example] Quickly located Sales Report table and export.",
          },
          didntWork: {
            id: "[Contoh] Bingung melihat label placeholder menu di dropdown.",
            en: "[Example] Puzzled by placeholder menu labels in dropdown.",
          },
          insight: {
            id: "[Contoh] Ganti label menjadi nyata & buat tombol Tambah Produk kontekstual.",
            en: "[Example] Replace with real labels and keep Add Product contextual.",
          },
          priority: "P0",
          isExample: true,
        },
        {
          task: "T1–T3",
          participant: { id: "P1 (Siap Diuji)", en: "P1 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
        {
          task: "T1–T3",
          participant: { id: "P2 (Siap Diuji)", en: "P2 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
        {
          task: "T4–T5",
          participant: { id: "P3 (Siap Diuji)", en: "P3 (Ready)" },
          worked: { id: "", en: "" },
          didntWork: { id: "", en: "" },
          insight: { id: "", en: "" },
          priority: "—",
        },
      ],
      iterations: [
        {
          id: "TA-01",
          label: { id: "P0 · Usulan v2 (FigJam)", en: "P0 · Proposed v2 (FigJam)" },
          finding: {
            id: "Kontras teks putih di #F2B50B (~1.84:1) & Paint Styles pucat (#7E7E7E / #ACACAC).",
            en: "White text on #F2B50B (~1.84:1) & pale Paint Styles (#7E7E7E / #ACACAC).",
          },
          change: {
            id: "Gunakan teks #2F2F2C di #F2B50B (7.28:1), amber #9A5B00 di putih (5.43:1), gelapkan style pucat.",
            en: "Use #2F2F2C ink on #F2B50B (7.28:1), amber #9A5B00 on white (5.43:1), darken pale styles.",
          },
          expectedImpact: {
            id: "Kontras tombol, KPI, dan status memenuhi WCAG 2.2 AA.",
            en: "CTAs, KPIs, and statuses meet WCAG 2.2 AA contrast.",
          },
          retestPlan: {
            id: "Cek kontras ulang seluruh tombol & KPI Dashboard/Laporan.",
            en: "Re-audit contrast across buttons & Dashboard/Report KPIs.",
          },
        },
        {
          id: "TA-02",
          label: { id: "P0 · Usulan v2 (FigJam)", en: "P0 · Proposed v2 (FigJam)" },
          finding: {
            id: "Halaman Admin (4046:515) belum memiliki Flow Starting Point prototipe.",
            en: "Admin page (4046:515) lacks a prototype Flow Starting Point.",
          },
          change: {
            id: "Tambahkan Flow Admin di Login Admin (4046:559) dan hubungkan tombol Edit Produk ke modal.",
            en: "Add Flow Admin at Login Admin (4046:559) and wire Edit Product buttons to the modal.",
          },
          expectedImpact: {
            id: "Alur admin dapat langsung diuji end-to-end.",
            en: "Admin flows can be launched and tested end-to-end.",
          },
          retestPlan: {
            id: "Uji alur T4 & T5 langsung di mode Present Figma.",
            en: "Test T4 & T5 directly inside Figma Present mode.",
          },
        },
        {
          id: "TA-03",
          label: { id: "P1 · Usulan v2 (FigJam)", en: "P1 · Proposed v2 (FigJam)" },
          finding: {
            id: "Belum tampak dialog konfirmasi pencegahan sebelum hapus produk/pengguna.",
            en: "No visible preventive confirmation dialog before deleting products/users.",
          },
          change: {
            id: "Tambahkan modal konfirmasi eksplisit sebelum pop-up berhasil hapus.",
            en: "Add an explicit confirmation modal before the delete-success pop-up.",
          },
          expectedImpact: {
            id: "Mengurangi risiko salah hapus data penting toko.",
            en: "Reduces risk of accidental deletion of key store data.",
          },
          retestPlan: {
            id: "Uji skenario hapus dengan admin simulasi.",
            en: "Test delete scenario with a simulated store admin.",
          },
        },
        {
          id: "TA-04",
          label: { id: "P1 · Usulan v2 (FigJam)", en: "P1 · Proposed v2 (FigJam)" },
          finding: {
            id: "Ukuran target sentuh aksi Salin & tombol kecil mobile < 44pt.",
            en: "Touch target size for Copy & small mobile buttons < 44pt.",
          },
          change: {
            id: "Perbesar hit-area minimal 44×44pt & tambahkan toast feedback tersalin.",
            en: "Expand hit-areas to at least 44×44pt & add copied toast feedback.",
          },
          expectedImpact: {
            id: "Lebih nyaman ditekan dengan satu tangan saat bayar QRIS.",
            en: "More comfortable one-handed tapping during QRIS payment.",
          },
          retestPlan: {
            id: "Uji T2 pada perangkat mobile nyata satu tangan.",
            en: "Test T2 one-handed on a physical mobile device.",
          },
        },
        {
          id: "TA-05",
          label: { id: "P2 · Usulan v2 (FigJam)", en: "P2 · Proposed v2 (FigJam)" },
          finding: {
            id: "Hanya 1 Figma Variable lintas 194 komponen/set + duplikasi nama & typo.",
            en: "Only 1 Figma Variable across 194 components/sets plus duplicate names & typos.",
          },
          change: {
            id: "Bangun token warna/spacing inti & rapikan nama komponen.",
            en: "Build core color/spacing tokens and clean up component names.",
          },
          expectedImpact: {
            id: "Handoff dan perawatan desain lintas Store & Admin lebih cepat.",
            en: "Faster design handoff and maintenance across Store & Admin.",
          },
          retestPlan: {
            id: "Audit konsistensi Design-Ops lintas Store & Admin.",
            en: "Run a Design-Ops consistency audit across Store & Admin.",
          },
        },
      ],
      challenges: [
        {
          title: {
            id: "Menjaga Keselarasan Dua Sisi Ekosistem (Pelanggan & Admin)",
            en: "Aligning Two Distinct Surfaces (Customer & Admin)",
          },
          detail: {
            id: "Store berfokus pada belanja cepat satu tangan di layar 412×917, sementara Admin menampilkan kepadatan tabel & KPI di layar 1440×1024. Memetakan keduanya di satu FigJam board membantu menjaga konsistensi status pesanan dan bahasa produk.",
            en: "Store focuses on fast one-handed shopping at 412×917, while Admin handles dense tables & KPIs at 1440×1024. Mapping both in one FigJam board keeps order states and terminology aligned.",
          },
        },
        {
          title: {
            id: "Mempertahankan Identitas Kuning Cerah Tetap Ramah Kontras",
            en: "Preserving Bright Yellow Brand Identity With AA Contrast",
          },
          detail: {
            id: "Kuning #F2B50B adalah warna aksen hangat khas Toko Anjani tetapi gagal saat dipasangkan teks putih. Audit di FigJam mengusulkan pasangan #2F2F2C di atas kuning dan amber gelap #9A5B00 di atas putih agar identitas tetap utuh.",
            en: "Yellow #F2B50B defines Toko Anjani's warmth but fails with white text. The FigJam audit recommends #2F2F2C ink on yellow and dark amber #9A5B00 on white to preserve brand recognition.",
          },
        },
      ],
      futureImprovements: {
        id: [
          "Menjalankan UT moderasi nyata (T1–T5) bersama pelanggan toko dan admin untuk mengisi baris P1–P3.",
          "Menerapkan seluruh usulan TA-01 hingga TA-05 langsung ke versi berikutnya dari file Toko Anjani.",
          "Menambahkan detail kurir/estimasi tiba dan empty state yang lebih jelas di Riwayat Pesanan & Kategori.",
        ],
        en: [
          "Run moderated UT sessions (T1–T5) with real shoppers and store admins to populate P1–P3.",
          "Apply proposals TA-01 through TA-05 in the next revision of the Toko Anjani design file.",
          "Add courier details, delivery ETA, and clearer empty states in Order History & Categories.",
        ],
      },
      keyTakeaways: {
        id: [
          "Memetakan audit read-only ke FigJam sebelum mengubah UI menjaga akurasi temuan dan prioritas P0–P2.",
          "Memisahkan alur Store dan Admin secara jelas memudahkan pengujian moderasi sesuai peran pengguna.",
          "Kejujuran riset (memisahkan observasi struktural dari data UT partisipan) memperkuat kredibilitas studi kasus.",
        ],
        en: [
          "Mapping a read-only audit into FigJam before modifying UI keeps findings accurate and clearly prioritized.",
          "Separating Store and Admin journeys makes role-based moderated testing far clearer.",
          "Research honesty (distinguishing structural audits from live UT data) strengthens case-study credibility.",
        ],
      },
    },
  },
];
