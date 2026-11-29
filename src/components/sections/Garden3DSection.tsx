"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  Image as ImageIcon,
  Layers,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Wrench,
} from "lucide-react";
import {
  cameraPresets,
  gardenHotspots,
  type GardenHotspot,
} from "@/data/garden3d";
import { SectionHeading } from "@/components/ui/MotionPrimitives";
import { BrandLoader } from "@/components/ui/BrandLoader";

const Garden3DScene = dynamic(() => import("./Garden3DScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-forest-deep">
      <BrandLoader label="Preparing Interactive 3D Garden..." tone="dark" />
    </div>
  ),
});

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

const staticHotspotCoords: Record<string, { left: string; top: string }> = {
  "canopy-trees": { left: "22%", top: "30%" },
  "tropical-border": { left: "78%", top: "38%" },
  "travertine-path": { left: "48%", top: "74%" },
  "central-lawn": { left: "28%", top: "68%" },
  "timber-pergola": { left: "71%", top: "62%" },
  "reflecting-pool": { left: "51%", top: "48%" },
};

export function Garden3DSection() {
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [viewMode, setViewMode] = useState<"3d" | "static">("static");
  const [hasMounted3D, setHasMounted3D] = useState(false);
  const [lightingMode, setLightingMode] = useState<"morning" | "dusk">(
    "morning"
  );
  const [selectedHotspot, setSelectedHotspot] = useState<GardenHotspot>(
    gardenHotspots[0]
  );
  const [cameraGoal, setCameraGoal] = useState<{
    position: [number, number, number];
    target: [number, number, number];
    nonce: number;
  } | null>(null);

  useEffect(() => {
    const hasWebGL = detectWebGLSupport();
    setWebglAvailable(hasWebGL);
    const isSmallDevice = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (hasWebGL && !isSmallDevice && !prefersReducedMotion) {
      setViewMode("3d");
      setHasMounted3D(true);
    } else {
      setViewMode("static");
    }
  }, []);

  const switchViewMode = (nextMode: "3d" | "static") => {
    if (nextMode === "3d") {
      setHasMounted3D(true);
    }
    setViewMode(nextMode);
  };

  const handleSelectHotspot = (hotspot: GardenHotspot) => {
    setSelectedHotspot(hotspot);
    setCameraGoal({
      position: hotspot.cameraPosition,
      target: hotspot.cameraTarget,
      nonce: Date.now(),
    });
  };

  const handleCameraPreset = (preset: (typeof cameraPresets)[number]) => {
    setCameraGoal({
      position: preset.position,
      target: preset.target,
      nonce: Date.now(),
    });
  };

  return (
    <section
      id="garden-3d"
      className="relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32"
    >
      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-botanical/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-sage/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Interactive 3D Garden Experience"
            title="Walk Through a Thoughtfully Layered Courtyard."
            description="Orbit, zoom, shift from morning light to evening garden glow, and click any numbered marker to inspect plant choices, walkways, and architectural landscape details."
            tone="dark"
          />

          {/* Controls: 3D vs Static + Morning vs Dusk */}
          <div className="flex flex-wrap items-center gap-2.5">
            {viewMode === "3d" && (
              <div className="inline-flex rounded-full border border-white/15 bg-white/8 p-1">
                <button
                  type="button"
                  onClick={() => setLightingMode("morning")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    lightingMode === "morning"
                      ? "bg-cream text-forest"
                      : "text-cream/80 hover:text-white"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>Morning Sun</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightingMode("dusk")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    lightingMode === "dusk"
                      ? "bg-cream text-forest"
                      : "text-cream/80 hover:text-white"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>Golden Dusk</span>
                </button>
              </div>
            )}

            {webglAvailable && (
              <button
                type="button"
                onClick={() =>
                  switchViewMode(viewMode === "3d" ? "static" : "3d")
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-white/18"
              >
                {viewMode === "3d" ? (
                  <>
                    <ImageIcon className="h-3.5 w-3.5 text-sage" />
                    <span>Static Preview</span>
                  </>
                ) : (
                  <>
                    <Box className="h-3.5 w-3.5 text-sage" />
                    <span>Launch Interactive 3D</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Main Interactive Stage + Inspector Panel */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* 3D / Fallback Stage */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-forest shadow-2xl lg:col-span-8">
            <div className="relative h-[430px] w-full sm:h-[520px] lg:h-[580px]">
              {hasMounted3D && webglAvailable && (
                <div
                  className={`absolute inset-0 ${
                    viewMode === "3d" ? "block" : "hidden"
                  }`}
                >
                  <Garden3DScene
                    selectedHotspotId={selectedHotspot.id}
                    onSelectHotspot={handleSelectHotspot}
                    lightingMode={lightingMode}
                    cameraGoal={cameraGoal}
                  />
                </div>
              )}

              {(viewMode === "static" || !webglAvailable) && (
                <div className="relative h-full w-full">
                  <Image
                    src="/images/hero-garden.jpg"
                    alt="Static landscaped courtyard preview with interactive botanical hotspots"
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-forest-deep/30" />

                  {/* Static interactive markers so mobile/fallback users still explore */}
                  {gardenHotspots.map((hotspot, index) => {
                    const coords = staticHotspotCoords[hotspot.id] ?? {
                      left: "50%",
                      top: "50%",
                    };
                    const isSelected = selectedHotspot.id === hotspot.id;
                    return (
                      <button
                        key={hotspot.id}
                        type="button"
                        onClick={() => setSelectedHotspot(hotspot)}
                        style={{ left: coords.left, top: coords.top }}
                        aria-label={`Inspect ${hotspot.label}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold shadow-xl transition-all ${
                          isSelected
                            ? "scale-115 border-white bg-forest text-cream ring-4 ring-sage/60"
                            : "border-white/90 bg-cream/95 text-forest hover:scale-110"
                        }`}
                      >
                        {index + 1}
                      </button>
                    );
                  })}

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-forest-deep/80 px-4 py-2.5 text-xs text-cream/90 backdrop-blur-md">
                    <span>
                      Optimized static view active — tap any marker to inspect
                      design details.
                    </span>
                    {webglAvailable && (
                      <button
                        type="button"
                        onClick={() => switchViewMode("3d")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-[11px] font-semibold text-forest"
                      >
                        <Box className="h-3 w-3" />
                        <span>Enable 3D</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Camera Preset Bar (3D mode only) */}
              {viewMode === "3d" && (
                <div className="pointer-events-auto absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-forest-deep/75 p-1.5 backdrop-blur-md">
                    {cameraPresets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleCameraPreset(preset)}
                        className="rounded-full px-3 py-1 text-[11px] font-medium text-cream/90 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCameraPreset(cameraPresets[0])}
                    aria-label="Reset 3D camera"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-forest-deep/75 px-3 py-1.5 text-[11px] font-medium text-sage backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset View</span>
                  </button>
                </div>
              )}

              {/* Drag Hint Badge */}
              {viewMode === "3d" && (
                <div className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-white/15 bg-forest-deep/75 px-3.5 py-1.5 text-[11px] font-medium text-cream/90 backdrop-blur-md">
                  Drag to orbit &bull; Scroll to zoom &bull; Click hotspots 1–6
                </div>
              )}
            </div>
          </div>

          {/* Right Botanical & Design Inspector Card */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-white/12 bg-white/6 p-6 backdrop-blur-md sm:p-7 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Zone Inspector</span>
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-cream/75">
                  {selectedHotspot.category}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedHotspot.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <h3 className="font-serif text-2xl text-white sm:text-3xl">
                    {selectedHotspot.label}
                  </h3>
                  {selectedHotspot.botanicalName && (
                    <p className="mt-1.5 text-xs font-medium italic text-sage">
                      {selectedHotspot.botanicalName}
                    </p>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-cream/85">
                    {selectedHotspot.description}
                  </p>

                  <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-forest-deep/55 p-4 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Sun className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                      <div>
                        <span className="block font-semibold uppercase tracking-wider text-sage/90">
                          Sunlight Profile
                        </span>
                        <span className="text-cream/85">
                          {selectedHotspot.sunlight}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                      <div>
                        <span className="block font-semibold uppercase tracking-wider text-sage/90">
                          Maintenance Focus
                        </span>
                        <span className="text-cream/85">
                          {selectedHotspot.maintenance}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                      <div>
                        <span className="block font-semibold uppercase tracking-wider text-sage/90">
                          Architectural Role
                        </span>
                        <span className="text-cream/85">
                          {selectedHotspot.designRole}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Quick Hotspot Selector Pills */}
              <div className="mt-6">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/60">
                  Explore Garden Elements
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {gardenHotspots.map((item, idx) => {
                    const active = item.id === selectedHotspot.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectHotspot(item)}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                          active
                            ? "border-sage bg-cream text-forest font-semibold"
                            : "border-white/12 bg-white/5 text-cream/80 hover:border-sage/50 hover:bg-white/10"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                            active
                              ? "bg-forest text-cream"
                              : "bg-white/15 text-sage"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-white/12 pt-5">
              <Link
                href="/contact"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3.5 text-sm font-medium text-forest transition-colors hover:bg-white"
              >
                <span>Plan a Layout Like This</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
