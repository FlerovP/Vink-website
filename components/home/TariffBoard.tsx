"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import SplitFlap from "./SplitFlap";
import { useMoney } from "./money";
import type { CountryPrice } from "./TripCalculator";
import { CurrencyToggle, Footnote, SectionHeading } from "./ui";

export default function TariffBoard({
  countries,
  popular,
  rateDate,
}: {
  countries: CountryPrice[];
  popular: string[];
  rateDate: string;
}) {
  const t = useTranslations("home.rates");
  const locale = useLocale();
  const { tiles, fmt } = useMoney();
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const name = (c: CountryPrice) => (locale === "ru" ? c.nameRu : c.nameEn);

  const byName = useMemo(
    () => [...countries].sort((a, b) => name(a).localeCompare(name(b), locale)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [countries, locale],
  );
  const popularList = useMemo(
    () => popular.map((k) => countries.find((c) => c.country === k)).filter(Boolean) as CountryPrice[],
    [countries, popular],
  );

  const q = query.trim().toLowerCase();
  const list = q
    ? byName.filter((c) => c.nameRu.toLowerCase().includes(q) || c.nameEn.toLowerCase().includes(q))
    : showAll
      ? byName
      : popularList;

  return (
    <section id="rates" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <SectionHeading title={t("title", { count: countries.length })} lead={t("lead")} />
          <div className="mt-8 lg:mt-0 flex items-center gap-3 lg:w-[420px] lg:shrink-0">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search")}
                aria-label={t("search")}
                className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-4 text-[16px] text-ink placeholder:text-muted focus:border-brand focus:outline-none"
              />
            </div>
            <CurrencyToggle />
          </div>
        </div>

        <div className="mt-8 sm:mt-10 rounded-[20px] sm:rounded-[28px] bg-soft px-4 py-3 sm:px-7 sm:py-5">
          <div className="hidden sm:flex justify-between px-1 pb-3 text-[13px] font-semibold tracking-[0.12em] text-[#8A97AA]">
            <span>{t("colCountry")}</span>
            <span>{t("colPrice")}</span>
          </div>
          {list.length === 0 ? (
            <p className="py-10 text-center text-[17px] text-muted">{t("empty")}</p>
          ) : (
            <ul className="sm:grid sm:grid-cols-2 sm:gap-x-10">
              {list.map((c) => (
                <li
                  key={c.country}
                  className="flex items-center justify-between gap-4 border-t border-[#E1E7F0] py-3 sm:py-3.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[17px] sm:text-lg font-bold text-ink">{name(c)}</div>
                    <div className="text-[13px] text-muted">{t("operators", { count: c.ops })}</div>
                  </div>
                  <span className="sr-only">{fmt(c.min)}</span>
                  <SplitFlap text={tiles(c.min)} length={5} variant="price" align="right" size="sm" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Footnote>{t("footnote", { date: rateDate })}</Footnote>
          {!q && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="shrink-0 self-start rounded-full border-2 border-ink px-6 py-3 text-[15px] font-bold text-ink hover:bg-ink hover:text-white transition-colors"
            >
              {showAll ? t("showPopular") : t("showAll", { count: countries.length })}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
