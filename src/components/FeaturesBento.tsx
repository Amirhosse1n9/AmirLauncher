import React, { useEffect, useState } from "react";
import {
  Check,
  Cpu,
  Package,
  Shield,
  User,
  WifiOff,
  Wrench,
} from "lucide-react";
import type { I18nKey } from "../i18n";
import { PixelSkinAvatar } from "./Icons";

interface FeaturesBentoProps {
  t: (key: I18nKey) => string;
  reducedMotion: boolean;
  isTouch: boolean;
}

const DIAG_LINES = [
  "Cause: Java too old → use Java 17",
  "Cause: Out of memory → raise RAM",
  "Cause: Missing mod → install Fabric API",
];

export function FeaturesBento({ t, reducedMotion, isTouch }: FeaturesBentoProps) {
  const [skinVariant, setSkinVariant] = useState(0);
  const [diagIdx, setDiagIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(DIAG_LINES[0].length);

  // Cycle pixel skin colors automatically
  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setSkinVariant((v) => v + 1), 2800);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // Subtle typewriter cycle for crash diagnostic micro-visual
  useEffect(() => {
    if (reducedMotion) {
      setTypedLen(DIAG_LINES[0].length);
      return;
    }
    const line = DIAG_LINES[diagIdx];
    let pos = 0;
    let holdTimer: number | undefined;
    const typeTimer = window.setInterval(() => {
      pos += 1;
      setTypedLen(pos);
      if (pos >= line.length) {
        window.clearInterval(typeTimer);
        holdTimer = window.setTimeout(() => {
          setDiagIdx((i) => (i + 1) % DIAG_LINES.length);
          setTypedLen(0);
        }, 2200);
      }
    }, 42);
    return () => {
      window.clearInterval(typeTimer);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [diagIdx, reducedMotion]);

  const handleSpotlightMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const currentDiagLine = reducedMotion
    ? DIAG_LINES[0]
    : DIAG_LINES[diagIdx].slice(0, typedLen);

  return (
    <section className="py-[clamp(4.5rem,8vw,7.5rem)]" id="features">
      <div className="site-container">
        <div className="text-center max-w-[640px] mx-auto mb-12 reveal">
          <div className="text-[13px] font-semibold text-[rgb(var(--accent))] mb-2.5">
            {t("features.eyebrow")}
          </div>
          <h2
            className="m-0 mb-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.2]"
            style={{ textWrap: "balance" }}
          >
            {t("features.title")}
          </h2>
          <p className="m-0 text-[rgb(var(--muted))] text-[1.0625rem]">
            {t("features.desc")}
          </p>
        </div>

        {/* Asymmetric bento grid: 2 large + 4 small on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1.15rem]">
          {/* Large Card 1: Offline accounts & play without internet */}
          <article
            onPointerMove={handleSpotlightMove}
            className="bento-surface lg:col-span-2 p-6 flex flex-col gap-3.5 reveal"
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
          >
            <div className="w-[42px] h-[42px] rounded-xl bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))] inline-flex items-center justify-center shrink-0">
              <WifiOff className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="m-0 text-[1.15rem] font-bold">
              {t("feat.offline.title")}
            </h3>
            <p className="m-0 text-[0.94rem] text-[rgb(var(--muted))]">
              {t("feat.offline.desc")}
            </p>
            <div className="mt-auto pt-3 flex items-center justify-between gap-3 flex-wrap">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--success)/0.12)] text-[rgb(var(--success))] text-[13px] font-semibold">
                <span className="relative w-4 h-4 shrink-0" aria-hidden="true">
                  <WifiOff className="off-wifi-anim absolute inset-0 w-4 h-4" strokeWidth={1.8} />
                  <Check className="off-check-anim absolute inset-0 w-4 h-4" strokeWidth={2.2} />
                </span>
                <span>{t("feat.offline.badge")}</span>
              </div>
              <span className="px-3 py-1.5 rounded-[10px] border border-[rgb(var(--border))] bg-[rgb(var(--elevated))] text-[12.5px] font-semibold text-[rgb(var(--fg))]">
                {t("feat.offline.cta")}
              </span>
            </div>
          </article>

          {/* Large Card 2: Mod loaders, Modrinth & modpacks */}
          <article
            onPointerMove={handleSpotlightMove}
            className="bento-surface lg:col-span-2 p-6 flex flex-col gap-3.5 reveal"
            style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
          >
            <div className="w-[42px] h-[42px] rounded-xl bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))] inline-flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="m-0 text-[1.15rem] font-bold">
              {t("feat.mods.title")}
            </h3>
            <p className="m-0 text-[0.94rem] text-[rgb(var(--muted))]">
              {t("feat.mods.desc")}
            </p>
            <div className="mt-auto pt-3 flex items-center gap-2 flex-wrap text-[12.5px] font-semibold">
              {["Fabric", "Quilt", "Forge", "NeoForge"].map((loader) => (
                <span
                  key={loader}
                  dir="ltr"
                  className="px-2.5 py-1 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--elevated))] text-[rgb(var(--fg))]"
                >
                  {loader}
                </span>
              ))}
              <span
                dir="ltr"
                className="px-2.5 py-1 rounded-lg border border-[rgb(var(--accent)/0.4)] bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))]"
              >
                .mrpack
              </span>
            </div>
          </article>

          {/* Small Card 1: Skins for offline accounts */}
          <article
            onPointerMove={handleSpotlightMove}
            className="bento-surface p-6 flex flex-col gap-3 reveal"
            style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
          >
            <div className="w-[42px] h-[42px] rounded-xl bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))] inline-flex items-center justify-center shrink-0">
              <User className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="m-0 text-[1.08rem] font-bold">
              {t("feat.skins.title")}
            </h3>
            <p className="m-0 text-[0.92rem] text-[rgb(var(--muted))]">
              {t("feat.skins.desc")}
            </p>
            <div className="mt-auto pt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSkinVariant((v) => v + 1)}
                className="cursor-pointer rounded-lg focus-visible:outline-2"
                aria-label={t("feat.skins.swap")}
                title={t("feat.skins.swap")}
              >
                <PixelSkinAvatar variant={skinVariant} />
              </button>
              <span
                dir="ltr"
                className="font-mono text-[12px] text-[rgb(var(--muted))] tabular-nums"
              >
                64×64 PNG
              </span>
            </div>
          </article>

          {/* Small Card 2: Instances & smart Java */}
          <article
            onPointerMove={handleSpotlightMove}
            className="bento-surface p-6 flex flex-col gap-3 reveal"
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
          >
            <div className="w-[42px] h-[42px] rounded-xl bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))] inline-flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="m-0 text-[1.08rem] font-bold">
              {t("feat.instances.title")}
            </h3>
            <p className="m-0 text-[0.92rem] text-[rgb(var(--muted))]">
              {t("feat.instances.desc")}
            </p>
            <div className="mt-auto pt-3 text-[12px] font-medium text-[rgb(var(--muted))] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{t("feat.instances.chip1")}</span>
              <span aria-hidden="true">·</span>
              <span>{t("feat.instances.chip2")}</span>
              <span aria-hidden="true">·</span>
              <span>{t("feat.instances.chip3")}</span>
            </div>
          </article>

          {/* Small Card 3: Crash diagnostics & logs */}
          <article
            onPointerMove={handleSpotlightMove}
            className="bento-surface p-6 flex flex-col gap-3 reveal"
            style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
          >
            <div className="w-[42px] h-[42px] rounded-xl bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))] inline-flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="m-0 text-[1.08rem] font-bold">
              {t("feat.diag.title")}
            </h3>
            <p className="m-0 text-[0.92rem] text-[rgb(var(--muted))]">
              {t("feat.diag.desc")}
            </p>
            <div className="mt-auto pt-3">
              <div className="px-2.5 py-2 rounded-[10px] border border-[rgb(var(--border))] bg-[rgb(var(--elevated))]">
                <code
                  dir="ltr"
                  className="block font-mono text-[11.5px] text-[rgb(var(--accent))] min-h-[1.45em]"
                >
                  {currentDiagLine}
                  <span className="diag-caret" aria-hidden="true" />
                </code>
              </div>
            </div>
          </article>

          {/* Small Card 4: Fast, safe & bilingual */}
          <article
            onPointerMove={handleSpotlightMove}
            className="bento-surface p-6 flex flex-col gap-3 reveal"
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
          >
            <div className="w-[42px] h-[42px] rounded-xl bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))] inline-flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <h3 className="m-0 text-[1.08rem] font-bold">
              {t("feat.safety.title")}
            </h3>
            <p className="m-0 text-[0.92rem] text-[rgb(var(--muted))]">
              {t("feat.safety.desc")}
            </p>
            <div className="mt-auto pt-3 text-[12px] font-medium text-[rgb(var(--muted))] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{t("feat.safety.chip1")}</span>
              <span aria-hidden="true">·</span>
              <span>{t("feat.safety.chip2")}</span>
              <span aria-hidden="true">·</span>
              <span>{t("feat.safety.chip3")}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
