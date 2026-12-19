"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = "idle" | "submitting" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [preparedMailto, setPreparedMailto] = useState<string>("");
  const [preparedWhatsapp, setPreparedWhatsapp] = useState<string>("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const cleanName = sanitizeText(values.name);
    const cleanEmail = sanitizeText(values.email);
    const cleanMessage = sanitizeText(values.message);

    if (cleanName.length < 2) {
      nextErrors.name = "Masukkan nama lengkap Anda (minimal 2 karakter).";
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      nextErrors.email = "Masukkan alamat email yang valid.";
    }
    if (cleanMessage.length < 10) {
      nextErrors.message =
        "Tuliskan rincian singkat kebutuhan atau kolaborasi (minimal 10 karakter).";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    const cleanName = sanitizeText(formState.name);
    const cleanEmail = sanitizeText(formState.email);
    const cleanMessage = sanitizeText(formState.message);

    const subject = encodeURIComponent(
      `Kolaborasi UI/UX & Frontend dari ${cleanName}`
    );
    const plainBody = `Halo Arjuna,\n\nNama: ${cleanName}\nEmail: ${cleanEmail}\n\nPesan:\n${cleanMessage}\n`;
    const body = encodeURIComponent(plainBody);

    setPreparedMailto(`mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`);
    setPreparedWhatsapp(`https://wa.me/6285174304536?text=${body}`);

    window.setTimeout(() => {
      setStatus("success");
    }, 350);
  };

  const handleResetForm = () => {
    setFormState({ name: "", email: "", message: "" });
    setErrors({});
    setStatus("idle");
    setPreparedMailto("");
    setPreparedWhatsapp("");
  };

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="kontak-heading"
          indexLabel="03 / Contact"
          title={PROFILE.contact.heading}
          description={PROFILE.contact.description}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <FadeInUp className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                Direct Channels
              </p>

              <div className="mt-5 space-y-3">
                {/* Primary WhatsApp Action */}
                <a
                  href={PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hubungi Arjuna Dwi Wijaksono via WhatsApp (buka di tab baru)"
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl bg-[#1F3D2B] px-5 py-3.5 text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <WhatsAppIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="truncate text-sm font-semibold sm:text-base">
                      WhatsApp · {PROFILE.contact.whatsappDisplay}
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                {/* Direct Email Action */}
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl border border-[#D1D5DB] bg-white px-5 py-3 text-[#111827] transition-colors hover:border-[#1F3D2B] hover:bg-[#EDF4F0]/50 hover:text-[#1F3D2B]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#1F3D2B]" aria-hidden="true" />
                    <span className="truncate text-sm font-semibold sm:text-base">
                      {PROFILE.contact.email}
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#6B7280]" aria-hidden="true" />
                </a>

                {/* Copy Email Button with Success Feedback */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email Arjuna"
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                    copied
                      ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
                      : "border-[#E5E7EB] bg-[#FAFAFA] text-[#111827] hover:border-[#D1D5DB] hover:bg-[#F3F4F6] active:bg-[#E5E7EB]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {copied ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#4B5563]" aria-hidden="true" />
                    )}
                    <span>
                      {copied
                        ? "Alamat email berhasil disalin"
                        : "Salin Alamat Email"}
                    </span>
                  </span>
                  <span className="font-mono text-xs">
                    {copied ? "Tersalin" : "Salin"}
                  </span>
                </button>
              </div>

              {/* Social Buttons */}
              <div className="mt-6 border-t border-[#E5E7EB] pt-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#6B7280]">
                  Social &amp; Code
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.contact.instagramUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Kunjungi profil Instagram Arjuna Dwi Wijaksono (buka di tab baru)"
                    className="inline-flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1F3D2B] hover:bg-[#EDF4F0]/50 hover:text-[#1F3D2B]"
                  >
                    <span className="flex items-center gap-2.5">
                      <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{PROFILE.contact.instagramLabel}</span>
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[#6B7280]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Kunjungi profil GitHub Arjuna Dwi Wijaksono (buka di tab baru)"
                    className="inline-flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#1F3D2B] hover:bg-[#EDF4F0]/50 hover:text-[#1F3D2B]"
                  >
                    <span className="flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{PROFILE.contact.githubLabel}</span>
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[#6B7280]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* Collaboration Form with Full Semantic States */}
          <FadeInUp delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                Quick Inquiry
              </p>

              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 space-y-5 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-[#111827]">
                        Draf pesan Anda telah siap dikirim
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#374151]">
                        Pilih kirim langsung lewat WhatsApp atau aplikasi email
                        Anda dengan isi pesan yang sudah terisi otomatis.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1F3D2B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#162E20]"
                    >
                      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim via WhatsApp</span>
                    </a>
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F3D2B] bg-white px-5 text-sm font-semibold text-[#1F3D2B] transition-colors hover:bg-[#EDF4F0]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D1D5DB] bg-white px-5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F3F4F6]"
                    >
                      Tulis Pesan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name Field */}
                    <div>
                      <label
                        htmlFor="kontak-nama"
                        className="mb-1.5 block text-sm font-semibold text-[#111827]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="kontak-nama"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        value={formState.name}
                        onChange={(event) => {
                          setFormState((prev) => ({
                            ...prev,
                            name: event.target.value,
                          }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "kontak-nama-error" : undefined
                        }
                        placeholder="Contoh: Raka Pratama"
                        className={`min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-base text-[#111827] placeholder:text-[#6B7280] transition-colors ${
                          errors.name
                            ? "border-[#B91C1C] bg-[#FEF2F2]/40"
                            : "border-[#D1D5DB] hover:border-[#9CA3AF] focus:border-[#1F3D2B]"
                        }`}
                      />
                      {errors.name ? (
                        <p
                          id="kontak-nama-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="kontak-email"
                        className="mb-1.5 block text-sm font-semibold text-[#111827]"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="kontak-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={120}
                        value={formState.email}
                        onChange={(event) => {
                          setFormState((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "kontak-email-error" : undefined
                        }
                        placeholder="nama@perusahaan.com"
                        className={`min-h-[44px] w-full rounded-lg border bg-white px-3.5 text-base text-[#111827] placeholder:text-[#6B7280] transition-colors ${
                          errors.email
                            ? "border-[#B91C1C] bg-[#FEF2F2]/40"
                            : "border-[#D1D5DB] hover:border-[#9CA3AF] focus:border-[#1F3D2B]"
                        }`}
                      />
                      {errors.email ? (
                        <p
                          id="kontak-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="kontak-pesan"
                      className="mb-1.5 block text-sm font-semibold text-[#111827]"
                    >
                      Ringkasan Kebutuhan atau Proyek
                    </label>
                    <textarea
                      id="kontak-pesan"
                      name="message"
                      rows={4}
                      maxLength={1000}
                      value={formState.message}
                      onChange={(event) => {
                        setFormState((prev) => ({
                          ...prev,
                          message: event.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "kontak-pesan-error" : undefined
                      }
                      placeholder="Ceritakan singkat produk, linimasa, atau ruang lingkup UI/UX maupun frontend yang ingin dibangun..."
                      className={`w-full rounded-lg border bg-white p-3.5 text-base text-[#111827] placeholder:text-[#6B7280] transition-colors ${
                        errors.message
                          ? "border-[#B91C1C] bg-[#FEF2F2]/40"
                          : "border-[#D1D5DB] hover:border-[#9CA3AF] focus:border-[#1F3D2B]"
                      }`}
                    />
                    {errors.message ? (
                      <p
                        id="kontak-pesan-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="font-mono text-xs text-[#6B7280]">
                      Estimasi balasan: 1×24 jam kerja
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      aria-busy={status === "submitting"}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1F3D2B] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#162E20] active:bg-[#0F2116] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Menyiapkan Pesan...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Kirim Pesan</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
