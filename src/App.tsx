import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Globe,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import {
  FILE_SIZE_TEXT,
  RELEASES_URL,
  isConfigured,
  VERSION,
} from "./config";
import { I18N, type I18nKey, type Lang } from "./i18n";
import { DownloadSection } from "./components/DownloadSection";
import { FaqAccordion } from "./components/FaqAccordion";
import { FeaturesBento } from "./components/FeaturesBento";
import { HeroMockup } from "./components/HeroMockup";
import {
  BrandLogo,
  WindowsIcon,
} from "./components/Icons";
import { MagneticDownloadButton } from "./components/MagneticDownloadButton";
import { ScreenshotShowcase } from "./components/ScreenshotShowcase";

type ThemePref = "light" | "dark" | "system";
const THEME_ORDER: ThemePref[] = ["light", "dark", "system"];
const SPY_SECTIONS = ["features", "screenshots", "how", "faq"] as const;

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, val: string) {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    /* ignore storage restrictions */
  }
}

function getInitialLang(): Lang {
  const saved = safeGet("al-lang");
  if (saved === "fa" || saved === "en") return saved;
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("fa")) {
    return "fa";
  }
  return "en";
}

function getInitialTheme(): ThemePref {
  const saved = safeGet("al-theme");
  if (saved === "light" || saved === "dark" || saved === "system") return saved;
  return "system";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [langSwitching, setLangSwitching] = useState(false);
  const [themePref, setThemePref] = useState<ThemePref>(getInitialTheme);
  const [themeSpin, setThemeSpin] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [stepsDrawn, setStepsDrawn] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const heroGlowRef = useRef<HTMLDivElement | null>(null);
  const navLinksWrapRef = useRef<HTMLElement | null>(null);
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const stepsWrapRef = useRef<HTMLDivElement | null>(null);
  const [navPillStyle, setNavPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const t = useCallback((key: I18nKey): string => I18N[lang][key], [lang]);

  // Detect reduced motion & touch pointer
  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqTouch = window.matchMedia("(pointer: coarse)");
    setReducedMotion(mqReduce.matches);
    setIsTouch(mqTouch.matches);
    const onReduceChange = () => setReducedMotion(mqReduce.matches);
    mqReduce.addEventListener("change", onReduceChange);
    return () => mqReduce.removeEventListener("change", onReduceChange);
  }, []);

  // Apply theme preference to <html>
  const applyThemeToDom = useCallback((pref: ThemePref) => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved = pref === "system" ? (prefersDark ? "dark" : "light") : pref;
    const root = document.documentElement;
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-theme-pref", pref);
    root.classList.toggle("dark", resolved === "dark");
    const themeMeta = document.getElementById("meta-theme-color");
    if (themeMeta) {
      themeMeta.setAttribute("content", resolved === "dark" ? "#0e1014" : "#f6f7f9");
    }
  }, []);

  useEffect(() => {
    applyThemeToDom(themePref);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (themePref === "system") applyThemeToDom("system");
    };
    mq.addEventListener("change", onSystemChange);
    return () => mq.removeEventListener("change", onSystemChange);
  }, [themePref, applyThemeToDom]);

  const cycleTheme = () => {
    const next = THEME_ORDER[(THEME_ORDER.indexOf(themePref) + 1) % THEME_ORDER.length];
    setThemePref(next);
    safeSet("al-theme", next);
    setThemeSpin(true);
    window.setTimeout(() => setThemeSpin(false), 280);
  };

  // Sync language attributes and document meta
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
    document.title = I18N[lang]["meta.title"];
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", I18N[lang]["meta.description"]);
  }, [lang]);

  const toggleLang = () => {
    const next: Lang = lang === "fa" ? "en" : "fa";
    safeSet("al-lang", next);
    if (reducedMotion) {
      setLang(next);
      return;
    }
    setLangSwitching(true);
    window.setTimeout(() => {
      setLang(next);
      setLangSwitching(false);
    }, 120);
  };

  // Update sliding nav pill
  const updateNavPill = useCallback((secId: string | null) => {
    const wrap = navLinksWrapRef.current;
    const link = secId ? navItemRefs.current[secId] : null;
    if (!wrap || !link) {
      setNavPillStyle((s) => ({ ...s, opacity: 0 }));
      return;
    }
    const wRect = wrap.getBoundingClientRect();
    const lRect = link.getBoundingClientRect();
    setNavPillStyle({
      left: lRect.left - wRect.left,
      width: lRect.width,
      opacity: 1,
    });
  }, []);

  useEffect(() => {
    updateNavPill(activeSection);
  }, [activeSection, lang, updateNavPill]);

  // Scroll listener: navbar shrink, reading progress bar, scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 8);
      if (progressBarRef.current) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, y / max)})`;
      }
      let current: string | null = null;
      for (const id of SPY_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 170 && rect.bottom >= 170) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Keep the sliding pill aligned on resize (one listener, removed on cleanup)
  useEffect(() => {
    const onResize = () => updateNavPill(activeSection);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeSection, updateNavPill]);

  // Scroll reveal observer + 3-step timeline draw observer
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      setStepsDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    let stepIo: IntersectionObserver | undefined;
    if (stepsWrapRef.current) {
      stepIo = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setStepsDrawn(true);
            stepIo?.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      stepIo.observe(stepsWrapRef.current);
    }

    return () => {
      io.disconnect();
      stepIo?.disconnect();
    };
  }, [reducedMotion]);

  // Cursor-reactive hero emerald glow (lerp) on desktop
  useEffect(() => {
    if (isTouch || reducedMotion) return;
    let gx = 0;
    let gy = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      tx = nx * 42;
      ty = ny * 32;
    };

    const tick = () => {
      gx += (tx - gx) * 0.06;
      gy += (ty - gy) * 0.06;
      if (heroGlowRef.current) {
        heroGlowRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  const ThemeIcon =
    themePref === "light" ? Sun : themePref === "dark" ? Moon : Monitor;
  const langToggleLabel = lang === "fa" ? "English" : "فارسی";

  return (
    <div className={langSwitching ? "lang-switching" : ""}>
      <a className="skip-link" href="#main">
        {t("a11y.skip")}
      </a>

      {/* Top 2px reading progress bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-fill" />
      </div>

      {/* Sticky translucent navbar */}
      <header className={`site-navbar ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="site-container h-full flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[rgb(var(--fg))] no-underline font-bold text-[1.05rem] whitespace-nowrap shrink-0"
          >
            <BrandLogo className="w-7 h-7" />
            <span dir="ltr">AmirLauncher</span>
          </a>

          {/* Primary navigation with sliding scroll-spy pill */}
          <nav
            ref={navLinksWrapRef}
            aria-label="Primary"
            className="hidden lg:flex relative items-center gap-1"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 rounded-full bg-[rgb(var(--elevated))] border border-[rgb(var(--border))] pointer-events-none"
              style={{
                width: `${navPillStyle.width}px`,
                transform: `translateX(${navPillStyle.left}px)`,
                opacity: navPillStyle.opacity,
                transition:
                  "transform 280ms var(--ease-out-expo), width 280ms var(--ease-out-expo), opacity 200ms ease",
              }}
            />
            {[
              { id: "features", key: "nav.features" as I18nKey },
              { id: "screenshots", key: "nav.screenshots" as I18nKey },
              { id: "how", key: "nav.how" as I18nKey },
              { id: "faq", key: "nav.faq" as I18nKey },
            ].map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  navItemRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                data-lang-fade
                className={`relative z-10 px-3.5 py-1.5 rounded-full text-[14.5px] font-medium no-underline whitespace-nowrap shrink-0 transition-colors ${
                  activeSection === item.id
                    ? "text-[rgb(var(--fg))]"
                    : "text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]"
                }`}
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              title={t("nav.langTooltip")}
              aria-label={t("nav.langTooltip")}
              className="icon-btn-al"
            >
              <Globe className="w-[17px] h-[17px]" strokeWidth={1.75} />
              <span className="hidden sm:inline">{langToggleLabel}</span>
            </button>

            <button
              type="button"
              onClick={cycleTheme}
              title={t("nav.themeTooltip")}
              aria-label={t("nav.themeTooltip")}
              className={`icon-btn-al ${themeSpin ? "theme-morph-spin" : ""}`}
            >
              <ThemeIcon className="w-[17px] h-[17px] theme-morph-icon" strokeWidth={1.75} />
            </button>

            <a
              href="#download"
              className="btn-al btn-al-primary btn-al-sm hidden sm:inline-flex"
            >
              <span>{t("nav.download")}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section
          id="top"
          className="relative overflow-x-clip py-[clamp(3rem,6.5vw,5.25rem)]"
        >
          {/* Fading pixel-grid + lerp emerald glow */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="hero-pixel-grid" />
            <div ref={heroGlowRef} className="hero-radial-glow" />
          </div>

          <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center">
            <div data-lang-fade>
              <div
                className="hero-enter text-[13.5px] font-medium text-[rgb(var(--muted))] flex items-center gap-2 flex-wrap mb-4"
                style={{ "--delay": "0ms" } as React.CSSProperties}
              >
                <span className="text-[rgb(var(--fg))] font-semibold">
                  {t("hero.tagline")}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[rgb(var(--accent))] font-semibold tabular-nums">
                  {t("meta.versionBadge")}
                </span>
              </div>

              <h1
                className="hero-enter m-0 mb-5 font-extrabold text-[clamp(2.4rem,5.4vw,4.15rem)] leading-[1.08]"
                style={
                  {
                    "--delay": "60ms",
                    textWrap: "balance",
                  } as React.CSSProperties
                }
              >
                {t("hero.title")}
              </h1>

              <p
                className="hero-enter m-0 mb-7 text-[rgb(var(--muted))] text-[clamp(1rem,1.35vw,1.125rem)] max-w-[540px]"
                style={{ "--delay": "120ms" } as React.CSSProperties}
              >
                {t("hero.subtitle")}
              </p>

              <div
                className="hero-enter flex flex-wrap items-center gap-3 mb-6"
                style={{ "--delay": "180ms" } as React.CSSProperties}
              >
                <MagneticDownloadButton
                  id="hero-download-btn"
                  reducedMotion={reducedMotion}
                  isTouch={isTouch}
                >
                  <WindowsIcon />
                  <span>{t("hero.downloadCta")}</span>
                  <span
                    dir="ltr"
                    className="text-[12px] font-medium opacity-85 ps-2 border-s border-current tabular-nums"
                  >
                    {FILE_SIZE_TEXT ? `${VERSION} · ${FILE_SIZE_TEXT}` : VERSION}
                  </span>
                </MagneticDownloadButton>

                <a
                  href="#features"
                  className="btn-al btn-al-ghost btn-al-lg"
                >
                  <span>{t("hero.exploreCta")}</span>
                  <ArrowRight className="w-4 h-4 icon-trail dir-flip" strokeWidth={1.75} />
                </a>
              </div>

              <div
                className="hero-enter flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium text-[rgb(var(--muted))]"
                style={{ "--delay": "240ms" } as React.CSSProperties}
              >
                <span>{t("hero.pill2")}</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr">Rust + Tauri 2</span>
              </div>
            </div>

            {/* Interactive Code-Drawn Launcher Mockup */}
            <div
              className="hero-enter"
              style={{ "--delay": "150ms" } as React.CSSProperties}
            >
              <HeroMockup t={t} reducedMotion={reducedMotion} isTouch={isTouch} />
            </div>
          </div>
        </section>

        {/* WHY AMIRLAUNCHER STRIP */}
        <section className="py-6 sm:py-8" aria-label="Highlights">
          <div className="site-container">
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 rounded-[1.25rem] border border-[rgb(var(--border))] bg-[rgb(var(--surface))] reveal"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              {[
                { val: "why.1.val" as I18nKey, label: "why.1.label" as I18nKey },
                { val: "why.2.val" as I18nKey, label: "why.2.label" as I18nKey },
                { val: "why.3.val" as I18nKey, label: "why.3.label" as I18nKey },
                { val: "why.4.val" as I18nKey, label: "why.4.label" as I18nKey },
              ].map((item) => (
                <div key={item.val} className="text-center py-1" data-lang-fade>
                  <div className="text-[1.125rem] font-bold text-[rgb(var(--fg))] tabular-nums">
                    {t(item.val)}
                  </div>
                  <div className="text-[0.85rem] text-[rgb(var(--muted))] mt-0.5">
                    {t(item.label)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES (BENTO GRID) */}
        <div data-lang-fade>
          <FeaturesBento t={t} reducedMotion={reducedMotion} isTouch={isTouch} />
        </div>

        {/* SCREENSHOTS (TABBED SHOWCASE) */}
        <div data-lang-fade>
          <ScreenshotShowcase t={t} lang={lang} />
        </div>

        {/* HOW IT WORKS (3-STEP SELF-DRAWING TIMELINE) */}
        <section className="py-[clamp(4.5rem,8vw,7.5rem)]" id="how">
          <div className="site-container">
            <div className="text-center max-w-[640px] mx-auto mb-12 reveal" data-lang-fade>
              <div className="text-[13px] font-semibold text-[rgb(var(--accent))] mb-2.5">
                {t("how.eyebrow")}
              </div>
              <h2
                className="m-0 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.2]"
                style={{ textWrap: "balance" }}
              >
                {t("how.title")}
              </h2>
            </div>

            <div
              ref={stepsWrapRef}
              className={`relative ${stepsDrawn ? "steps-drawn" : ""}`}
              data-lang-fade
            >
              {/* Connecting line that draws on scroll */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[46px] inset-x-[15%] h-[2px] bg-[rgb(var(--border))]"
              >
                <div className="steps-line-fill" />
              </div>

              <ol className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    num: "how.s1.num" as I18nKey,
                    title: "how.s1.title" as I18nKey,
                    desc: "how.s1.desc" as I18nKey,
                    delay: "0ms",
                  },
                  {
                    num: "how.s2.num" as I18nKey,
                    title: "how.s2.title" as I18nKey,
                    desc: "how.s2.desc" as I18nKey,
                    delay: "90ms",
                  },
                  {
                    num: "how.s3.num" as I18nKey,
                    title: "how.s3.title" as I18nKey,
                    desc: "how.s3.desc" as I18nKey,
                    delay: "180ms",
                  },
                ].map((step) => (
                  <li
                    key={step.num}
                    className="relative p-6 rounded-[1.25rem] border border-[rgb(var(--border))] bg-[rgb(var(--surface))] text-center reveal"
                    style={{ "--reveal-delay": step.delay } as React.CSSProperties}
                  >
                    <span className="w-11 h-11 mx-auto mb-4 rounded-full bg-[rgb(var(--accent))] text-[rgb(var(--accent-fg))] grid place-items-center font-extrabold text-[1.08rem] relative z-10">
                      {t(step.num)}
                    </span>
                    <h3 className="m-0 mb-2 text-[1.1rem] font-bold">
                      {t(step.title)}
                    </h3>
                    <p className="m-0 text-[rgb(var(--muted))] text-[0.935rem]">
                      {t(step.desc)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* DOWNLOAD */}
        <div data-lang-fade>
          <DownloadSection t={t} reducedMotion={reducedMotion} isTouch={isTouch} />
        </div>

        {/* FAQ */}
        <div data-lang-fade>
          <FaqAccordion t={t} />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[rgb(var(--border))] bg-[rgb(var(--surface)/0.5)] pt-12 pb-10">
        <div className="site-container">
          <div className="flex flex-wrap justify-between items-center gap-6 pb-8 border-b border-[rgb(var(--border))]">
            <div>
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-[rgb(var(--fg))] no-underline font-bold text-[1.05rem]"
              >
                <BrandLogo className="w-7 h-7" />
                <span dir="ltr">AmirLauncher</span>
              </a>
              <p
                className="m-0 mt-2 text-[0.875rem] text-[rgb(var(--muted))] max-w-[300px]"
                data-lang-fade
              >
                {t("footer.desc")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5" data-lang-fade>
              {[
                { href: "#features", key: "nav.features" as I18nKey, external: false },
                { href: "#screenshots", key: "nav.screenshots" as I18nKey, external: false },
                { href: "#how", key: "nav.how" as I18nKey, external: false },
                { href: "#faq", key: "nav.faq" as I18nKey, external: false },
                { href: RELEASES_URL, key: "footer.releases" as I18nKey, external: true },
              ]
                .filter((link) => !link.external || isConfigured(link.href))
                .map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href === "#") e.preventDefault();
                  }}
                  target={link.external && link.href !== "#" ? "_blank" : undefined}
                  rel={link.external && link.href !== "#" ? "noopener noreferrer" : undefined}
                  className="underline-link"
                >
                  {t(link.key)}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t("nav.langTooltip")}
                className="icon-btn-al"
              >
                <Globe className="w-4 h-4" strokeWidth={1.75} />
                <span>{langToggleLabel}</span>
              </button>
              <button
                type="button"
                onClick={cycleTheme}
                aria-label={t("nav.themeTooltip")}
                className={`icon-btn-al ${themeSpin ? "theme-morph-spin" : ""}`}
              >
                <ThemeIcon className="w-4 h-4 theme-morph-icon" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div
            className="pt-6 flex flex-wrap justify-between gap-3 text-[0.8125rem] text-[rgb(var(--muted))]"
            data-lang-fade
          >
            <p className="m-0">{t("footer.disclaimer")}</p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="tabular-nums" dir="ltr">
                © {new Date().getFullYear()} AmirLauncher
              </span>
              <span aria-hidden="true">·</span>
              <span>{t("footer.credit")}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
