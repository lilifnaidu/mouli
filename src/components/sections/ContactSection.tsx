"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  ImagePlus,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import { buildSmsUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  serviceType: string;
  description: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  serviceType?: string;
  description?: string;
  image?: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  location: "",
  serviceType: "",
  description: "",
};

export function ContactSection({
  defaultService = "",
  compactHeader = false,
}: {
  defaultService?: string;
  compactHeader?: boolean;
}) {
  const [form, setForm] = useState<FormState>({
    ...initialForm,
    serviceType: defaultService,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim() || digits.length < 7) {
      next.phone = "Please provide a valid phone or WhatsApp number.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) {
      next.location = "Please share your property area or city.";
    }
    if (!form.serviceType) {
      next.serviceType = "Please choose the type of landscaping service.";
    }
    if (!form.description.trim() || form.description.trim().length < 12) {
      next.description =
        "Please describe your space and requirements (at least 12 characters).";
    }
    return next;
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        image: "Please upload an image file (JPG, PNG, or WebP).",
      }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: "Please choose an image smaller than 5 MB.",
      }));
      return;
    }

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }

    setErrors((prev) => ({ ...prev, image: undefined }));
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
  };

  const clearImage = () => {
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setImageFile(null);
    setImagePreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedSummary(null);
      return;
    }

    const lines = [
      `Garden Consultation Inquiry — ${siteConfig.name}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Location: ${form.location.trim()}`,
      `Service Needed: ${form.serviceType}`,
      `Requirements: ${form.description.trim()}`,
      imageFile
        ? `Attached Site Photo Selected: ${imageFile.name} (please attach directly in WhatsApp or email)`
        : null,
    ].filter(Boolean);

    setPreparedSummary(lines.join("\n"));
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    preparedSummary ??
      `Hello ${siteConfig.name}, I would like to request a free landscaping consultation.`
  );

  const directSmsUrl = buildSmsUrl(
    preparedSummary ??
      `Hello ${siteConfig.name}, I would like to request a free landscaping consultation.`
  );

  const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Consultation Request: ${form.serviceType || "Landscaping Inquiry"}`
  )}&body=${encodeURIComponent(preparedSummary ?? "")}`;

  return (
    <section
      id="contact"
      className="relative bg-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {!compactHeader && (
          <SectionHeading
            eyebrow="Contact & Consultation"
            title="Let's Bring Your Garden to Life."
            description="Share details about your apartment complex, residential yard, or commercial property. We'll help you plan a practical, lasting landscape."
          />
        )}

        <div className={`${compactHeader ? "" : "mt-14"} grid gap-10 lg:grid-cols-12`}>
          {/* Left Info & WhatsApp Column */}
          <Reveal className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-forest/12 bg-forest p-7 text-cream shadow-xl sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
                Direct Conversation
              </p>
              <h3 className="mt-3 font-serif text-2xl text-white sm:text-3xl">
                Prefer a Quick Chat on WhatsApp?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Send photos of your courtyard, balcony, or community space
                directly over WhatsApp to start an informal walkthrough
                conversation.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.name}, I would like to discuss landscaping services for my space.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4 text-botanical" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-cream transition-colors hover:bg-white/20"
                  >
                    <Phone className="h-3.5 w-3.5 text-sage" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildSmsUrl(
                      `Hello ${siteConfig.name}, I would like to discuss landscaping services for my space.`
                    )}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-cream transition-colors hover:bg-white/20"
                  >
                    <Send className="h-3.5 w-3.5 text-sage" />
                    <span>Send SMS</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-7 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-sage/90">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      className="text-cream hover:text-white"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-sage/90">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all text-cream hover:text-white"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-sage/90">
                      Location &amp; Service Areas
                    </p>
                    <p className="text-cream/90">{siteConfig.address}</p>
                    <p className="mt-1 text-xs text-cream/70">
                      {siteConfig.serviceRegion}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-sage/90">
                      Consultation Hours
                    </p>
                    <p className="text-cream/90">{siteConfig.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {siteConfig.isPlaceholderContact && (
              <div className="rounded-2xl border border-earth/25 bg-white/80 p-4 text-xs leading-relaxed text-muted">
                <strong className="text-forest">Configuration Note:</strong>{" "}
                Business phone, WhatsApp number, email, and address are editable
                placeholders defined in{" "}
                <code className="font-mono text-forest">
                  src/config/site.ts
                </code>
                .
              </div>
            )}
          </Reveal>

          {/* Right Consultation Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-forest/10 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(18,59,42,0.18)] sm:p-9">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name)
                          setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      className={`w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-botanical/35 ${
                        errors.name ? "border-red-500" : "border-forest/15"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone)
                          setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 98765 43210"
                      className={`w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-botanical/35 ${
                        errors.phone ? "border-red-500" : "border-forest/15"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email)
                          setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-botanical/35 ${
                        errors.email ? "border-red-500" : "border-forest/15"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                    >
                      Location / Community *
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => {
                        setForm({ ...form, location: e.target.value });
                        if (errors.location)
                          setErrors({ ...errors, location: undefined });
                      }}
                      placeholder="Neighborhood, apartment, or city"
                      className={`w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-botanical/35 ${
                        errors.location ? "border-red-500" : "border-forest/15"
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    Type of Service *
                  </label>
                  <select
                    id="contact-service"
                    value={form.serviceType}
                    onChange={(e) => {
                      setForm({ ...form, serviceType: e.target.value });
                      if (errors.serviceType)
                        setErrors({ ...errors, serviceType: undefined });
                    }}
                    className={`w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-botanical/35 ${
                      errors.serviceType ? "border-red-500" : "border-forest/15"
                    }`}
                  >
                    <option value="">Select a landscaping service...</option>
                    {servicesData.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Multiple Services / Custom Requirement">
                      Multiple Services / Custom Requirement
                    </option>
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.serviceType}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    Description of Requirements *
                  </label>
                  <textarea
                    id="contact-description"
                    rows={4}
                    value={form.description}
                    onChange={(e) => {
                      setForm({ ...form, description: e.target.value });
                      if (errors.description)
                        setErrors({ ...errors, description: undefined });
                    }}
                    placeholder="Tell us about your garden size, current condition, sunlight exposure, or maintenance goals..."
                    className={`w-full resize-y rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-botanical/35 ${
                      errors.description ? "border-red-500" : "border-forest/15"
                    }`}
                  />
                  {errors.description && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                {/* Optional Site Photo Upload */}
                <div>
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    Site Photo (Optional)
                  </span>
                  <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-forest/20 bg-cream/35 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-botanical shadow-xs">
                        <ImagePlus className="h-5 w-5" />
                      </span>
                      <div className="text-xs">
                        <p className="font-medium text-forest">
                          {imageFile
                            ? imageFile.name
                            : "Attach a photo of your garden or outdoor area"}
                        </p>
                        <p className="text-muted">
                          JPG, PNG, or WebP up to 5 MB (previewed locally)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                        id="contact-photo"
                      />
                      <label
                        htmlFor="contact-photo"
                        className="cursor-pointer rounded-full border border-forest/20 bg-white px-4 py-2 text-xs font-medium text-forest transition-colors hover:bg-forest hover:text-cream"
                      >
                        {imageFile ? "Change Photo" : "Choose Image"}
                      </label>
                      {imageFile && (
                        <button
                          type="button"
                          onClick={clearImage}
                          aria-label="Remove selected photo"
                          className="rounded-full p-1.5 text-muted hover:bg-forest/10 hover:text-forest"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {errors.image && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.image}</span>
                    </p>
                  )}

                  {imagePreviewUrl && (
                    <div className="mt-3 flex items-center gap-3 rounded-xl border border-forest/10 bg-cream/40 p-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imagePreviewUrl}
                        alt="Selected site photo preview"
                        className="h-16 w-24 rounded-lg object-cover"
                      />
                      <p className="text-xs leading-relaxed text-muted">
                        Photo ready locally. When sending via WhatsApp or Email,
                        attach this image directly in your message.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-sm font-medium text-cream shadow-md transition-colors hover:bg-forest-light"
                >
                  <Send className="h-4 w-4" />
                  <span>Request a Free Consultation</span>
                </button>

                {/* Honest Non-Backend Inquiry Dispatch Panel */}
                {preparedSummary && (
                  <div
                    role="status"
                    className="rounded-2xl border border-botanical/30 bg-sage-soft/45 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-botanical" />
                      <div className="space-y-2 text-sm">
                        <p className="font-semibold text-forest">
                          Your consultation details are validated and ready to
                          send.
                        </p>
                        <p className="text-xs leading-relaxed text-ink/80">
                          This static frontend does not transmit or store form
                          data on a backend server yet. Send your prepared
                          inquiry immediately via WhatsApp or Email below, or
                          copy it to your clipboard:
                        </p>
                        <div className="flex flex-wrap gap-2.5 pt-2">
                          <a
                            href={directWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-botanical"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                          <a
                            href={directSmsUrl}
                            className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-cream"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>Send via SMS</span>
                          </a>
                          <a
                            href={siteConfig.phoneHref}
                            className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-cream"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>Call {siteConfig.phoneDisplay}</span>
                          </a>
                          <a
                            href={mailtoUrl}
                            className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-cream"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Email</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-4 py-2 text-xs font-medium text-forest transition-colors hover:bg-cream"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>
                              {copied ? "Copied!" : "Copy Summary"}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
