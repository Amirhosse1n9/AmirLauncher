import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  Home,
  Layers,
  Package,
  Play,
  Settings,
  Terminal,
  User,
} from "lucide-react";
import type { I18nKey } from "../i18n";
import { BrandLogo, PixelSkinAvatar } from "./Icons";

type MockTab = "home" | "instances" | "mods" | "skins" | "logs" | "settings";

interface HeroMockupProps {
  t: (key: I18nKey) => string;
  reducedMotion: boolean;
  isTouch: boolean;
}

export function HeroMockup({ t, reducedMotion, isTouch }: HeroMockupProps) {
  const [activeTab, setActiveTab] = useState<MockTab>("home");
  const [isLaunching, setIsLaunching] = useState(false);
  const [skinVariant, setSkinVariant] = useState(0);
  const tiltRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isTouch || reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      if (!tiltRef.current || window.scrollY > 750) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      tiltRef.current.style.animation = "none";
      tiltRef.current.style.transform = `rotateY(${nx * 4.2}deg) rotateX(${-ny * 3.2}deg)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isTouch, reducedMotion]);

  const handlePlay = () => {
    if (isLaunching) return;
    setIsLaunching(true);
    window.setTimeout(() => setIsLaunching(false), 1800);
  };

  const navItems: { id: MockTab; labelKey: I18nKey; icon: React.ReactNode }[] = [
    { id: "home", labelKey: "mock.home", icon: <Home className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} /> },
    { id: "instances", labelKey: "mock.instances", icon: <Layers className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} /> },
    { id: "mods", labelKey: "mock.mods", icon: <Package className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} /> },
    { id: "skins", labelKey: "mock.skins", icon: <User className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} /> },
    { id: "logs", labelKey: "mock.logs", icon: <Terminal className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} /> },
    { id: "settings", labelKey: "mock.settings", icon: <Settings className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} /> },
  ];

  return (
    <div style={{ perspective: "1100px" }} className="w-full">
      <div ref={tiltRef} className="mockup-float">
        <div
          className="app-window-frame"
          role="region"
          aria-label={t("mock.previewAria")}
        >
          {/* Window chrome */}
          <div className="h-10 px-4 flex items-center justify-between bg-[rgb(var(--elevated))] border-b border-[rgb(var(--border))]">
            <div className="flex items-center gap-2 text-[13px] font-semibold">
              <BrandLogo className="w-[18px] h-[18px]" />
              <span dir="ltr">AmirLauncher</span>
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[rgb(var(--border))]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[rgb(var(--border))]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[rgb(var(--danger)/0.75)]" />
            </div>
          </div>

          {/* Window body */}
          <div className="grid grid-cols-1 sm:grid-cols-[126px_1fr] min-h-[296px]">
            {/* Sidebar */}
            <aside className="hidden sm:flex flex-col gap-0.5 p-2.5 border-ie border-e border-[rgb(var(--border))] bg-[rgb(var(--bg)/0.55)]">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors text-start whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[rgb(var(--accent)/0.14)] text-[rgb(var(--accent))] font-semibold"
                        : "text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] hover:bg-[rgb(var(--elevated))]"
                    }`}
                  >
                    {item.icon}
                    <span>{t(item.labelKey)}</span>
                  </button>
                );
              })}
            </aside>

            {/* Main area */}
            <div className="p-4 sm:p-5 flex flex-col gap-3.5 justify-between">
              {activeTab === "home" && (
                <>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div>
                      <div className="font-bold text-[15px] leading-snug">
                        {t("mock.ready")}
                      </div>
                      <div className="text-[12.5px] text-[rgb(var(--muted))]">
                        <span dir="ltr">Player</span>
                        <span className="mx-1.5">·</span>
                        <span>{t("mock.offlineAccount")}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[rgb(var(--success))]">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                      <span>{t("mock.offlineReady")}</span>
                    </span>
                  </div>

                  {/* Instance card */}
                  <div className="flex items-center gap-3.5 p-3.5 rounded-[14px] border border-[rgb(var(--border))] bg-[rgb(var(--elevated))] flex-wrap">
                    <div
                      className="w-11 h-11 rounded-[10px] border border-[rgb(var(--accent)/0.35)] bg-[rgb(var(--accent)/0.18)] relative overflow-hidden shrink-0"
                      aria-hidden="true"
                    >
                      <div className="absolute inset-x-0 top-0 h-[15px] bg-[rgb(var(--accent))]" />
                      <div
                        className="absolute inset-x-0 top-[15px] bottom-0"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(90deg, rgb(var(--fg) / 0.08) 0 6px, transparent 6px 12px)",
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-[120px]">
                      <div className="font-bold text-[15px]" dir="ltr">
                        Survival 1.21
                      </div>
                      <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[rgb(var(--muted))] mt-0.5 flex-wrap">
                        <span dir="ltr">Fabric</span>
                        <span aria-hidden="true">·</span>
                        <span dir="ltr" className="tabular-nums">
                          1.21.4
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[rgb(var(--success))]">
                          {t("mock.offlineReady")}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handlePlay}
                      className="btn-al btn-al-primary h-9 px-3.5 text-[13px] rounded-[10px]"
                    >
                      {isLaunching ? (
                        <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span>
                        {isLaunching ? t("mock.launching") : t("mock.play")}
                      </span>
                    </button>
                  </div>

                  {/* Verification progress */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[12px] text-[rgb(var(--muted))]">
                      <span>{t("mock.checking")}</span>
                      <span
                        dir="ltr"
                        className="font-mono text-[11.5px] tabular-nums"
                      >
                        100%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[rgb(var(--elevated))] overflow-hidden">
                      <div className="mock-progress-bar w-full" />
                    </div>
                  </div>

                  {/* Runtime mini row */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="px-3 py-2 rounded-[10px] border border-[rgb(var(--border))] bg-[rgb(var(--bg)/0.55)] flex items-center justify-between gap-2 text-[12px]">
                      <span className="text-[rgb(var(--muted))] truncate">
                        {t("mock.javaLabel")}
                      </span>
                      <span
                        dir="ltr"
                        className="font-semibold tabular-nums shrink-0"
                      >
                        Java 21
                      </span>
                    </div>
                    <div className="px-3 py-2 rounded-[10px] border border-[rgb(var(--border))] bg-[rgb(var(--bg)/0.55)] flex items-center justify-between gap-2 text-[12px]">
                      <span className="text-[rgb(var(--muted))] truncate">
                        {t("mock.ramLabel")}
                      </span>
                      <span
                        dir="ltr"
                        className="font-semibold tabular-nums shrink-0"
                      >
                        4096 MB
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "instances" && (
                <div className="flex flex-col gap-2.5">
                  <div className="font-bold text-[14.5px]">{t("mock.instances")}</div>
                  {[
                    { name: "Survival 1.21", loader: "Fabric · 1.21.4", java: "Java 21 · 4 GB", ok: true },
                    { name: "Modded 1.20.1", loader: "Forge · 1.20.1", java: "Java 17 · 6 GB", ok: true },
                    { name: "Testing", loader: "NeoForge · 1.21.1", java: "Java 21 · 3 GB", ok: false },
                  ].map((inst) => (
                    <div
                      key={inst.name}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--elevated))]"
                    >
                      <div>
                        <div className="font-semibold text-[13.5px]" dir="ltr">{inst.name}</div>
                        <div className="text-[11.5px] text-[rgb(var(--muted))]" dir="ltr">
                          {inst.loader} · {inst.java}
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-semibold ${
                          inst.ok ? "text-[rgb(var(--success))]" : "text-[rgb(var(--muted))]"
                        }`}
                      >
                        {inst.ok ? t("mock.offlineReady") : t("mock.prepareOffline")}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "mods" && (
                <div className="flex flex-col gap-2.5">
                  <div className="px-3 py-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg))] text-[12px] text-[rgb(var(--muted))]" dir="ltr">
                    Modrinth · Fabric 1.21.4
                  </div>
                  {[
                    { name: "Sodium", sub: t("shots.mock.mod1"), state: t("shots.mock.installed"), accent: true },
                    { name: "Lithium", sub: t("shots.mock.mod2"), state: t("shots.mock.update"), accent: false },
                    { name: "Complementary Shaders", sub: t("shots.mock.mod3"), state: t("shots.mock.install"), accent: false },
                  ].map((mod) => (
                    <div
                      key={mod.name}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--elevated))]"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[13.5px] truncate" dir="ltr">{mod.name}</div>
                        <div className="text-[11.5px] text-[rgb(var(--muted))] truncate">{mod.sub}</div>
                      </div>
                      <span
                        className={`text-[11.5px] font-semibold shrink-0 ${
                          mod.accent ? "text-[rgb(var(--success))]" : "text-[rgb(var(--fg))]"
                        }`}
                      >
                        {mod.state}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "skins" && (
                <div className="flex items-center gap-4 my-auto py-3">
                  <PixelSkinAvatar size="lg" variant={skinVariant} />
                  <div className="flex flex-col gap-2">
                    <div className="font-bold text-[14.5px]">{t("shots.mock.skinTitle")}</div>
                    <p className="text-[12px] text-[rgb(var(--muted))] m-0">
                      {t("mock.skinCaption")}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSkinVariant((v) => v + 1)}
                      className="btn-al btn-al-ghost h-8 px-3 text-[12px] w-fit rounded-lg"
                    >
                      {t("feat.skins.swap")}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "logs" && (
                <div className="flex flex-col gap-2.5">
                  <div className="font-bold text-[14.5px]">{t("mock.logs")}</div>
                  <div
                    className="p-3 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] font-mono text-[11px] leading-relaxed text-[rgb(var(--muted))]"
                    dir="ltr"
                  >
                    <div>{t("mock.logLine1")}</div>
                    <div>{t("mock.logLine2")}</div>
                    <div className="text-[rgb(var(--success))]">{t("mock.logLine3")}</div>
                  </div>
                </div>
              )}

              {activeTab === "settings" && (
                <div className="flex flex-col gap-2">
                  <div className="font-bold text-[14.5px] mb-1">{t("mock.settings")}</div>
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--elevated))] text-[12px]">
                    <span className="text-[rgb(var(--muted))]">{t("shots.mock.lang")}</span>
                    <span className="font-semibold">فارسی / English</span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--elevated))] text-[12px]">
                    <span className="text-[rgb(var(--muted))]">{t("shots.mock.source")}</span>
                    <span className="font-semibold" dir="ltr">Official / BMCLAPI</span>
                  </div>
                  <div className="text-[11.5px] text-[rgb(var(--muted))] pt-1">
                    {t("mock.wizardHint")}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
