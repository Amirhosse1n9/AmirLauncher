import React, { useState } from "react";
import { ArrowRight, Check, Copy, Info } from "lucide-react";
import { FILE_SIZE_TEXT, RELEASES_URL, SHA256_CHECKSUM, isConfigured } from "../config";
import type { I18nKey } from "../i18n";
import { AnimatedDownloadIcon } from "./Icons";
import { MagneticDownloadButton } from "./MagneticDownloadButton";

interface DownloadSectionProps {
  t: (key: I18nKey) => string;
  reducedMotion: boolean;
  isTouch: boolean;
}

export function DownloadSection({
  t,
  reducedMotion,
  isTouch,
}: DownloadSectionProps) {
  const [copiedHash, setCopiedHash] = useState(false);

  const psCommand = "Get-FileHash AmirLauncher-Setup.exe -Algorithm SHA256";

  const handleCopyCommand = () => {
    navigator.clipboard?.writeText(psCommand).catch(() => {});
    setCopiedHash(true);
    window.setTimeout(() => setCopiedHash(false), 1800);
  };

  return (
    <section className="py-[clamp(4.5rem,8vw,7.5rem)]" id="download">
      <div className="site-container">
        <div
          className="relative text-center px-5 py-10 sm:px-12 sm:py-14 rounded-[1.5rem] border border-[rgb(var(--border))] bg-[rgb(var(--surface))] overflow-hidden reveal"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          {/* Soft emerald radial glow */}
          <div
            aria-hidden="true"
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[360px] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--accent) / 0.16) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="text-[13px] font-semibold text-[rgb(var(--accent))] mb-2.5">
              {t("dl.eyebrow")}
            </div>
            <h2
              className="m-0 mb-3 text-[clamp(1.85rem,3.6vw,2.65rem)] font-extrabold leading-[1.18]"
              style={{ textWrap: "balance" }}
            >
              {t("dl.title")}
            </h2>

            <p className="m-0 mb-7 inline-flex items-center justify-center flex-wrap gap-2 text-[15px] text-[rgb(var(--muted))]">
              <span className="font-semibold text-[rgb(var(--accent))]">
                {t("meta.versionBadge")}
              </span>
              <span aria-hidden="true">·</span>
              <span dir="ltr" className="tabular-nums">
                {FILE_SIZE_TEXT ? `Windows 10/11 (64-bit) · ${FILE_SIZE_TEXT}` : "Windows 10/11 (64-bit)"}
              </span>
            </p>

            <div className="flex items-center justify-center flex-wrap gap-3 mb-9">
              <MagneticDownloadButton
                id="main-download-btn"
                reducedMotion={reducedMotion}
                isTouch={isTouch}
              >
                <AnimatedDownloadIcon />
                <span>{t("dl.cta")}</span>
              </MagneticDownloadButton>

              {isConfigured(RELEASES_URL) && (
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-al btn-al-ghost btn-al-lg"
                >
                  <span>{t("dl.allReleases")}</span>
                  <ArrowRight className="w-4 h-4 icon-trail dir-flip" strokeWidth={1.75} />
                </a>
              )}
            </div>

            {/* Good to know (honest notes) */}
            <div className="max-w-[640px] mx-auto text-start p-5 rounded-[14px] border border-[rgb(var(--border))] bg-[rgb(var(--elevated))]">
              <div className="flex items-center gap-2 font-semibold text-[14.5px] mb-2.5">
                <Info className="w-4 h-4 text-[rgb(var(--muted))] shrink-0" strokeWidth={1.75} />
                <span>{t("dl.gtk.title")}</span>
              </div>
              <ul className="m-0 ps-5 list-disc flex flex-col gap-1.5 text-[14px] text-[rgb(var(--muted))]">
                <li>{t("dl.gtk.1")}</li>
                <li>{t("dl.gtk.2")}</li>
                <li>{t("dl.gtk.3")}</li>
              </ul>
            </div>

            {/* Collapsible SHA-256 verification hint (only when a real checksum is configured) */}
            {SHA256_CHECKSUM && (
            <details className="max-w-[640px] mx-auto mt-4 text-start text-[14px]">
              <summary className="cursor-pointer font-semibold text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] transition-colors py-1.5 select-none">
                {t("dl.verify.summary")}
              </summary>
              <div className="mt-2 p-4 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] flex flex-col gap-2.5">
                <p className="m-0 text-[13.5px] text-[rgb(var(--muted))]">
                  {t("dl.verify.desc")}
                </p>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <code
                    dir="ltr"
                    className="font-mono text-[12px] text-[rgb(var(--fg))] overflow-x-auto"
                  >
                    {psCommand}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="btn-al btn-al-ghost h-8 px-3 text-[12px] rounded-lg"
                  >
                    {copiedHash ? (
                      <Check className="w-3.5 h-3.5 text-[rgb(var(--success))]" strokeWidth={2.2} />
                    ) : (
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                    )}
                    <span>
                      {copiedHash ? t("dl.verify.copied") : t("dl.verify.copy")}
                    </span>
                  </button>
                </div>
                <div
                  dir="ltr"
                  className="font-mono text-[11.5px] text-[rgb(var(--muted))] break-all"
                >
                  SHA-256: {SHA256_CHECKSUM}
                </div>
              </div>
            </details>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
