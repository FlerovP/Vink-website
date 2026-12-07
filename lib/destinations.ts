/* Destinations shown on the split-flap board and in the popular lists.
   `country` must match CountryName in the rates feed (lib/rates.ts). */

export interface BoardCity {
  country: string;
  ru: string;
  en: string;
}

/* Three sets that rotate on the hero board (5 rows each). */
export const BOARD_SETS: BoardCity[][] = [
  [
    { country: "Turkey", ru: "СТАМБУЛ", en: "ISTANBUL" },
    { country: "United Kingdom", ru: "ЛОНДОН", en: "LONDON" },
    { country: "Italy", ru: "РИМ", en: "ROME" },
    { country: "Uzbekistan", ru: "ТАШКЕНТ", en: "TASHKENT" },
    { country: "Georgia", ru: "ТБИЛИСИ", en: "TBILISI" },
  ],
  [
    { country: "France", ru: "ПАРИЖ", en: "PARIS" },
    { country: "Spain", ru: "БАРСЕЛОНА", en: "BARCELONA" },
    { country: "Greece", ru: "АФИНЫ", en: "ATHENS" },
    { country: "Kyrgyzstan", ru: "БИШКЕК", en: "BISHKEK" },
    { country: "Thailand", ru: "БАНГКОК", en: "BANGKOK" },
  ],
  [
    { country: "Germany", ru: "БЕРЛИН", en: "BERLIN" },
    { country: "Egypt", ru: "КАИР", en: "CAIRO" },
    { country: "Vietnam", ru: "ХАНОЙ", en: "HANOI" },
    { country: "Armenia", ru: "ЕРЕВАН", en: "YEREVAN" },
    { country: "China", ru: "ПЕКИН", en: "BEIJING" },
  ],
];

/* Popular destinations for the tariffs list (marketer brief, block 5). */
export const POPULAR_RU = [
  "Turkey", "Georgia", "Egypt", "Vietnam", "Thailand", "China", "Uzbekistan", "Kyrgyzstan",
];
export const POPULAR_EN = [
  "Turkey", "France", "United Kingdom", "Spain", "Germany", "Italy", "Thailand", "Kazakhstan",
];

/* Example route for the «one balance» block and the calculator default. */
export const EXAMPLE_ROUTE = {
  topUpUsd: 5,
  first: { country: "Turkey", cityRu: "Стамбул", cityEn: "Istanbul", gb: 5 },
  second: { country: "Georgia", cityRu: "Тбилиси", cityEn: "Tbilisi" },
};
