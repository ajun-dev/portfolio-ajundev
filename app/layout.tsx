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
    "Portofolio UI/UX Design Arjuna Dwi Wijaksono (AjunDev) dari Sukabumi, Jawa Barat. Berisi studi kasus UI/UX di Figma lengkap dengan alur pengguna, wireframe, design system, dan prototipe interaktif.",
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
    "UI/UX Designer Sukabumi",
    "Product Designer Indonesia",
    "Design System Figma",
    "Figma Variables",
    "DJP Online",
    "Coretax",
    "Access by KAI",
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
      "Portofolio UI/UX Design Arjuna Dwi Wijaksono (AjunDev). Merancang alur pengguna, wireframe, design system, dan prototipe interaktif di Figma.",
    url: "https://portfolio-ajundev.vercel.app",
    siteName: "AjunDev, Arjuna Dwi Wijaksono",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} (AjunDev), ${PROFILE.role}`,
    description:
      "Portofolio UI/UX Design Arjuna Dwi Wijaksono (AjunDev), berisi studi kasus UI/UX Figma lengkap dengan wireframe dan prototipe interaktif.",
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
