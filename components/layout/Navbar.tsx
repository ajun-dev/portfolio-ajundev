"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface NavItem {
  readonly label: string;
  readonly href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Karya", href: "/#karya" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Kontak", href: "/#kontak" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FAFAFA]/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label={`${PROFILE.brandMark} (${PROFILE.fullName}) — Kembali ke beranda`}
          className="inline-flex min-h-[44px] items-center rounded-lg px-1 text-xl font-bold tracking-tight text-[#111827] transition-colors hover:text-[#1F3D2B]"
        >
          <span>AjunDev</span>
          <span className="text-[#1F3D2B]">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-2 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-4 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] active:bg-[#E5E7EB]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-2 pl-2 border-l border-[#E5E7EB]">
            <Link
              href="/#kontak"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1F3D2B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116]"
            >
              Hubungi Saya
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button (44x44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F3F4F6] active:bg-[#E5E7EB] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E5E7EB] bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#111827] transition-colors hover:bg-[#F3F4F6] active:bg-[#E5E7EB]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1F3D2B] px-5 text-base font-semibold text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116]"
              >
                Hubungi Saya
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
