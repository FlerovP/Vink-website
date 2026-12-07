"use client";

import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site";
import { useMoney } from "./money";

/** ₸ / $ switch. Hidden when the exchange-rate feed has no KZT. */
export function CurrencyToggle({ className = "" }: { className?: string }) {
  const { currency, setCurrency, hasKZT } = useMoney();
  const t = useTranslations("home.common");
  if (!hasKZT) return null;
  const opts = [
    { code: "KZT", label: "₸" },
    { code: "USD", label: "$" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label={t("currency")}
      className={`inline-flex rounded-full bg-soft p-[3px] ${className}`}
    >
      {opts.map((o) => {
        const on = currency === o.code;
        return (
          <button
            key={o.code}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setCurrency(o.code)}
            className={`min-w-9 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
              on ? "bg-white text-ink shadow-[0_1px_3px_rgba(10,22,40,0.12)]" : "text-muted hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Primary CTA. The app is not published yet, so the link is a placeholder. */
export function DownloadButton({
  label,
  size = "lg",
  tone = "brand",
  className = "",
}: {
  label: string;
  size?: "md" | "lg";
  tone?: "brand" | "white";
  className?: string;
}) {
  const sizes = size === "lg" ? "h-14 px-8 text-[17px]" : "h-11 px-5 text-[15px]";
  const tones =
    tone === "brand"
      ? "bg-brand text-white hover:bg-brand-deep"
      : "bg-white text-ink hover:bg-soft";
  return (
    <a
      href={siteConfig.appLinks.download}
      className={`inline-flex items-center justify-center rounded-full font-bold transition-colors ${sizes} ${tones} ${className}`}
    >
      {label}
    </a>
  );
}

export function SectionHeading({
  title,
  lead,
  className = "",
}: {
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-[34px] leading-[1.05] sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] text-ink">
        {title}
      </h2>
      {lead && (
        <p className="mt-4 sm:mt-5 max-w-2xl text-[17px] sm:text-xl leading-relaxed text-muted">{lead}</p>
      )}
    </div>
  );
}

export function Footnote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[13px] leading-relaxed text-[#7D8BA0] ${className}`}>{children}</p>;
}
