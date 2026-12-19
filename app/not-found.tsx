import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1F3D2B]">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#111827]">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
        Tautan yang Anda tuju mungkin sudah dipindahkan atau tidak tersedia.
        Silakan kembali ke beranda untuk melihat karya pilihan.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#1F3D2B] px-6 text-base font-semibold text-white transition-colors hover:bg-[#162E20]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </Link>
    </section>
  );
}
