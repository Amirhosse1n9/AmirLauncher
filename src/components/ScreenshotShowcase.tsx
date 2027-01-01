import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import type { I18nKey, Lang } from "../i18n";
import { PixelSkinAvatar } from "./Icons";

type ShotTabId = "instances" | "mods" | "skins" | "diagnostics" | "settings";

interface ScreenshotShowcaseProps {
  t: (key: I18nKey) => string;
  lang: Lang;
}

const IMG = `${import.meta.env.BASE_URL}assets/img/`;

const TABS: { id: ShotTabId; labelKey: I18nKey; src: string }[] = [
  { id: "instances", labelKey: "shots.tab.instances", src: `${IMG}shot-instances.png` },
  { id: "mods", labelKey: "shots.tab.mods", src: `${IMG}shot-mods.png` },
  { id: "skins", labelKey: "shots.tab.skins", src: `${IMG}shot-skins.png` },
  { id: "diagnostics", labelKey: "shots.tab.diagnostics", src: `${IMG}shot-diagnostics.png` },
  { id: "settings", labelKey: "shots.tab.settings", src: `${IMG}shot-settings.png` },
];

export function ScreenshotShowcase({ t, lang }: ScreenshotShowcaseProps) {
  const [activeId, setActiveId] = useState<ShotTabId>("instances");
  const [skinVariant, setSkinVariant] = useState(0);
  const [copiedDiag, setCopiedDiag] = useState(false);
  const [loadedImgs, setLoadedImgs] = useState<Record<string, boolean>>({});
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  // Check if optional real PNG screenshots exist
  useEffect(() => {
    let active = true;
    TABS.forEach((tab) => {
      const img = new Image();
      img.onload = () => {
        if (active) setLoadedImgs((prev) => ({ ...prev, [tab.id]: true }));
      };
      img.src = tab.src;
    });
    return () => {
      active = false;
    };
  }, []);

  const updateIndicator = useCallback(() => {
    const list = tablistRef.current;
    const btn = tabRefs.current[activeId];
    if (!list || !btn) return;
    const listRect = list.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setIndicator({
      left: btnRect.left - listRect.left,
      width: btnRect.width,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    updateIndicator();
    const raf = window.requestAnimationFrame(updateIndicator);
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator, lang]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const isRtl = lang === "fa";
    const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === nextKey) {
      e.preventDefault();
      const target = TABS[(idx + 1) % TABS.length];
      setActiveId(target.id);
      tabRefs.current[target.id]?.focus();
    } else if (e.key === prevKey) {
      e.preventDefault();
      const target = TABS[(idx - 1 + TABS.length) % TABS.length];
      setActiveId(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  const handleCopyDiag = () => {
    const maskedSample =
      "AmirLauncher Diagnostic\nOS: Windows 10/11 (64-bit)\nUser: <masked>\nPath: <masked>\nError: UnsupportedClassVersionError (requires Java 17+)";
    navigator.clipboard?.writeText(maskedSample).catch(() => {});
    setCopiedDiag(true);
    window.setTimeout(() => setCopiedDiag(false), 1800);
  };

  const activeTabMeta = TABS.find((tab) => tab.id === activeId) || TABS[0];

  return (
    <section className="py-[clamp(4.5rem,8vw,7.5rem)]" id="screenshots">
      <div className="site-container">
        <div className="text-center max-w-[640px] mx-auto mb-12 reveal">
          <div className="text-[13px] font-semibold text-[rgb(var(--accent))] mb-2.5">
            {t("shots.eyebrow")}
          </div>
          <h2
            className="m-0 mb-3 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.2]"
            style={{ textWrap: "balance" }}
          >
            {t("shots.title")}
          </h2>
          <p className="m-0 text-[rgb(var(--muted))] text-[1.0625rem]">
            {t("shots.desc")}
          </p>
        </div>

        <div className="flex flex-col gap-6 reveal">
          {/* Tab bar with sliding pill indicator */}
          <div className="flex justify-center">
            <div
              ref={tablistRef}
              role="tablist"
              aria-label={t("shots.eyebrow")}
              className="relative inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--surface))]"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 left-0 rounded-full bg-[rgb(var(--accent))] pointer-events-none"
                style={{
                  width: `${indicator.width}px`,
                  transform: `translateX(${indicator.left}px)`,
                  transition:
                    "transform 280ms var(--ease-out-expo), width 280ms var(--ease-out-expo)",
                }}
              />
              {TABS.map((tab, idx) => {
                const selected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    role="tab"
                    id={`tab-${tab.id}`}
                    type="button"
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`relative z-10 px-4 py-2 rounded-full text-[13.5px] font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                      selected
                        ? "text-[rgb(var(--accent-fg))]"
                        : "text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]"
                    }`}
                  >
                    {t(tab.labelKey)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase stage */}
          <div className="rounded-[1.25rem] border border-[rgb(var(--border))] bg-[rgb(var(--surface))] p-4 sm:p-8 min-h-[268px] flex flex-col justify-center" style={{ boxShadow: "var(--shadow-soft)" }}>
            <div
              key={activeId}
              role="tabpanel"
              id={`panel-${activeId}`}
              aria-labelledby={`tab-${activeId}`}
              className="shot-panel-enter"
              data-src={activeTabMeta.src}
            >
              {loadedImgs[activeId] ? (
                <img
                  src={activeTabMeta.src}
                  alt={`AmirLauncher ${t(activeTabMeta.labelKey)} screen`}
                  className="w-full h-auto rounded-[14px] border border-[rgb(var(--border))] block"
                  loading="lazy"
                />
              ) : (
                <>
                  {activeId === "instances" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        {
                          name: "Survival 1.21",
                          loader: "Fabric",
                          offline: true,
                          spec: "Java 21 · 4 GB",
                          action: t("mock.play"),
                          primary: true,
                        },
                        {
                          name: "Modded 1.20.1",
                          loader: "Forge",
                          offline: true,
                          spec: "Java 17 · 6 GB",
                          action: t("shots.mock.backup"),
                          primary: false,
                        },
                        {
                          name: "Snapshot Test",
                          loader: "NeoForge",
                          offline: false,
                          spec: "Java 21 · 3 GB",
                          action: t("shots.mock.folder"),
                          primary: false,
                        },
                      ].map((inst) => (
                        <div
                          key={inst.name}
                          className={`p-5 rounded-[14px] border bg-[rgb(var(--elevated))] flex flex-col gap-3.5 ${
                            inst.primary
                              ? "border-[rgb(var(--accent)/0.5)]"
                              : "border-[rgb(var(--border))]"
                          }`}
                        >
                          <div className="font-bold text-[16px]" dir="ltr">
                            {inst.name}
                          </div>
                          <div className="flex items-center gap-2 text-[12px] text-[rgb(var(--muted))]">
                            <span dir="ltr">{inst.loader}</span>
                            {inst.offline && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[rgb(var(--success))] font-semibold">
                                  {t("mock.offlineReady")}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="mt-auto pt-2 flex items-center justify-between gap-2 text-[12.5px]">
                            <span
                              dir="ltr"
                              className="font-mono text-[rgb(var(--muted))] tabular-nums"
                            >
                              {inst.spec}
                            </span>
                            <span
                              className={`px-3 py-1.5 rounded-[9px] text-[12.5px] font-semibold whitespace-nowrap ${
                                inst.primary
                                  ? "bg-[rgb(var(--accent))] text-[rgb(var(--accent-fg))]"
                                  : "border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--fg))]"
                              }`}
                            >
                              {inst.action}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeId === "mods" && (
                    <div className="flex flex-col gap-4">
                      <div
                        className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] text-[rgb(var(--muted))] text-[14px]"
                        dir="ltr"
                      >
                        <Search className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                        <span>Modrinth · Search mods, resource packs, shaders…</span>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {[
                          {
                            name: "Sodium",
                            sub: t("shots.mock.mod1"),
                            label: t("shots.mock.installed"),
                            style: "ok",
                          },
                          {
                            name: "Lithium",
                            sub: t("shots.mock.mod2"),
                            label: t("shots.mock.update"),
                            style: "ghost",
                          },
                          {
                            name: "Complementary Shaders",
                            sub: t("shots.mock.mod3"),
                            label: t("shots.mock.install"),
                            style: "primary",
                          },
                        ].map((item) => (
                          <div
                            key={item.name}
                            className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--elevated))]"
                          >
                            <div className="min-w-0">
                              <strong className="block text-[15px] truncate" dir="ltr">
                                {item.name}
                              </strong>
                              <span className="text-[13px] text-[rgb(var(--muted))]">
                                {item.sub}
                              </span>
                            </div>
                            <span
                              className={`px-3.5 py-1.5 rounded-[9px] text-[12.5px] font-semibold whitespace-nowrap shrink-0 ${
                                item.style === "primary"
                                  ? "bg-[rgb(var(--accent))] text-[rgb(var(--accent-fg))]"
                                  : item.style === "ok"
                                  ? "text-[rgb(var(--success))] bg-[rgb(var(--success)/0.12)]"
                                  : "border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-[rgb(var(--fg))]"
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeId === "skins" && (
                    <div className="flex items-center gap-6 flex-wrap py-2">
                      <PixelSkinAvatar size="lg" variant={skinVariant} />
                      <div className="flex flex-col gap-2.5 flex-1 min-w-[220px]">
                        <div className="font-bold text-[1.15rem]">
                          {t("shots.mock.skinTitle")}
                        </div>
                        <p className="m-0 text-[14px] text-[rgb(var(--muted))]">
                          {t("shots.mock.skinNote")}
                        </p>
                        <div className="flex items-center gap-2.5 flex-wrap pt-1">
                          <button
                            type="button"
                            onClick={() => setSkinVariant((v) => v + 1)}
                            className="btn-al btn-al-primary h-9 px-4 text-[13px] rounded-[10px]"
                          >
                            {t("shots.mock.importPng")}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSkinVariant((v) => v + 2)}
                            className="btn-al btn-al-ghost h-9 px-4 text-[13px] rounded-[10px]"
                          >
                            {t("shots.mock.fetchUser")}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeId === "diagnostics" && (
                    <div className="flex flex-col gap-4">
                      <div className="p-5 rounded-[14px] border border-[rgb(var(--accent)/0.35)] bg-[rgb(var(--accent)/0.08)]">
                        <div className="font-bold text-[15.5px] mb-1">
                          {t("shots.mock.diagTitle")}
                        </div>
                        <p className="m-0 mb-3.5 text-[14px]" dir="ltr">
                          UnsupportedClassVersionError → Java 17 or newer is required for this instance.
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <button
                            type="button"
                            onClick={handleCopyDiag}
                            className="btn-al btn-al-primary h-9 px-3.5 text-[13px] rounded-[10px]"
                          >
                            {copiedDiag ? (
                              <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                            ) : (
                              <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                            )}
                            <span>
                              {copiedDiag
                                ? t("shots.mock.copied")
                                : t("shots.mock.copyDiag")}
                            </span>
                          </button>
                          <span className="text-[12.5px] text-[rgb(var(--muted))]">
                            {t("shots.mock.masked")}
                          </span>
                        </div>
                      </div>
                      <div
                        className="p-4 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] font-mono text-[12.5px] leading-relaxed text-[rgb(var(--muted))] overflow-x-auto"
                        dir="ltr"
                      >
                        <div>{t("mock.logLine1")}</div>
                        <div>{t("mock.logLine2")}</div>
                        <div className="text-[rgb(var(--success))]">
                          {t("mock.logLine3")}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeId === "settings" && (
                    <div className="flex flex-col gap-2.5">
                      {[
                        { label: t("shots.mock.lang"), val: "فارسی / English", ok: false },
                        { label: t("shots.mock.theme"), val: t("shots.mock.themeVal"), ok: false },
                        { label: t("shots.mock.source"), val: "Official / BMCLAPI", ltr: true, ok: false },
                        { label: t("shots.mock.wizard"), val: t("shots.mock.wizardVal"), ok: false },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--elevated))] text-[14px]"
                        >
                          <span className="font-medium">{row.label}</span>
                          <span
                            dir={row.ltr ? "ltr" : undefined}
                            className={`font-semibold text-[13px] ${
                              row.ok ? "text-[rgb(var(--success))]" : "text-[rgb(var(--muted))]"
                            }`}
                          >
                            {row.val}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
