"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";
import { BOARD_SETS } from "@/lib/destinations";
import SplitFlap from "./SplitFlap";
import { useMoney } from "./money";
import { DownloadButton, Footnote } from "./ui";

const CITY_TILES = 9;
const PRICE_TILES = 5;
const ROTATE_MS = 7000;
/** rows start flipping one after another, top to bottom */
const ROW_STAGGER_MS = 140;

export default function HeroBoard({
  prices,
  countriesCount,
  rateDate,
}: {
  /** country → USD per GB (cheapest network) */
  prices: Record<string, number>;
  countriesCount: number;
  rateDate: string;
}) {
  const t = useTranslations("home.hero");
  const locale = useLocale();
  const reduced = useReducedMotion();
  const { tiles, fmt, currency, kztRate } = useMoney();
  const [setIndex, setSetIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  /* Only sets whose countries all have a price */
  const sets = useMemo(
    () => BOARD_SETS.map((s) => s.filter((c) => prices[c.country] != null)).filter((s) => s.length >= 3),
    [prices],
  );

  useEffect(() => {
    if (reduced || paused || sets.length < 2) return;
    const id = window.setInterval(() => setSetIndex((i) => (i + 1) % sets.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, sets.length]);

  const rows = sets[setIndex % Math.max(sets.length, 1)] ?? [];

  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 pt-8 sm:pt-12 lg:pt-14 pb-14 sm:pb-20">
        <h1 className="text-[46px] leading-[0.98] sm:text-7xl lg:text-[84px] font-extrabold tracking-[-0.035em] text-ink">
          {t("title1")}
          <br />
          <span className="text-brand">{t("title2")}</span>
        </h1>
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
          <p className="mt-5 sm:mt-6 max-w-xl text-[17px] sm:text-xl leading-relaxed text-muted">
            {t("lead", { count: countriesCount })}
          </p>
          <div className="hidden lg:flex shrink-0 items-center gap-7 mt-6">
            <DownloadButton label={t("cta")} />
            <a href="#rates" className="text-[17px] font-semibold text-ink hover:text-brand transition-colors">
              {t("allCountries", { count: countriesCount })} →
            </a>
          </div>
        </div>

        {/* Departure board */}
        <div
          className="mt-8 sm:mt-10 rounded-[20px] sm:rounded-[28px] bg-soft px-3.5 py-4 sm:px-7 sm:py-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex justify-between px-1 pb-3 sm:pb-3.5 text-[10px] sm:text-[13px] font-semibold tracking-[0.12em] text-[#8A97AA]">
            <span>{t("boardWhere")}</span>
            <span>{t("boardPrice")}</span>
          </div>
          <ul>
            {rows.map((c, r) => {
              const usd = prices[c.country];
              const city = locale === "ru" ? c.ru : c.en;
              return (
                <li
                  /* keyed by position, not country: the same tiles must stay
                     mounted so they flip from the old city to the new one */
                  key={r}
                  className="flex items-center justify-between border-t border-[#E1E7F0] py-[7px] sm:py-2.5 px-0.5 sm:px-1"
                >
                  <span className="sr-only">
                    {city}: {fmt(usd)} / 1 {locale === "ru" ? "ГБ" : "GB"}
                  </span>
                  <SplitFlap text={city} length={CITY_TILES} startDelay={r * ROW_STAGGER_MS} />
                  <SplitFlap
                    text={tiles(usd)}
                    length={PRICE_TILES}
                    variant="price"
                    align="right"
                    startDelay={r * ROW_STAGGER_MS + 250}
                  />
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-7 flex flex-col items-stretch gap-4 text-center lg:hidden">
          <DownloadButton label={t("cta")} />
          <a href="#rates" className="py-1 text-[17px] font-semibold text-ink">
            {t("allCountries", { count: countriesCount })} →
          </a>
        </div>

        <Footnote className="mt-6">
          {currency === "KZT"
            ? t("footnoteKzt", { date: rateDate, rate: kztRate.toFixed(2).replace(".", locale === "ru" ? "," : ".") })
            : t("footnoteUsd", { date: rateDate })}
        </Footnote>
      </div>
    </section>
  );
}
