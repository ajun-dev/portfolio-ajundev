"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { HeaderPreferences } from "@/components/ui/HeaderPreferences";

export function Navbar() {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.works, href: "/#karya" },
    { label: t.nav.about, href: "/#tentang" },
    { label: t.nav.contact, href: "/#kontak" },
  ] as const;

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
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-page/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label={t.nav.homeAriaLabel}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg px-1 text-xl font-bold tracking-tight text-ink transition-colors hover:text-brand-text"
        >
          <span>AjunDev</span>
          <span className="text-brand-text">.</span>
        </Link>

        {/* Desktop Navigation + ID/EN + Theme Controls */}
        <nav
          aria-label={t.nav.primaryAriaLabel}
          className="hidden items-center gap-2 md:flex"
        >
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-1 flex items-center gap-2.5 border-l border-border-subtle pl-3">
            <HeaderPreferences />
            <Link
              href="/#kontak"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-brand px-4 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active"
            >
              {t.nav.contactCta}
            </Link>
          </div>
        </nav>

        {/* Mobile Quick Controls + Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <HeaderPreferences compact />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink transition-colors hover:bg-surface-subtle"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label={t.nav.mobileAriaLabel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-surface md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-ink transition-colors hover:bg-surface-subtle"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-lg bg-brand px-5 text-base font-semibold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active"
              >
                {t.nav.contactCta}
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
