/* ─── Types ─── */
export interface RawRate {
  PLMN: string;
  NetworkName: string;
  CountryName: string;
  DataRate: string; // USD per 1 MB
}

export interface CountryRate {
  country: string;
  countryRu: string;
  flag: string;
  pricePerGB: number; // USD per 1 GB (cheapest network in the country)
  maxPricePerGB?: number; // USD per 1 GB (most expensive network)
  operatorCount: number;
}

/* ─── Country → Flag Emoji map ─── */
const FLAGS: Record<string, string> = {
  "Afghanistan": "🇦🇫",
  "Albania": "🇦🇱",
  "Algeria": "🇩🇿",
  "Andorra": "🇦🇩",
  "Angola": "🇦🇴",
  "Anguilla": "🇦🇮",
  "Antigua and Barbuda": "🇦🇬",
  "Argentina": "🇦🇷",
  "Armenia": "🇦🇲",
  "Australia": "🇦🇺",
  "Austria": "🇦🇹",
  "Azerbaijan": "🇦🇿",
  "Bahamas": "🇧🇸",
  "Bahrain": "🇧🇭",
  "Bangladesh": "🇧🇩",
  "Barbados": "🇧🇧",
  "Belarus": "🇧🇾",
  "Belgium": "🇧🇪",
  "Belize": "🇧🇿",
  "Benin": "🇧🇯",
  "Bermuda": "🇧🇲",
  "Bhutan": "🇧🇹",
  "Bolivia": "🇧🇴",
  "Bosnia and Herzegovina": "🇧🇦",
  "Brazil": "🇧🇷",
  "British Virgin Islands": "🇻🇬",
  "Brunei": "🇧🇳",
  "Bulgaria": "🇧🇬",
  "Cambodia": "🇰🇭",
  "Cameroon": "🇨🇲",
  "Canada": "🇨🇦",
  "Cape Verde": "🇨🇻",
  "Cayman Islands": "🇰🇾",
  "Chad": "🇹🇩",
  "Chile": "🇨🇱",
  "China": "🇨🇳",
  "Colombia": "🇨🇴",
  "Congo Dem. Rep": "🇨🇩",
  "Congo Republic": "🇨🇬",
  "Costa Rica": "🇨🇷",
  "Croatia": "🇭🇷",
  "Cuba": "🇨🇺",
  "Curacao": "🇨🇼",
  "Cyprus": "🇨🇾",
  "Czech Republic": "🇨🇿",
  "Denmark": "🇩🇰",
  "Dominica": "🇩🇲",
  "Dominican Republic": "🇩🇴",
  "Ecuador": "🇪🇨",
  "Egypt": "🇪🇬",
  "El Salvador": "🇸🇻",
  "Estonia": "🇪🇪",
  "Eswatini": "🇸🇿",
  "Ethiopia": "🇪🇹",
  "Faroe Islands": "🇫🇴",
  "Fiji": "🇫🇯",
  "Finland": "🇫🇮",
  "France": "🇫🇷",
  "French Guiana": "🇬🇫",
  "French Polynesia": "🇵🇫",
  "Gabon": "🇬🇦",
  "Georgia": "🇬🇪",
  "Germany": "🇩🇪",
  "Ghana": "🇬🇭",
  "Gibraltar": "🇬🇮",
  "Greece": "🇬🇷",
  "Greenland": "🇬🇱",
  "Grenada": "🇬🇩",
  "Guadeloupe": "🇬🇵",
  "Guam": "🇬🇺",
  "Guatemala": "🇬🇹",
  "Guyana": "🇬🇾",
  "Honduras": "🇭🇳",
  "Hong Kong": "🇭🇰",
  "Hungary": "🇭🇺",
  "Iceland": "🇮🇸",
  "India": "🇮🇳",
  "Indonesia": "🇮🇩",
  "Iran": "🇮🇷",
  "Iraq": "🇮🇶",
  "Ireland": "🇮🇪",
  "Israel": "🇮🇱",
  "Italy": "🇮🇹",
  "Ivory Coast": "🇨🇮",
  "Jamaica": "🇯🇲",
  "Japan": "🇯🇵",
  "Jordan": "🇯🇴",
  "Kazakhstan": "🇰🇿",
  "Kenya": "🇰🇪",
  "Kosovo": "🇽🇰",
  "Kuwait": "🇰🇼",
  "Kyrgyzstan": "🇰🇬",
  "Laos": "🇱🇦",
  "Latvia": "🇱🇻",
  "Lesotho": "🇱🇸",
  "Liberia": "🇱🇷",
  "Liechtenstein": "🇱🇮",
  "Lithuania": "🇱🇹",
  "Luxembourg": "🇱🇺",
  "Macao China": "🇲🇴",
  "Macedonia": "🇲🇰",
  "Madagascar": "🇲🇬",
  "Malawi": "🇲🇼",
  "Malaysia": "🇲🇾",
  "Maldives": "🇲🇻",
  "Malta": "🇲🇹",
  "Mauritania": "🇲🇷",
  "Mauritius": "🇲🇺",
  "Mexico": "🇲🇽",
  "Moldova": "🇲🇩",
  "Monaco": "🇲🇨",
  "Mongolia": "🇲🇳",
  "Montenegro": "🇲🇪",
  "Montserrat": "🇲🇸",
  "Morocco": "🇲🇦",
  "Mozambique": "🇲🇿",
  "Nepal": "🇳🇵",
  "Netherlands": "🇳🇱",
  "Netherlands Antilles": "🇧🇶",
  "New Zealand": "🇳🇿",
  "Nicaragua": "🇳🇮",
  "Niger": "🇳🇪",
  "Nigeria": "🇳🇬",
  "Norway": "🇳🇴",
  "Oman": "🇴🇲",
  "Pakistan": "🇵🇰",
  "Panama": "🇵🇦",
  "Papua New Guinea": "🇵🇬",
  "Paraguay": "🇵🇾",
  "Peru": "🇵🇪",
  "Philippines": "🇵🇭",
  "Poland": "🇵🇱",
  "Portugal": "🇵🇹",
  "Puerto Rico": "🇵🇷",
  "Qatar": "🇶🇦",
  "Reunion": "🇷🇪",
  "Romania": "🇷🇴",
  "Russian Federation": "🇷🇺",
  "Rwanda": "🇷🇼",
  "Saint Kitts and Nevis": "🇰🇳",
  "Saint Lucia": "🇱🇨",
  "Saint Vincent and Grenadines": "🇻🇨",
  "Samoa": "🇼🇸",
  "Saudi Arabia": "🇸🇦",
  "Senegal": "🇸🇳",
  "Serbia": "🇷🇸",
  "Seychelles": "🇸🇨",
  "Singapore": "🇸🇬",
  "Slovakia": "🇸🇰",
  "Slovenia": "🇸🇮",
  "South Africa": "🇿🇦",
  "South Korea": "🇰🇷",
  "South Sudan": "🇸🇸",
  "Spain": "🇪🇸",
  "Sri Lanka": "🇱🇰",
  "Sudan": "🇸🇩",
  "Suriname": "🇸🇷",
  "Sweden": "🇸🇪",
  "Switzerland": "🇨🇭",
  "Taiwan": "🇹🇼",
  "Tajikistan": "🇹🇯",
  "Tanzania": "🇹🇿",
  "Thailand": "🇹🇭",
  "Tonga": "🇹🇴",
  "Trinidad and Tobago": "🇹🇹",
  "Tunisia": "🇹🇳",
  "Turkey": "🇹🇷",
  "Turks and Caicos Islands": "🇹🇨",
  "Uganda": "🇺🇬",
  "Ukraine": "🇺🇦",
  "United Arab Emirates": "🇦🇪",
  "United Kingdom": "🇬🇧",
  "United States": "🇺🇸",
  "Uruguay": "🇺🇾",
  "Uzbekistan": "🇺🇿",
  "Vanuatu": "🇻🇺",
  "Venezuela": "🇻🇪",
  "Vietnam": "🇻🇳",
  "Zambia": "🇿🇲",
  "Zimbabwe": "🇿🇼",
};

/* ─── Country → Russian name map ─── */
const NAMES_RU: Record<string, string> = {
  "Afghanistan": "Афганистан",
  "Albania": "Албания",
  "Algeria": "Алжир",
  "Andorra": "Андорра",
  "Angola": "Ангола",
  "Anguilla": "Ангилья",
  "Antigua and Barbuda": "Антигуа и Барбуда",
  "Argentina": "Аргентина",
  "Armenia": "Армения",
  "Australia": "Австралия",
  "Austria": "Австрия",
  "Azerbaijan": "Азербайджан",
  "Bahamas": "Багамы",
  "Bahrain": "Бахрейн",
  "Bangladesh": "Бангладеш",
  "Barbados": "Барбадос",
  "Belarus": "Беларусь",
  "Belgium": "Бельгия",
  "Belize": "Белиз",
  "Benin": "Бенин",
  "Bermuda": "Бермуды",
  "Bhutan": "Бутан",
  "Bolivia": "Боливия",
  "Bosnia and Herzegovina": "Босния и Герцеговина",
  "Brazil": "Бразилия",
  "British Virgin Islands": "Британские Виргинские острова",
  "Brunei": "Бруней",
  "Bulgaria": "Болгария",
  "Cambodia": "Камбоджа",
  "Cameroon": "Камерун",
  "Canada": "Канада",
  "Cape Verde": "Кабо-Верде",
  "Cayman Islands": "Каймановы острова",
  "Chad": "Чад",
  "Chile": "Чили",
  "China": "Китай",
  "Colombia": "Колумбия",
  "Congo Dem. Rep": "Конго ДР",
  "Congo Republic": "Конго",
  "Costa Rica": "Коста-Рика",
  "Croatia": "Хорватия",
  "Cuba": "Куба",
  "Curacao": "Кюрасао",
  "Cyprus": "Кипр",
  "Czech Republic": "Чехия",
  "Denmark": "Дания",
  "Dominica": "Доминика",
  "Dominican Republic": "Доминиканская Республика",
  "Ecuador": "Эквадор",
  "Egypt": "Египет",
  "El Salvador": "Сальвадор",
  "Estonia": "Эстония",
  "Eswatini": "Эсватини",
  "Ethiopia": "Эфиопия",
  "Faroe Islands": "Фарерские острова",
  "Fiji": "Фиджи",
  "Finland": "Финляндия",
  "France": "Франция",
  "French Guiana": "Французская Гвиана",
  "French Polynesia": "Французская Полинезия",
  "Gabon": "Габон",
  "Georgia": "Грузия",
  "Germany": "Германия",
  "Ghana": "Гана",
  "Gibraltar": "Гибралтар",
  "Greece": "Греция",
  "Greenland": "Гренландия",
  "Grenada": "Гренада",
  "Guadeloupe": "Гваделупа",
  "Guam": "Гуам",
  "Guatemala": "Гватемала",
  "Guyana": "Гайана",
  "Honduras": "Гондурас",
  "Hong Kong": "Гонконг",
  "Hungary": "Венгрия",
  "Iceland": "Исландия",
  "India": "Индия",
  "Indonesia": "Индонезия",
  "Iran": "Иран",
  "Iraq": "Ирак",
  "Ireland": "Ирландия",
  "Israel": "Израиль",
  "Italy": "Италия",
  "Ivory Coast": "Кот-д'Ивуар",
  "Jamaica": "Ямайка",
  "Japan": "Япония",
  "Jordan": "Иордания",
  "Kazakhstan": "Казахстан",
  "Kenya": "Кения",
  "Kosovo": "Косово",
  "Kuwait": "Кувейт",
  "Kyrgyzstan": "Кыргызстан",
  "Laos": "Лаос",
  "Latvia": "Латвия",
  "Lesotho": "Лесото",
  "Liberia": "Либерия",
  "Liechtenstein": "Лихтенштейн",
  "Lithuania": "Литва",
  "Luxembourg": "Люксембург",
  "Macao China": "Макао",
  "Macedonia": "Македония",
  "Madagascar": "Мадагаскар",
  "Malawi": "Малави",
  "Malaysia": "Малайзия",
  "Maldives": "Мальдивы",
  "Malta": "Мальта",
  "Mauritania": "Мавритания",
  "Mauritius": "Маврикий",
  "Mexico": "Мексика",
  "Moldova": "Молдова",
  "Monaco": "Монако",
  "Mongolia": "Монголия",
  "Montenegro": "Черногория",
  "Montserrat": "Монтсеррат",
  "Morocco": "Марокко",
  "Mozambique": "Мозамбик",
  "Nepal": "Непал",
  "Netherlands": "Нидерланды",
  "Netherlands Antilles": "Нидерландские Антилы",
  "New Zealand": "Новая Зеландия",
  "Nicaragua": "Никарагуа",
  "Niger": "Нигер",
  "Nigeria": "Нигерия",
  "Norway": "Норвегия",
  "Oman": "Оман",
  "Pakistan": "Пакистан",
  "Panama": "Панама",
  "Papua New Guinea": "Папуа — Новая Гвинея",
  "Paraguay": "Парагвай",
  "Peru": "Перу",
  "Philippines": "Филиппины",
  "Poland": "Польша",
  "Portugal": "Португалия",
  "Puerto Rico": "Пуэрто-Рико",
  "Qatar": "Катар",
  "Reunion": "Реюньон",
  "Romania": "Румыния",
  "Russian Federation": "Россия",
  "Rwanda": "Руанда",
  "Saint Kitts and Nevis": "Сент-Китс и Невис",
  "Saint Lucia": "Сент-Люсия",
  "Saint Vincent and Grenadines": "Сент-Винсент и Гренадины",
  "Samoa": "Самоа",
  "Saudi Arabia": "Саудовская Аравия",
  "Senegal": "Сенегал",
  "Serbia": "Сербия",
  "Seychelles": "Сейшелы",
  "Singapore": "Сингапур",
  "Slovakia": "Словакия",
  "Slovenia": "Словения",
  "South Africa": "ЮАР",
  "South Korea": "Южная Корея",
  "South Sudan": "Южный Судан",
  "Spain": "Испания",
  "Sri Lanka": "Шри-Ланка",
  "Sudan": "Судан",
  "Suriname": "Суринам",
  "Sweden": "Швеция",
  "Switzerland": "Швейцария",
  "Taiwan": "Тайвань",
  "Tajikistan": "Таджикистан",
  "Tanzania": "Танзания",
  "Thailand": "Таиланд",
  "Tonga": "Тонга",
  "Trinidad and Tobago": "Тринидад и Тобаго",
  "Tunisia": "Тунис",
  "Turkey": "Турция",
  "Turks and Caicos Islands": "Тёркс и Кайкос",
  "Uganda": "Уганда",
  "Ukraine": "Украина",
  "United Arab Emirates": "ОАЭ",
  "United Kingdom": "Великобритания",
  "United States": "США",
  "Uruguay": "Уругвай",
  "Uzbekistan": "Узбекистан",
  "Vanuatu": "Вануату",
  "Venezuela": "Венесуэла",
  "Vietnam": "Вьетнам",
  "Zambia": "Замбия",
  "Zimbabwe": "Зимбабве",
};

/* ─── Fallback rates (used when API is unavailable) ─── */
const FALLBACK_RATES: CountryRate[] = [
  { country: "Turkey", countryRu: "Турция", flag: "🇹🇷", pricePerGB: 0.82, operatorCount: 3 },
  { country: "Ukraine", countryRu: "Украина", flag: "🇺🇦", pricePerGB: 0.84, operatorCount: 2 },
  { country: "Bulgaria", countryRu: "Болгария", flag: "🇧🇬", pricePerGB: 0.88, operatorCount: 3 },
  { country: "France", countryRu: "Франция", flag: "🇫🇷", pricePerGB: 0.90, operatorCount: 4 },
  { country: "Germany", countryRu: "Германия", flag: "🇩🇪", pricePerGB: 0.91, operatorCount: 3 },
  { country: "United Kingdom", countryRu: "Великобритания", flag: "🇬🇧", pricePerGB: 0.91, operatorCount: 6 },
  { country: "Spain", countryRu: "Испания", flag: "🇪🇸", pricePerGB: 0.92, operatorCount: 3 },
  { country: "Kazakhstan", countryRu: "Казахстан", flag: "🇰🇿", pricePerGB: 1.08, operatorCount: 2 },
];

/* ─── Fetch and process rates ─── */
const API_URL = "https://imsimarket.com/js/data/alternative.rates.json";

export async function fetchRates(): Promise<CountryRate[]> {
  try {
    const res = await fetch(API_URL, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`API returned ${res.status}`);
    const raw: RawRate[] = await res.json();

    // Group by country, collect all rates
    const byCountry = new Map<
      string,
      { minRate: number; maxRate: number; count: number }
    >();

    for (const entry of raw) {
      const rate = parseFloat(entry.DataRate);
      if (isNaN(rate) || rate <= 0) continue;

      const existing = byCountry.get(entry.CountryName);
      if (existing) {
        existing.minRate = Math.min(existing.minRate, rate);
        existing.maxRate = Math.max(existing.maxRate, rate);
        existing.count += 1;
      } else {
        byCountry.set(entry.CountryName, { minRate: rate, maxRate: rate, count: 1 });
      }
    }

    // Convert to CountryRate array
    const rates: CountryRate[] = [];
    for (const [country, { minRate, maxRate, count }] of byCountry) {
      rates.push({
        country,
        countryRu: NAMES_RU[country] || country,
        flag: FLAGS[country] || "🏳️",
        pricePerGB: Math.round(minRate * 1024 * 100) / 100, // per GB, 2 decimals
        maxPricePerGB: Math.round(maxRate * 1024 * 100) / 100,
        operatorCount: count,
      });
    }

    // Sort by price ascending
    rates.sort((a, b) => a.pricePerGB - b.pricePerGB);

    return rates;
  } catch (e) {
    console.error("Failed to fetch rates, using fallback:", e);
    return FALLBACK_RATES;
  }
}

/* ─── Helper: get top N cheapest for popular countries ─── */
const POPULAR_COUNTRIES = [
  "United States",
  "United Kingdom",
  "Germany",
  "France",
  "Turkey",
  "United Arab Emirates",
  "Thailand",
  "Kazakhstan",
  "Spain",
  "Italy",
  "Japan",
  "South Korea",
];

export function getTopRates(
  allRates: CountryRate[],
  count: number = 8
): CountryRate[] {
  // Prioritize popular countries, then fill with cheapest
  const popular = POPULAR_COUNTRIES.map((name) =>
    allRates.find((r) => r.country === name)
  ).filter(Boolean) as CountryRate[];

  // Sort popular by price
  popular.sort((a, b) => a.pricePerGB - b.pricePerGB);

  if (popular.length >= count) return popular.slice(0, count);

  // Fill remaining from cheapest that aren't already included
  const popularSet = new Set(popular.map((r) => r.country));
  const remaining = allRates.filter((r) => !popularSet.has(r.country));
  return [...popular, ...remaining].slice(0, count);
}
