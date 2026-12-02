import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import LegalPage from "@/components/LegalPage";
import RuContent, { meta as ruMeta } from "@/components/legal/refund/ru";
import EnContent, { meta as enMeta } from "@/components/legal/refund/en";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return locale === "ru" ? ruMeta : enMeta;
}

export default async function RefundPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const Content = locale === "ru" ? RuContent : EnContent;

  return (
    <LegalPage locale={locale}>
      <Content />
    </LegalPage>
  );
}
