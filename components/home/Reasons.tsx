import { useTranslations } from "next-intl";
import { SectionHeading } from "./ui";

export default function Reasons() {
  const t = useTranslations("home.reasons");
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <SectionHeading title={t("title")} />
        <div className="mt-10 sm:mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-t-2 border-ink pt-6">
              <div className="flex gap-1" aria-hidden="true">
                {String(i + 1)
                  .padStart(2, "0")
                  .split("")
                  .map((d, k) => (
                    <span key={k} className="flap-tile is-price h-11 w-8 bg-brand text-2xl text-white">
                      {d}
                    </span>
                  ))}
              </div>
              <h3 className="mt-6 text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em] text-ink">
                {t(`items.${i}.title`)}
              </h3>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{t(`items.${i}.text`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
