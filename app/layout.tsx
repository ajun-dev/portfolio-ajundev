import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/profile";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { ThemeProvider } from "@/lib/theme/ThemeProvider";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { SkipLink } from "@/components/ui/SkipLink";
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
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "dEJMxnh-6QpTNwIcrwBKL-NrqEYN_a2SkPYXbsGXp0M",
  },
  title: {
    default: `${PROFILE.fullName} (AjunDev), ${PROFILE.role}`,
    template: `%s | ${PROFILE.fullName} (AjunDev)`,
  },
  description:
    "Portofolio Arjuna Dwi Wijaksono (AjunDev), UI/UX Designer & Frontend Developer dari Sukabumi, Jawa Barat. Berisi 10 aplikasi web live (LajuData, KarsaCV, HuniNusa, Lintas Web, AlurKerja, NusaLoka, ClearLedger, RuangSeduh, BilasRapi, JelajahDunia) dan 5 studi kasus UI/UX Figma (Lintas, Teduh, MedikaLoka, Sena, Toko Anjani).",
  applicationName: "AjunDev Portfolio",
  authors: [
    {
      name: PROFILE.fullName,
      url: "https://portfolio-ajundev.vercel.app",
    },
  ],
  creator: PROFILE.fullName,
  publisher: "AjunDev",
  category: "Portfolio",
  keywords: [
    "Arjuna Dwi Wijaksono",
    "AjunDev",
    "AjunDev Portfolio",
    "Portofolio Arjuna Dwi Wijaksono",
    "UI/UX Designer Indonesia",
    "Frontend Developer Indonesia",
    "UI/UX Designer Sukabumi",
    "Frontend Developer Sukabumi",
    "Design System Figma",
    "Next.js Developer Indonesia",
    "React TypeScript Developer",
    "Tailwind CSS",
    "LajuData",
    "KarsaCV",
    "HuniNusa",
    "Lintas Web",
    "AlurKerja",
    "NusaLoka",
    "ClearLedger",
    "RuangSeduh",
    "BilasRapi",
    "JelajahDunia",
    "Lintas",
    "Teduh",
    "MedikaLoka",
    "Sena",
    "Toko Anjani",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${PROFILE.fullName} (AjunDev), ${PROFILE.role}`,
    description:
      "Portofolio Arjuna Dwi Wijaksono (AjunDev). Merancang dan membangun tampilan web yang rapi, responsif, dan nyaman dipakai, dengan 10 aplikasi web live dan 5 studi kasus UI/UX Figma.",
    url: "https://portfolio-ajundev.vercel.app",
    siteName: "AjunDev, Arjuna Dwi Wijaksono",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} (AjunDev), ${PROFILE.role}`,
    description:
      "Portofolio Arjuna Dwi Wijaksono (AjunDev), berisi 10 aplikasi web live di Vercel dan 5 studi kasus UI/UX Figma.",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-page text-ink antialiased">
        <LanguageProvider>
          <ThemeProvider>
            <SkipLink />
            <MotionProvider>
              <Navbar />
              <main id="konten-utama" className="flex-1">
                {children}
              </main>
              <Footer />
            </MotionProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
