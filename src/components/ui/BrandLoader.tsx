import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLoaderProps {
  label?: string;
  tone?: "light" | "dark";
  fullScreen?: boolean;
}

export function BrandLoader({
  label = "Growing your green space...",
  tone = "light",
  fullScreen = false,
}: BrandLoaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center ${
        fullScreen
          ? "min-h-[70vh] w-full bg-cream px-6 py-24"
          : "h-full w-full px-6 py-10"
      }`}
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* Outer rotating theme ring */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 animate-spin rounded-full border-[3px] ${
            isDark
              ? "border-sage/20 border-t-sage"
              : "border-forest/15 border-t-botanical"
          }`}
          style={{ animationDuration: "1.6s" }}
        />

        {/* Soft inner pulse halo */}
        <span
          aria-hidden="true"
          className={`absolute inset-2 animate-pulse rounded-full ${
            isDark ? "bg-sage/10" : "bg-botanical/10"
          }`}
        />

        {/* Circular Logo Image */}
        <div
          className={`relative h-16 w-16 overflow-hidden rounded-full border shadow-lg ${
            isDark
              ? "border-sage/40 bg-forest shadow-black/30"
              : "border-forest/20 bg-forest shadow-forest/20"
          }`}
        >
          <Image
            src="/images/logo.jpg"
            alt={`${siteConfig.name} logo`}
            fill
            sizes="64px"
            priority
            className="object-cover"
          />
        </div>
      </div>

      <p
        className={`mt-5 font-serif text-xl font-medium tracking-tight ${
          isDark ? "text-cream" : "text-forest"
        }`}
      >
        {siteConfig.name}
      </p>
      <p
        className={`mt-1.5 text-[11px] font-medium uppercase tracking-[0.22em] ${
          isDark ? "text-sage" : "text-botanical"
        }`}
      >
        {label}
      </p>
    </div>
  );
}
