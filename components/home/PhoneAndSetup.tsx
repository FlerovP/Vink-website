import { useTranslations } from "next-intl";
import { DownloadButton, SectionHeading } from "./ui";

/** «Check your phone in 10 seconds» + «Three ways to install». */
export default function PhoneAndSetup() {
  const t = useTranslations("home.phone");
  const s = useTranslations("home.setup");
  const code = "*#06#";

  return (
    <>
      <section id="phones" className="scroll-mt-20 py-16 sm:py-24 bg-soft">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <SectionHeading title={t("title")} lead={t("lead")} />
            <ul className="mt-8 space-y-4 text-[17px] leading-relaxed text-ink">
              <li className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {t("iphone")}
              </li>
              <li className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {t("unlocked")}
              </li>
            </ul>
            <DownloadButton label={t("cta")} className="mt-9 w-full sm:w-auto" />
          </div>

          <div className="mt-10 lg:mt-0 rounded-3xl bg-white p-6 sm:p-10">
            <div className="text-sm font-semibold text-muted">{t("dial")}</div>
            <div className="mt-4 flex gap-1.5 sm:gap-2" aria-label={code}>
              {code.split("").map((ch, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="flap-tile is-price h-16 w-12 sm:h-20 sm:w-16 bg-brand text-3xl sm:text-4xl text-white"
                >
                  {ch}
                </span>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-soft px-5 py-4">
              <div className="text-sm text-muted">{t("screen")}</div>
              <div className="mt-1 font-mono text-[15px] sm:text-base font-semibold text-ink break-all">
                EID 89049032 0000 0000 0000 0000 0000 0000
              </div>
            </div>
            <p className="mt-4 text-[15px] text-muted">{t("eidHint")}</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
          <SectionHeading title={s("title")} lead={s("lead")} />
          <div className="mt-10 sm:mt-14 grid gap-4 sm:gap-5 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-3xl border border-line p-6 sm:p-8">
                <div className="text-sm font-semibold text-brand">{s(`items.${i}.tag`)}</div>
                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-ink">{s(`items.${i}.title`)}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{s(`items.${i}.text`)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-muted">{s("dataOnly")}</p>
        </div>
      </section>
    </>
  );
}
