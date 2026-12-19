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
  title: {
    default: `${PROFILE.fullName} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Portofolio pribadi Arjuna Dwi Wijaksono, UI/UX Designer & Frontend Developer berbasis di Sukabumi, Jawa Barat. Menampilkan studi kasus Toko Anjani dan Sena serta pengembangan antarmuka web modern.",
  keywords: [
    "Arjuna Dwi Wijaksono",
    "UI/UX Designer",
    "Frontend Developer",
    "Portofolio UI/UX",
    "Design System",
    "Next.js",
    "React",
    "Sukabumi",
    "Toko Anjani",
    "Sena",
  ],
  openGraph: {
    title: `${PROFILE.fullName} — ${PROFILE.role}`,
    description:
      "Merancang antarmuka digital yang bersih, fungsional, dan membangunnya menjadi kode frontend web yang presisi.",
    locale: "id_ID",
    type: "website",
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
