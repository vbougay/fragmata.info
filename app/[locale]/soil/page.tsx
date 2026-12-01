import type { Metadata } from "next";
import { SoilClient } from "@/components/SoilClient";
import type { Locale } from "@/utils/locale";

// PROTOTYPE: kept out of the sitemap and search until it is reviewed.
const titles: Record<Locale, string> = {
  en: "Soil Moisture in Cyprus: How Wet Is the Ground?",
  el: "Υγρασία Εδάφους στην Κύπρο: Πόσο Υγρό Είναι το Έδαφος;",
  ru: "Влажность почвы на Кипре: насколько влажна земля?",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = (locale as Locale) in titles ? (locale as Locale) : "en";
  return {
    title: `${titles[lang]} | Fragmata`,
    robots: { index: false, follow: false },
  };
}

export default function SoilPage() {
  return <SoilClient />;
}
