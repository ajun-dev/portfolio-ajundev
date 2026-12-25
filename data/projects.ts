import type { UiUxProject } from "@/types/portfolio";

/**
 * Curated UI/UX Design case studies ordered by craft,
 * product depth, prototype fidelity, and human-centered rigor.
 */
export const PROJECTS: readonly UiUxProject[] = [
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
    imageAspect: "16/9",
    links: [
      {
        label: {
          id: "Prototype Store",
          en: "Store Prototype",
        },
        url: "https://www.figma.com/proto/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=4-3&starting-point-node-id=4%3A3&page-id=0%3A1&scaling=scale-down&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "Prototype Admin",
          en: "Admin Prototype",
        },
        url: "https://www.figma.com/proto/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=4046-559&starting-point-node-id=4046%3A559&page-id=4046%3A515&scaling=min-zoom&content-scaling=fixed",
        kind: "prototype",
      },
      {
        label: {
          id: "File Figma",
          en: "Figma File",
        },
        url: "https://www.figma.com/design/tF1hV1nuS6wgjw0eTctiyd/Project-Toko-Anjani?node-id=0-1",
        kind: "figma",
      },
    ],
    caseStudy: {
      disclaimer: {
        id: "Seluruh inventaris layar, alur pengguna, dan perbaikan aksesibilitas bersumber langsung dari file desain Project Toko Anjani (Store, Admin, dan Wireframe). Pengujian pengguna nyata berstatus Siap Diuji — tanpa data partisipan atau metrik rekaan.",
        en: "All screen inventories, user flows, and accessibility remediations are sourced directly from the Project Toko Anjani Figma file (Store, Admin, and Wireframe). Moderated user testing is labeled Ready to Test — no fabricated participant data or metrics.",
      },
      role: {
        id: "UI/UX Designer & Design-Ops QA",
        en: "UI/UX Designer & Design-Ops QA",
      },
      scope: {
        id: "Mobile Store (412×917) & Web Admin (1440×1024)",
        en: "Mobile Store (412×917) & Web Admin (1440×1024)",
      },
      standards: [
        "10 Usability Heuristics",
        "WCAG 2.2 AA",
        "Design System Tokens",
      ],
      figjamUrl: "https://www.figma.com/board/K2aMSfgJs3Z0mHoHRCzoHo",
      figjamLabel: {
        id: "Buka FigJam Board (Riset, Flow & UT Plan)",
        en: "Open FigJam Board (Research, Flow & UT Plan)",
      },
      overviewParagraphs: {
        id: [
          "Toko Anjani dirancang sebagai ekosistem belanja toko kelontong dua sisi: aplikasi Mobile pelanggan (Store) untuk mencari sembako harian, memanfaatkan voucher, dan membayar via COD/transfer/QRIS, serta dashboard Web pengelola (Admin) untuk memantau ringkasan penjualan, mengelola stok produk, memperbarui status pesanan, mengelola pengguna, dan mengunduh laporan.",
          "Melalui audit QA & aksesibilitas independen, proyek ini diperkuat dari sisi kontras WCAG 2.2 AA, keterbacaan ukuran teks mobile, konsistensi data & grafik linear pada dashboard admin, penambahan Flow Admin interaktif, serta dokumentasi riset dan skenario UT di FigJam.",
        ],
        en: [
          "Toko Anjani is designed as a two-sided neighborhood grocery ecosystem: a customer Mobile Store app for daily essentials, vouchers, and COD/transfer/QRIS payments, plus an Admin Web dashboard to monitor sales KPIs, manage product inventory, update order statuses, manage users, and export reports.",
          "Following an independent QA & accessibility audit, the project was strengthened with WCAG 2.2 AA contrast fixes, mobile text legibility upgrades, linear chart axes & math accuracy, an active Admin prototype flow, and a companion FigJam research and UT board.",
        ],
      },
      deliverables: {
        id: [
          "Companion FigJam Board (7 bagian: Masalah nyata, Persona, 2 User Flow Diagram, Sitemap, UT Kit & Iteration Log)",
          "Halaman Store Mobile (412×917) — Flow 1 interaktif (Splash, Login, HOME, Kategori, Detail, Keranjang, Metode Bayar, QRIS, Riwayat, Profil)",
          "Halaman Admin Web (1440×1024) — Flow Admin interaktif (Login, Dashboard, Produk CRUD, Pesanan, Pengguna, Laporan, Bantuan & Pengaturan)",
          "Halaman Wireframe — 27 layar lo-fi (19 Mobile + 8 Web)",
          "24 Local Variables & 6 Text Styles Montserrat",
        ],
        en: [
          "Companion FigJam Board (7 sections: Real audit findings, Personas, 2 User Flow Diagrams, Sitemap, UT Kit & Iteration Log)",
          "Mobile Store (412×917) — Interactive Flow 1 (Splash, Login, HOME, Category, Detail, Cart, Payment Methods, QRIS, Order History, Profile)",
          "Admin Web (1440×1024) — Interactive Flow Admin (Login, Dashboard, Product CRUD, Orders, Users, Reports, Help & Settings)",
          "Wireframe page — 27 lo-fi screens (19 Mobile + 8 Web)",
          "24 Local Variables & 6 Montserrat Text Styles",
        ],
      },
      problems: [
        {
          id: "TA-01",
          rule: "WCAG 2.2 AA 1.4.3 Contrast",
          title: {
            id: "Kontras Accent Color #F2B50B Terlalu Rendah",
            en: "Low Contrast on #F2B50B Accent Elements",
          },
          description: {
            id: "Teks putih di atas tombol kuning #F2B50B dan angka kuning di atas putih hanya memiliki kontras ~1.84:1.",
            en: "White text on #F2B50B yellow buttons and yellow text on white surfaces measured ~1.84:1 contrast.",
          },
          userImpact: {
            id: "Teks tombol dan KPI sulit dibaca terutama di luar ruangan.",
            en: "Button labels and KPI figures are hard to read, especially outdoors.",
          },
          businessImpact: {
            id: "Risiko salah ketuk tombol aksi utama dan kesan kurang profesional.",
            en: "Risk of hesitation on primary CTAs and lower perceived craft.",
          },
        },
        {
          id: "TA-02",
          rule: "WCAG 2.2 AA 1.4.1 & 1.4.3",
          title: {
            id: "Kontras Status Badge Admin & Placeholder Dropdown",
            en: "Low-Contrast Admin Badges & Placeholder Copy",
          },
          description: {
            id: "Keempat status pesanan/akun belum memenuhi rasio ≥ 4.5:1 dan Profile Dropdown masih memuat teks placeholder 'List item'.",
            en: "All four order/account status badges fell under 4.5:1 contrast and Profile Dropdown still displayed 'List item'.",
          },
          userImpact: {
            id: "Admin sulit membedakan status pesanan secara cepat dan bingung pada menu akun.",
            en: "Admins struggle to scan order states quickly and encounter unfinished menu labels.",
          },
          businessImpact: {
            id: "Potensi keterlambatan pemrosesan pesanan pelanggan.",
            en: "Potential slowdowns in fulfilling customer orders.",
          },
        },
        {
          id: "TA-03",
          rule: "Testability & H5 Error Prevention",
          title: {
            id: "Dead Links & Tidak Ada Flow Starting Point Admin",
            en: "Dead Prototype Links & Missing Admin Flow",
          },
          description: {
            id: "Ditemukan 19+ reaksi tanpa tujuan valid (moodboard & tombol Edit Produk belum terhubung) dan halaman Admin belum punya flow starting point.",
            en: "19+ reactions lacked valid destinations (moodboards and Edit Product buttons unlinked) and Admin had no flow start.",
          },
          userImpact: {
            id: "Alur admin tidak dapat diuji end-to-end dalam mode prototipe.",
            en: "Admin workflows could not be walked through end-to-end in prototype mode.",
          },
          businessImpact: {
            id: "Menghambat validasi fitur sebelum masuk tahap pengembangan.",
            en: "Blocks realistic validation prior to engineering handoff.",
          },
        },
        {
          id: "TA-04",
          rule: "Mobile Legibility & WCAG 2.5.8",
          title: {
            id: "Teks < 11px & Target Sentuh Kecil di Store",
            en: "Sub-11px Text & Small Touch Targets in Store",
          },
          description: {
            id: "Terdapat 520+ node teks < 11px di Store (termasuk judul produk 7px di HOME) serta tombol aksi Salin setinggi 31px.",
            en: "520+ text nodes in Store were under 11px (including 7px product titles) and the Copy button measured 31px tall.",
          },
          userImpact: {
            id: "Sulit membaca nama produk dan rawan salah tekan dengan satu tangan.",
            en: "Hard to read product names and prone to mis-taps during one-handed use.",
          },
          businessImpact: {
            id: "Friksi pada alur penemuan produk dan pembayaran QRIS.",
            en: "Friction during product discovery and QRIS checkout.",
          },
        },
      ],
      beforeAfter: [
        {
          id: "TBA1",
          linkedProblem: "TA-01 & TA-02",
          title: {
            id: "Kontras #F2B50B, Badge Admin & Placeholder",
            en: "#F2B50B Contrast, Admin Badges & Menu Copy",
          },
          before: {
            id: "Teks putih di #F2B50B (1.84:1), 4 status badge pucat, dan 'List item' di Profile Dropdown.",
            en: "White text on #F2B50B (1.84:1), pale status badges, and 'List item' placeholder copy.",
          },
          after: {
            id: "Teks #2F2F2C di #F2B50B (7.28:1 AAA), amber gelap #9A5B00 di putih (5.43:1 AA), 4 badge AA + dot indikator, dan 'Keluar' nyata.",
            en: "#2F2F2C ink on #F2B50B (7.28:1 AAA), #9A5B00 on white (5.43:1 AA), 4 AA badges with status dots, and clean 'Keluar' label.",
          },
        },
        {
          id: "TBA2",
          linkedProblem: "TA-03 & TA-06",
          title: {
            id: "Akurasi Data, Sumbu-Y Grafik & Flow Admin",
            en: "Data Accuracy, Linear Chart Axes & Flow Admin",
          },
          before: {
            id: "'RpRp42.500', matematika Indomie Rp1.001.000, sumbu grafik tidak linear, dan 0 flow starting point Admin.",
            en: "'RpRp42.500' typo, Indomie math Rp1,001,000, non-linear chart axis, and 0 Admin flow starts.",
          },
          after: {
            id: "Rp42.500, Indomie 324 × Rp3.500 = Rp1.134.000, KPI Produk Terjual 1.284, sumbu linear 0–12jt, dan Flow Admin aktif + 5 tombol Edit Produk terhubung.",
            en: "Rp42,500, Indomie 324 × Rp3,500 = Rp1,134,000, 1,284 total sold KPI, linear 0–12M axis, active Flow Admin + 5 Edit Product links.",
          },
        },
        {
          id: "TBA3",
          linkedProblem: "TA-04 & TA-05",
          title: {
            id: "Keterbacaan Mobile & Perbaikan Clipping",
            en: "Mobile Legibility & Address Form Clipping",
          },
          before: {
            id: "524 teks < 11px di Store, tombol Salin 31px, dan 'Simpan Sebagai *' terpotong di Ubah/Tambah Alamat.",
            en: "524 sub-11px texts in Store, 31px Copy button, and clipped 'Simpan Sebagai *' field in Address forms.",
          },
          after: {
            id: "0 teks < 11px di Store, judul kartu produk rapi tanpa tumpang tindih, Salin 44px, dan scroll vertikal aktif pada form Alamat.",
            en: "0 sub-11px texts in Store, clean concise product card titles, 44px Copy target, and vertical scrolling enabled on Address forms.",
          },
        },
      ],
      testingStatus: {
        id: "Siap Diuji",
        en: "Ready to Test",
      },
      testingNote: {
        id: "5 skenario tugas UT (T1–T3 Store, T4–T5 Admin) telah disiapkan di FigJam bersama tabel analisis template kosong (P1–P3) dan 2 baris [Contoh]. Belum ada klaim skor partisipan nyata.",
        en: "5 UT task scenarios (T1–T3 Store, T4–T5 Admin) are prepared in FigJam with blank P1–P3 analysis rows and 2 [Example] rows. No fabricated participant scores are reported.",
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
            id: "Menemukan produk, membuka detail, lalu berhasil menambahkan ke keranjang.",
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
            id: "[Store] Terapkan voucher, isi catatan pengiriman, dan selesaikan bayar QRIS.",
            en: "[Store] Apply a voucher, add delivery notes, and complete QRIS payment.",
          },
          startPoint: { id: "KERANJANG (79:14424)", en: "Cart (79:14424)" },
          successCriteria: {
            id: "Memilih QRIS, menyalin kode bila perlu, hingga pop-up order berhasil.",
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
            id: "[Admin] Periksa rincian pesanan, ubah status, lalu unduh Laporan Penjualan.",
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
            id: "[Contoh] Kesulitan mengetuk tombol Salin (sebelumnya 31px) dengan satu tangan.",
            en: "[Example] Struggled tapping the Copy button (previously 31px) one-handed.",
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
            id: "[Contoh] Cepat menemukan menu Laporan Penjualan & tombol ekspor.",
            en: "[Example] Quickly located Sales Report and export controls.",
          },
          didntWork: {
            id: "[Contoh] Heran melihat tombol Tambah Produk & 'List item' di dropdown.",
            en: "[Example] Puzzled by Add Product CTA and 'List item' in profile menu.",
          },
          insight: {
            id: "[Contoh] Bersihkan label menu & jadikan tombol Tambah Produk kontekstual.",
            en: "[Example] Clean menu labels and keep Add Product contextual.",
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
          label: { id: "Selesai · Audit WCAG AA", en: "Done · WCAG AA Audit" },
          finding: {
            id: "Teks putih di tombol #F2B50B (1.84:1) dan 4/4 badge Admin di bawah kontras AA.",
            en: "White text on #F2B50B (1.84:1) and 4/4 Admin badges below AA contrast.",
          },
          change: {
            id: "Ubah teks di #F2B50B ke #2F2F2C (7.28:1), amber di putih ke #9A5B00 (5.43:1), dan terapkan 4 badge AA + dot.",
            en: "Switched text on #F2B50B to #2F2F2C (7.28:1), amber on white to #9A5B00 (5.43:1), and updated 4 AA badges with dots.",
          },
          expectedImpact: {
            id: "Kontras tombol, KPI, dan status jauh lebih nyaman dibaca.",
            en: "Significantly more legible CTAs, KPIs, and order states.",
          },
          retestPlan: {
            id: "Verifikasi lewat audit kontras & uji keterbacaan T2/T5.",
            en: "Verify via contrast audit and T2/T5 readability checks.",
          },
        },
        {
          id: "TA-02",
          label: { id: "Selesai · Data & Prototype", en: "Done · Data & Prototype" },
          finding: {
            id: "Typo RpRp42.500, matematika Indomie Rp1.001.000, sumbu grafik tidak linear, dan 0 flow Admin.",
            en: "RpRp42.500 typo, Indomie Rp1,001,000 math, non-linear axis, and 0 Admin flow starts.",
          },
          change: {
            id: "Koreksi ke Rp42.500, Rp1.134.000, KPI 1.284, sumbu linear 0–12jt, serta aktifkan Flow Admin (4046:559) & 5 link Edit Produk.",
            en: "Corrected to Rp42,500, Rp1,134,000, 1,284 KPI, linear 0–12M axis, active Flow Admin (4046:559), and 5 Edit Product links.",
          },
          expectedImpact: {
            id: "Seluruh alur pelanggan & admin siap diuji langsung di Figma.",
            en: "Both Store and Admin flows are ready for end-to-end prototype testing.",
          },
          retestPlan: {
            id: "Jalankan T4 & T5 di mode Present Figma.",
            en: "Run T4 & T5 directly inside Figma Present mode.",
          },
        },
        {
          id: "TA-03",
          label: { id: "Selesai · Mobile Polish", en: "Done · Mobile Polish" },
          finding: {
            id: "524 teks Store < 11px, tombol Salin 31px, dan label 'Simpan Sebagai *' terpotong.",
            en: "524 Store texts < 11px, 31px Copy button, and clipped 'Simpan Sebagai *' field.",
          },
          change: {
            id: "Naikkan seluruh teks Store ke ≥ 11px, rapikan judul kartu HOME, perbesar Salin ke 44px, dan aktifkan scroll vertikal.",
            en: "Raised all Store text to ≥ 11px, shortened HOME card titles, expanded Copy to 44px, and enabled vertical scrolling.",
          },
          expectedImpact: {
            id: "Pengalaman satu tangan lebih nyaman dan bebas clipping.",
            en: "Better one-handed comfort and zero clipped form fields.",
          },
          retestPlan: {
            id: "Uji T1–T3 di layar ponsel nyata.",
            en: "Test T1–T3 on a physical mobile screen.",
          },
        },
      ],
      challenges: [
        {
          title: {
            id: "Meningkatkan Ukuran Teks Tanpa Merusak Grid Kartu Produk",
            en: "Raising Mobile Text Size Without Breaking Product Cards",
          },
          detail: {
            id: "Menaikkan 520+ teks Store ke minimal 11–12px sempat menyebabkan judul panjang bertabrakan dengan harga. Merapikan judul produk ringkas dan mengatur ulang posisi vertikal menjaga grid tetap rapi dan terbaca.",
            en: "Raising 520+ Store texts to 11–12px initially pushed long titles onto prices. Tightening titles and adjusting vertical spacing restored clean scannability.",
          },
        },
        {
          title: {
            id: "Mempertahankan Identitas Kuning Cerah Tetap WCAG AA",
            en: "Keeping Bright Yellow Brand Identity WCAG AA Compliant",
          },
          detail: {
            id: "Kuning #F2B50B adalah warna aksen khas Toko Anjani tetapi gagal saat dipasangkan teks putih. Memakai teks charcoal #2F2F2C di atas kuning dan amber gelap #9A5B00 di atas putih menjaga identitas sekaligus lulus AA/AAA.",
            en: "Yellow #F2B50B defines Toko Anjani's warmth but fails with white text. Pairing #2F2F2C ink on yellow and dark amber #9A5B00 on white kept brand recognition while passing AA/AAA.",
          },
        },
      ],
      futureImprovements: {
        id: [
          "Menjalankan UT moderasi nyata (T1–T5) bersama pelanggan toko dan admin untuk mengisi baris P1–P3.",
          "Menambahkan dialog konfirmasi pencegahan sebelum hapus produk/pengguna di Admin.",
          "Menghubungkan seluruh komponen lama ke koleksi Local Variables baru untuk dukungan Dark Mode.",
        ],
        en: [
          "Run moderated UT sessions (T1–T5) with real shoppers and store admins to populate P1–P3.",
          "Add explicit confirmation dialogs before deleting products/users in Admin.",
          "Bind remaining legacy components to the new Local Variables collection for Dark Mode support.",
        ],
      },
      keyTakeaways: {
        id: [
          "Audit kontras & ukuran teks nyata di tahap akhir langsung mengangkat kualitas UX tanpa mengubah struktur fitur inti.",
          "Memisahkan prototipe Flow Store dan Flow Admin memudahkan pengujian moderasi sesuai peran pengguna.",
          "Integritas data tabel & grafik admin (Rp, perkalian, sumbu linear) krusial bagi kepercayaan pemilik bisnis.",
        ],
        en: [
          "Late-stage contrast and legibility audits dramatically lift UX quality without altering core features.",
          "Splitting Store and Admin prototype flows makes role-based moderated testing effortless.",
          "Accurate numbers and linear chart axes directly protect business-owner trust.",
        ],
      },
    },
  },
];
