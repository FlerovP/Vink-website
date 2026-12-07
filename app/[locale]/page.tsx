import { setRequestLocale } from "next-intl/server";
import { fetchRates } from "@/lib/rates";
import { fetchExchangeRates } from "@/lib/currency";
import { EXAMPLE_ROUTE, POPULAR_EN, POPULAR_RU } from "@/lib/destinations";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import SiteHeader from "@/components/home/SiteHeader";
import HeroBoard from "@/components/home/HeroBoard";
import BalanceStory from "@/components/home/BalanceStory";
import TripCalculator, { type CountryPrice } from "@/components/home/TripCalculator";
import Reasons from "@/components/home/Reasons";
import TariffBoard from "@/components/home/TariffBoard";
import PhoneAndSetup from "@/components/home/PhoneAndSetup";
import { About, Faq, FinalCta, SiteFooter } from "@/components/home/AboutFaqCta";

export const revalidate = 60;

const CURRENCIES = ["KZT", "USD"];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [allRates, exchangeRates] = await Promise.all([fetchRates(), fetchExchangeRates()]);

  const prices: Record<string, number> = {};
  const countries: CountryPrice[] = allRates.map((r) => {
    prices[r.country] = r.pricePerGB;
    return {
      country: r.country,
      nameRu: r.countryRu,
      nameEn: r.country,
      min: r.pricePerGB,
      max: r.maxPricePerGB ?? r.pricePerGB,
      ops: r.operatorCount,
    };
  });
  const popular = locale === "ru" ? POPULAR_RU : POPULAR_EN;
  const rateDate = new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Almaty",
  }).format(new Date());

  return (
    <CurrencyProvider
      exchangeRates={exchangeRates}
      defaultCurrency={locale === "ru" ? "KZT" : "USD"}
      allowed={CURRENCIES}
    >
      <div className="relative z-10 bg-white">
        <SiteHeader />
        <main>
          <HeroBoard prices={prices} countriesCount={countries.length} rateDate={rateDate} />
          <BalanceStory prices={prices} rateDate={rateDate} />
          <TripCalculator countries={countries} popular={popular} />
          <Reasons />
          <TariffBoard countries={countries} popular={popular} rateDate={rateDate} />
          <PhoneAndSetup />
          <About />
          <Faq minTopUpUsd={EXAMPLE_ROUTE.topUpUsd} />
          <FinalCta minTopUpUsd={EXAMPLE_ROUTE.topUpUsd} />
        </main>
        <SiteFooter />
      </div>
    </CurrencyProvider>
  );
}
