import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/profile";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ajundev.vercel.app"),
  title: {
    default: `${PROFILE.fullName} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Portofolio Arjuna Dwi Wijaksono, UI/UX Designer & Frontend Developer berbasis di Sukabumi, Jawa Barat. Menampilkan 4 aplikasi web live (BilasRapi, ClearLedger, JelajahDunia, RuangSeduh) serta studi kasus UI/UX Toko Anjani dan Sena.",
  keywords: [
    "Arjuna Dwi Wijaksono",
    "AjunDev",
    "UI/UX Designer",
    "Frontend Developer",
    "Portofolio Frontend",
    "Portofolio UI/UX",
    "Design System",
    "Next.js",
    "React",
    "TypeScript",
    "Sukabumi",
  ],
  openGraph: {
    title: `${PROFILE.fullName} — ${PROFILE.role}`,
    description:
      "Merancang UI yang jernih, membangunnya jadi web yang cepat. 4 aplikasi web produksi + 2 studi kasus UI/UX Figma.",
    url: "https://portfolio-ajundev.vercel.app",
    siteName: "AjunDev Portfolio",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — ${PROFILE.role}`,
    description:
      "UI/UX Designer & Frontend Developer — 4 aplikasi web produksi di Vercel dan 2 studi kasus UI/UX Figma.",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111827] antialiased">
        <a href="#konten-utama" className="skip-link">
          Lewati ke konten utama
        </a>
        <MotionProvider>
          <Navbar />
          <main id="konten-utama" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
