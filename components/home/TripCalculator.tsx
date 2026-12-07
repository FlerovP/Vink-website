"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useMoney } from "./money";
import { DownloadButton, Footnote, SectionHeading } from "./ui";

export interface CountryPrice {
  country: string;
  nameRu: string;
  nameEn: string;
  min: number; // USD per GB
  max: number; // USD per GB
  ops: number;
}

export default function TripCalculator({
  countries,
  popular,
}: {
  countries: CountryPrice[];
  popular: string[];
}) {
  const t = useTranslations("home.calc");
  const locale = useLocale();
  const { fmt, gb: fmtGb } = useMoney();
  const name = (c: CountryPrice) => (locale === "ru" ? c.nameRu : c.nameEn);

  const sorted = useMemo(
    () => [...countries].sort((a, b) => name(a).localeCompare(name(b), locale)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [countries, locale],
  );
  const popularList = popular
    .map((k) => countries.find((c) => c.country === k))
    .filter(Boolean) as CountryPrice[];

  const [country, setCountry] = useState(popularList[0]?.country ?? sorted[0]?.country ?? "");
  const [gb, setGb] = useState(5);
  const c = countries.find((x) => x.country === country);
  if (!c) return null;

  const low = c.min * gb;
  const high = c.max * gb;
  const hasRange = c.ops > 1 && c.max > c.min * 1.02;

  return (
    <section id="calc" className="scroll-mt-20 py-16 sm:py-24 bg-soft">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 lg:grid lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:items-center">
        <SectionHeading title={t("title")} lead={t("lead")} />

        <div className="mt-10 lg:mt-0 rounded-3xl bg-white p-6 sm:p-9 shadow-[0_24px_60px_-28px_rgba(10,22,40,0.25)]">
          <label className="block text-sm font-semibold text-muted" htmlFor="calc-country">
            {t("country")}
          </label>
          <select
            id="calc-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="mt-2 w-full appearance-none rounded-2xl border border-line bg-white px-4 py-3.5 text-lg font-semibold text-ink focus:border-brand focus:outline-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235B6B82%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[right_16px_center] bg-no-repeat pr-12"
          >
            <optgroup label={t("popular")}>
              {popularList.map((p) => (
                <option key={`p-${p.country}`} value={p.country}>
                  {name(p)}
                </option>
              ))}
            </optgroup>
            <optgroup label={t("allCountries")}>
              {sorted.map((p) => (
                <option key={p.country} value={p.country}>
                  {name(p)}
                </option>
              ))}
            </optgroup>
          </select>

          <div className="mt-7 flex items-baseline justify-between">
            <label className="text-sm font-semibold text-muted" htmlFor="calc-gb">
              {t("gb")}
            </label>
            <span className="text-lg font-bold text-ink tabular-nums">
              {fmtGb(gb, gb % 1 ? 1 : 0)} {t("gbUnit")}
            </span>
          </div>
          <input
            id="calc-gb"
            type="range"
            min={1}
            max={20}
            step={0.5}
            value={gb}
            onChange={(e) => setGb(Number(e.target.value))}
            className="mt-3 w-full accent-[#2875FF]"
          />

          <div className="mt-8 border-t border-line pt-7">
            <div className="text-sm font-semibold text-muted">{t("result")}</div>
            <div className="mt-1 text-5xl sm:text-6xl font-extrabold tracking-[-0.03em] text-ink tabular-nums">
              {t("from")} {fmt(low)}
              <span className="text-brand">*</span>
            </div>
            {hasRange && (
              <p className="mt-2 text-[15px] text-muted">
                {t("range", { low: fmt(low), high: fmt(high) })}
              </p>
            )}
            <p className="mt-5 text-[15px] leading-relaxed text-ink">{t("hint")}</p>
            <DownloadButton label={t("cta")} className="mt-6 w-full sm:w-auto" />
            <Footnote className="mt-4">{t("footnote")}</Footnote>
          </div>
        </div>
      </div>
    </section>
  );
}
