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
import { useLanguage } from "@/lib/i18n/LanguageProvider";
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
  const { t, pick } = useLanguage();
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
      nextErrors.name = t.contact.errName;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      nextErrors.email = t.contact.errEmail;
    }
    if (cleanMessage.length < 10) {
      nextErrors.message = t.contact.errMessage;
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
      `${t.contact.draftSubjectPrefix} ${cleanName}`,
    );
    const plainBody = `${t.contact.draftGreeting}\n\n${t.contact.draftNameField}: ${cleanName}\n${t.contact.draftEmailField}: ${cleanEmail}\n\n${t.contact.draftMessageField}:\n${cleanMessage}\n`;
    const body = encodeURIComponent(plainBody);

    setPreparedMailto(
      `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`,
    );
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
      className="bg-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="kontak-heading"
          indexLabel={t.contact.indexLabel}
          title={pick(PROFILE.contact.heading)}
          description={pick(PROFILE.contact.description)}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <FadeInUp className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                {t.contact.directChannelsEyebrow}
              </p>

              <div className="mt-5 space-y-3">
                {/* Primary WhatsApp Action */}
                <a
                  href={pick(PROFILE.contact.whatsappUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contact.whatsappAriaLabel}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl bg-brand px-5 py-3.5 text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active"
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
                  className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl border border-border-strong bg-surface px-5 py-3 text-ink transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-5 w-5 shrink-0 text-brand-text"
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-semibold sm:text-base">
                      {PROFILE.contact.email}
                    </span>
                  </span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                </a>

                {/* Copy Email Button with Success Feedback */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t.contact.copyEmailAriaLabel}
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                    copied
                      ? "border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]"
                      : "border-border-subtle bg-page text-ink hover:border-border-strong hover:bg-surface-subtle"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {copied ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy
                        className="h-4 w-4 text-ink-secondary"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {copied
                        ? t.contact.copiedEmailLabel
                        : t.contact.copyEmailLabel}
                    </span>
                  </span>
                  <span className="font-mono text-xs">
                    {copied ? t.contact.copiedShort : t.contact.copyShort}
                  </span>
                </button>
              </div>

              {/* Social Buttons */}
              <div className="mt-6 border-t border-border-subtle pt-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {t.contact.socialHeading}
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.contact.instagramUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={t.contact.instagramAriaLabel}
                    className="inline-flex min-h-[48px] items-center justify-between rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
                  >
                    <span className="flex items-center gap-2.5">
                      <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{PROFILE.contact.instagramLabel}</span>
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-ink-muted"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={t.contact.githubAriaLabel}
                    className="inline-flex min-h-[48px] items-center justify-between rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-border hover:bg-brand-subtle hover:text-brand-text"
                  >
                    <span className="flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{PROFILE.contact.githubLabel}</span>
                    </span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-ink-muted"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* Collaboration Form with Full Semantic States */}
          <FadeInUp delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                {t.contact.formEyebrow}
              </p>

              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 space-y-5 rounded-xl border border-[var(--color-success-border)] bg-[var(--color-success-bg)] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-ink">
                        {t.contact.draftReadyTitle}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {t.contact.draftReadyDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover"
                    >
                      <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.sendViaWhatsapp}</span>
                    </a>
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-brand-border bg-surface px-5 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-subtle"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.sendViaEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-border-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
                    >
                      {t.contact.writeNewMessage}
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
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        {t.contact.nameLabel}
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
                        placeholder={t.contact.namePlaceholder}
                        className={`min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-base text-ink placeholder:text-ink-muted transition-colors ${
                          errors.name
                            ? "border-[var(--color-error)] bg-[var(--color-error-bg)]"
                            : "border-border-strong hover:border-ink-muted focus:border-brand-text"
                        }`}
                      />
                      {errors.name ? (
                        <p
                          id="kontak-nama-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-error)]"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.name}</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="kontak-email"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        {t.contact.emailLabel}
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
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "kontak-email-error" : undefined
                        }
                        placeholder={t.contact.emailPlaceholder}
                        className={`min-h-[44px] w-full rounded-lg border bg-page px-3.5 text-base text-ink placeholder:text-ink-muted transition-colors ${
                          errors.email
                            ? "border-[var(--color-error)] bg-[var(--color-error-bg)]"
                            : "border-border-strong hover:border-ink-muted focus:border-brand-text"
                        }`}
                      />
                      {errors.email ? (
                        <p
                          id="kontak-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-error)]"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.email}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="kontak-pesan"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      {t.contact.messageLabel}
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
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "kontak-pesan-error" : undefined
                      }
                      placeholder={t.contact.messagePlaceholder}
                      className={`w-full rounded-lg border bg-page p-3.5 text-base text-ink placeholder:text-ink-muted transition-colors ${
                        errors.message
                          ? "border-[var(--color-error)] bg-[var(--color-error-bg)]"
                          : "border-border-strong hover:border-ink-muted focus:border-brand-text"
                      }`}
                    />
                    {errors.message ? (
                      <p
                        id="kontak-pesan-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-error)]"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.message}</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="font-mono text-xs text-ink-muted">
                      {t.contact.responseTimeNote}
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      aria-busy={status === "submitting"}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-base font-semibold text-on-brand transition-colors hover:bg-brand-hover active:bg-brand-active disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{t.contact.submittingLabel}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>{t.contact.submitLabel}</span>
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
