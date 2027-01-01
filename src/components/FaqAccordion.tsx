import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { I18nKey } from "../i18n";

interface FaqAccordionProps {
  t: (key: I18nKey) => string;
}

const FAQ_ITEMS: { q: I18nKey; a: I18nKey }[] = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
  { q: "faq.q5", a: "faq.a5" },
  { q: "faq.q6", a: "faq.a6" },
  { q: "faq.q7", a: "faq.a7" },
  { q: "faq.q8", a: "faq.a8" },
  { q: "faq.q9", a: "faq.a9" },
];

export function FaqAccordion({ t }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-[clamp(4.5rem,8vw,7.5rem)]" id="faq">
      <div className="site-container-narrow">
        <div className="text-center max-w-[600px] mx-auto mb-12 reveal">
          <div className="text-[13px] font-semibold text-[rgb(var(--accent))] mb-2.5">
            {t("faq.eyebrow")}
          </div>
          <h2
            className="m-0 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.2]"
            style={{ textWrap: "balance" }}
          >
            {t("faq.title")}
          </h2>
        </div>

        <div className="flex flex-col gap-3 reveal">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-[rgb(var(--surface))] overflow-hidden transition-colors ${
                  isOpen
                    ? "acc-item-open border-[rgb(var(--accent)/0.45)]"
                    : "border-[rgb(var(--border))]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-semibold text-[1rem] text-[rgb(var(--fg))] cursor-pointer"
                >
                  <span>{t(item.q)}</span>
                  <ChevronDown
                    className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[rgb(var(--accent))]"
                        : "text-[rgb(var(--muted))]"
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
                <div className="acc-panel" id={`faq-panel-${idx}`}>
                  <div className="overflow-hidden">
                    <p className="m-0 px-5 pb-4 text-[0.94rem] text-[rgb(var(--muted))]">
                      {t(item.a)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
