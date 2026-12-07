"use client";

import { useLocale } from "next-intl";
import { useCurrency } from "@/components/CurrencyProvider";

/** Money helpers for the redesigned home page: only ₸ and $. */
export function useMoney() {
  const { currency, setCurrency, exchangeRates } = useCurrency();
  const locale = useLocale();
  const kztRate = exchangeRates.KZT;
  const isKZT = currency === "KZT" && !!kztRate;

  /** 1 385 ₸ / $0.60 */
  const fmt = (usd: number, opts: { decimals?: number } = {}) => {
    if (isKZT) {
      const n = Math.round(usd * kztRate);
      return `${groupThousands(n)} ₸`;
    }
    const d = opts.decimals ?? 2;
    const v = usd.toFixed(d);
    return `$${locale === "ru" ? v.replace(".", ",") : v}`;
  };

  /** Short string for split-flap tiles: "277₸" or "$0.60" */
  const tiles = (usd: number) => {
    if (isKZT) return `${Math.round(usd * kztRate)}₸`;
    return `$${usd.toFixed(2)}`;
  };

  /** GB amount rounded down, e.g. 1,7 / 1.7 */
  const gb = (value: number, digits = 1) => {
    const factor = 10 ** digits;
    const s = (Math.floor(value * factor) / factor).toFixed(digits);
    return locale === "ru" ? s.replace(".", ",") : s;
  };

  return {
    currency: isKZT ? "KZT" : "USD",
    setCurrency,
    hasKZT: !!kztRate,
    kztRate,
    fmt,
    tiles,
    gb,
  };
}

/** 12345 → "12 345" with a narrow no-break space */
export function groupThousands(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
