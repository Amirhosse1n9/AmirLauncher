import React, { useRef, useState } from "react";
import { DOWNLOAD_URL } from "../config";

interface MagneticDownloadButtonProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  reducedMotion: boolean;
  isTouch: boolean;
}

export function MagneticDownloadButton({
  children,
  className = "",
  id,
  onClick,
  reducedMotion,
  isTouch,
}: MagneticDownloadButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [downloading, setDownloading] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (isTouch || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = Math.max(-6, Math.min(6, (e.clientX - (rect.left + rect.width / 2)) * 0.14));
    const dy = Math.max(-6, Math.min(6, (e.clientY - (rect.top + rect.height / 2)) * 0.14));
    ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const handlePointerLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "dl-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      ref.current.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 700);
    }
    setDownloading(true);
    window.setTimeout(() => setDownloading(false), 900);

    if (DOWNLOAD_URL === "#") {
      e.preventDefault();
    }
    onClick?.(e);
  };

  return (
    <a
      ref={ref}
      id={id}
      href={DOWNLOAD_URL}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`btn-al btn-al-primary btn-al-lg ${downloading ? "is-downloading" : ""} ${className}`}
    >
      {children}
    </a>
  );
}
