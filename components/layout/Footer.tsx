import Link from "next/link";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F9F8F5]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#111827]">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#6B7280]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[#4B5563]">
          <Link
            href="/#karya"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#1F3D2B]"
          >
            Karya
          </Link>
          <Link
            href="/#tentang"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#1F3D2B]"
          >
            Tentang
          </Link>
          <Link
            href="/#kontak"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#1F3D2B]"
          >
            Kontak
          </Link>
          <a
            href={PROFILE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#1F3D2B]"
          >
            WhatsApp
          </a>
          <a
            href={PROFILE.contact.githubUrl}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#1F3D2B]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.contact.instagramUrl}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#1F3D2B]"
          >
            Instagram
          </a>
          <span className="font-mono text-xs text-[#6B7280]">
            © {currentYear} {PROFILE.brandMark}
          </span>
        </div>
      </div>
    </footer>
  );
}
