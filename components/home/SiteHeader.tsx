"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { CurrencyToggle, DownloadButton } from "./ui";

const NAV = [
  { key: "rates", href: "#rates" },
  { key: "how", href: "#how" },
  { key: "phones", href: "#phones" },
  { key: "faq", href: "#faq" },
] as const;

function LangSwitch() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const other = locale === "en" ? "ru" : "en";
  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: other })}
      className="text-sm font-semibold text-muted hover:text-ink transition-colors"
      aria-label={other === "ru" ? "Русский" : "English"}
    >
      {other.toUpperCase()}
    </button>
  );
}

export default function SiteHeader() {
  const t = useTranslations("home.header");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-[0_1px_0_#E4E9F1]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-16">
        <a href="#top" className="text-lg sm:text-xl font-extrabold tracking-tight text-ink">
          VINK <span className="text-brand">SIM</span>
        </a>

        <nav className="hidden lg:flex items-center gap-9 text-[15px] font-medium text-muted">
          {NAV.map((n) => (
            <a key={n.key} href={n.href} className="hover:text-ink transition-colors">
              {t(`nav.${n.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <CurrencyToggle />
          <div className="hidden lg:flex items-center gap-5">
            <LangSwitch />
            <a href={siteConfig.appLinks.login} className="text-[15px] font-semibold text-ink hover:text-brand transition-colors">
              {t("login")}
            </a>
            <DownloadButton label={t("download")} size="md" />
          </div>
          <button
            type="button"
            className="lg:hidden -mr-2 p-2 text-ink"
            aria-label={t("menu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-white px-5 pb-6 pt-2">
          <nav className="flex flex-col">
            {NAV.map((n) => (
              <a
                key={n.key}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-semibold text-ink border-b border-line"
              >
                {t(`nav.${n.key}`)}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex items-center justify-between">
            <a href={siteConfig.appLinks.login} className="font-semibold text-ink">
              {t("login")}
            </a>
            <LangSwitch />
          </div>
          <DownloadButton label={t("download")} className="mt-5 w-full" />
        </div>
      )}
    </header>
  );
}
