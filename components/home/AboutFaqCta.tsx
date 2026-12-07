"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { useMoney } from "./money";
import { DownloadButton, SectionHeading } from "./ui";

const DOCS = [
  { key: "offer", href: "/offer" },
  { key: "refund", href: "/refund" },
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
] as const;

export function About() {
  const t = useTranslations("home.about");
  const d = useTranslations("home.docs");
  const co = siteConfig.company;
  return (
    <section className="py-16 sm:py-24 bg-soft">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <SectionHeading title={t("title")} />
          <p className="mt-5 max-w-2xl text-[17px] sm:text-xl leading-relaxed text-muted">
            {t("text", { bin: co.bin })}
          </p>
        </div>
        <div className="mt-10 lg:mt-0 rounded-3xl bg-white p-6 sm:p-9">
          <dl className="grid gap-5 text-[17px]">
            <div>
              <dt className="text-sm text-muted">{t("company")}</dt>
              <dd className="font-semibold text-ink">{t("companyValue", { bin: co.bin })}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t("email")}</dt>
              <dd>
                <a href={`mailto:${co.email}`} className="font-semibold text-brand hover:underline">
                  {co.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t("phone")}</dt>
              <dd className="font-semibold text-ink">{co.phone}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-[15px]">
            {DOCS.map((doc) => (
              <Link key={doc.key} href={doc.href} className="font-medium text-muted hover:text-ink underline-offset-4 hover:underline">
                {d(doc.key)}
              </Link>
            ))}
          </div>
          <a
            href={`mailto:${co.email}`}
            className="mt-7 inline-flex h-12 items-center rounded-full border-2 border-ink px-6 text-[15px] font-bold text-ink hover:bg-ink hover:text-white transition-colors"
          >
            {t("cta")}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ minTopUpUsd }: { minTopUpUsd: number }) {
  const t = useTranslations("home.faq");
  const { fmt } = useMoney();
  const [open, setOpen] = useState<number | null>(0);
  const count = 10;
  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading title={t("title")} />
        <div className="mt-10 border-t border-line">
          {Array.from({ length: count }, (_, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left"
                  >
                    <span className="text-lg sm:text-xl font-bold text-ink">{t(`items.${i}.q`)}</span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-soft text-ink transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p className="pb-6 pr-12 text-[17px] leading-relaxed text-muted">
                    {t(`items.${i}.a`, { minTopUp: fmt(minTopUpUsd, { decimals: 0 }) })}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ minTopUpUsd }: { minTopUpUsd: number }) {
  const t = useTranslations("home.final");
  const { fmt } = useMoney();
  return (
    <section id="download" className="scroll-mt-20 px-5 sm:px-8 lg:px-16 pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl rounded-[28px] sm:rounded-[36px] bg-brand px-6 py-14 sm:px-14 sm:py-20 text-white">
        <h2 className="text-[36px] leading-[1.03] sm:text-6xl font-extrabold tracking-[-0.03em]">{t("title")}</h2>
        <p className="mt-5 max-w-2xl text-[17px] sm:text-xl leading-relaxed text-white/80">
          {t("text", { minTopUp: fmt(minTopUpUsd, { decimals: 0 }) })}
        </p>
        <DownloadButton label={t("cta")} tone="white" className="mt-9 w-full sm:w-auto" />
      </div>
    </section>
  );
}

export function SiteFooter() {
  const t = useTranslations("home.footer");
  const d = useTranslations("home.docs");
  const locale = useLocale();
  const co = siteConfig.company;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 py-12 sm:py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="text-xl font-extrabold tracking-tight text-ink">
            VINK <span className="text-brand">SIM</span>
          </div>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{t("tagline")}</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-ink">{t("docs")}</div>
          <ul className="mt-3 space-y-2 text-[15px]">
            {DOCS.map((doc) => (
              <li key={doc.key}>
                <Link href={doc.href} className="text-muted hover:text-ink">
                  {d(doc.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-ink">{t("contacts")}</div>
          <ul className="mt-3 space-y-2 text-[15px] text-muted">
            <li>
              <a href={`mailto:${co.email}`} className="hover:text-ink">
                {co.email}
              </a>
            </li>
            <li>{co.phone}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 pb-10 text-[13px] text-[#7D8BA0]">
        © {new Date().getFullYear()} {locale === "ru" ? co.name : co.nameEn}, {t("legal", { bin: co.bin })}
      </div>
    </footer>
  );
}
