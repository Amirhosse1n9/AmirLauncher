import React from "react";

interface IconProps {
  className?: string;
}

/** Geometric "A" logo mark inside an emerald rounded square */
export function BrandLogo({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect width="32" height="32" rx="8" fill="rgb(var(--accent))" />
      <path
        d="M16 7.5 9 23.5h3.2l1.4-3.4h4.8l1.4 3.4H23L16 7.5Zm0 6.1 1.6 4h-3.2l1.6-4Z"
        fill="rgb(var(--accent-fg))"
      />
    </svg>
  );
}

export function WindowsIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 5.4 10.6 4.3v7.2H3V5.4Zm8.6-1.2L21 2.8v8.7h-9.4V4.2ZM3 12.5h7.6v7.2L3 18.6v-6.1Zm8.6 0H21v8.7l-9.4-1.4v-7.3Z"
      />
    </svg>
  );
}

export function AnimatedDownloadIcon({ className = "w-[18px] h-[18px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className="dl-arrow-anim" d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5" />
      <path d="M5 17.5v1.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1.5" />
    </svg>
  );
}

/** 4x4 pixel-art Minecraft-inspired avatar rendered with CSS grid */
export function PixelSkinAvatar({
  size = "sm",
  variant = 0,
}: {
  size?: "sm" | "lg";
  variant?: number;
}) {
  const palettes = [
    { hair: "#3b2d23", skin: "#d6a47e", eye: "#1d2633", shirt: "rgb(var(--accent))" },
    { hair: "#26323d", skin: "#e0b694", eye: "#1f4e5f", shirt: "#3b7ea1" },
    { hair: "#5a3825", skin: "#c9926b", eye: "#2d3b22", shirt: "#b87a3d" },
  ];
  const p = palettes[variant % palettes.length];
  const dim = size === "lg" ? "w-24 h-24 rounded-xl" : "w-11 h-11 rounded-lg";

  return (
    <div
      className={`grid grid-cols-4 overflow-hidden border border-[rgb(var(--border))] shrink-0 ${dim}`}
      aria-hidden="true"
    >
      <span style={{ backgroundColor: p.hair }} />
      <span style={{ backgroundColor: p.hair }} />
      <span style={{ backgroundColor: p.hair }} />
      <span style={{ backgroundColor: p.hair }} />
      <span style={{ backgroundColor: p.skin }} />
      <span style={{ backgroundColor: p.eye }} />
      <span style={{ backgroundColor: p.eye }} />
      <span style={{ backgroundColor: p.skin }} />
      <span style={{ backgroundColor: p.skin }} />
      <span style={{ backgroundColor: p.skin }} />
      <span style={{ backgroundColor: p.skin }} />
      <span style={{ backgroundColor: p.skin }} />
      <span style={{ backgroundColor: p.shirt, transition: "background-color 350ms ease" }} />
      <span style={{ backgroundColor: p.shirt, transition: "background-color 350ms ease" }} />
      <span style={{ backgroundColor: p.shirt, transition: "background-color 350ms ease" }} />
      <span style={{ backgroundColor: p.shirt, transition: "background-color 350ms ease" }} />
    </div>
  );
}
