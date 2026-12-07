"use client";

import { useLocale, useTranslations } from "next-intl";
import { EXAMPLE_ROUTE } from "@/lib/destinations";
import { useMoney } from "./money";
import { DownloadButton, Footnote, SectionHeading } from "./ui";

/** «One balance for every trip»: top-up → spend in Istanbul → rest for Tbilisi. */
export default function BalanceStory({
  prices,
  rateDate,
}: {
  prices: Record<string, number>;
  rateDate: string;
}) {
  const t = useTranslations("home.balance");
  const locale = useLocale();
  const { fmt, gb } = useMoney();
  const r = EXAMPLE_ROUTE;
  const p1 = prices[r.first.country];
  const p2 = prices[r.second.country];
  if (p1 == null || p2 == null) return null;

  const spent = r.first.gb * p1;
  const left = r.topUpUsd - spent;
  const gbSecond = left / p2;
  const city1 = locale === "ru" ? r.first.cityRu : r.first.cityEn;
  const city2 = locale === "ru" ? r.second.cityRu : r.second.cityEn;

  const steps = [
    { label: t("step1"), value: fmt(r.topUpUsd, { decimals: 0 }), note: t("step1Note"), accent: false },
    {
      label: t("step2", { city: city1 }),
      value: `−${fmt(spent)}`,
      note: t("step2Note", { gb: r.first.gb, price: fmt(p1) }),
      accent: false,
    },
    {
      label: t("step3", { city: city2 }),
      value: `≈ ${gb(gbSecond)} ${t("gb")}`,
      note: t("step3Note", { left: fmt(left), price: fmt(p2) }),
      accent: true,
    },
  ];

  return (
    <section id="how" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <SectionHeading title={t("title")} lead={t("lead")} />

        <ol className="mt-10 sm:mt-14 grid gap-4 sm:gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={i} className="relative rounded-3xl bg-soft p-6 sm:p-8">
              <span className="text-sm font-semibold text-muted">
                {String(i + 1).padStart(2, "0")} · {s.label}
              </span>
              <div
                className={`mt-4 text-[40px] sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums ${
                  s.accent ? "text-brand" : "text-ink"
                }`}
              >
                {s.value}
              </div>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-muted">{s.note}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] sm:text-base font-medium text-ink">{t("realtime")}</p>
          <DownloadButton label={t("cta")} className="sm:w-auto" />
        </div>
        <Footnote className="mt-5">{t("footnote", { date: rateDate })}</Footnote>
      </div>
    </section>
  );
}
