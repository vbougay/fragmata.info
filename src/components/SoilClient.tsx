"use client";

import React from 'react';
import Link from 'next/link';
import { FileText, Info } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import {
  Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { SeasonRangeChart, RainToWetUpChart, dayLabel } from '@/components/SoilCharts';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/utils/translations';
import { getArticleBySlug } from '@/utils/articles';
import { defaultLocale } from '@/utils/locale';
import { SOIL_SEASON } from '@/utils/soilMoistureSeason';
import { bandOf, BANDS, WET_UP_MEDIAN_MM, type BandKey } from '@/utils/soilMoistureData';

// The history (storms, yield by wetness, wet-up by season) lives in this article.
const ARTICLE_SLUG = '2026-12-08-the-sponge';

const ordinal = (n: number) => `${n}${[11, 12, 13].includes(n % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

const TEXT = {
  en: {
    nav: 'Soil moisture',
    title: 'How wet is the ground in Cyprus?',
    intro: 'Early in the season rain soaks into the ground before rivers run, so the dams can stand still after a wet spell. This page tracks that sponge across the island: how much water the top metre of soil holds now, how that compares with the same date in the last 40 years, and how much more rain it usually takes before storms start to reach the dams.',
    proto: 'Prototype. Updated along with the dam data.',
    topLabel: 'Top metre of soil',
    topSub: (rank: number, n: number, d: string) => `${rank === 1 ? 'Wettest' : `${ordinal(rank)} wettest`} for ${d} in ${n} years`,
    deepLabel: '28–100 cm layer',
    deepSub: (rank: number, n: number) => `${rank === 1 ? 'Wettest' : `${rank} of ${n}`} for the date in ${n} years. The slow layer: storms pay well once it fills.`,
    rainLabel: 'Rain since 1 October',
    rainSub: (mm: number) => `Wetting up usually takes about ${WET_UP_MEDIAN_MM} mm. ${mm >= WET_UP_MEDIAN_MM ? 'Past the usual mark.' : `About ${Math.round(WET_UP_MEDIAN_MM - mm)} mm to go, on a typical year.`}`,
    band: { dry: 'Dry', wetting: 'Wetting up', primed: 'Primed' } as Record<BandKey, string>,
    bandSub: { dry: 'Storms mostly soak in.', wetting: 'Storms start to reach the dams.', primed: 'Storms run off well.' } as Record<BandKey, string>,
    asOf: (d: string) => `Model estimate (ERA5-Land), not a measurement. Data to ${d}, about 6 days behind.`,
    seasonH: 'This season', keyH: 'How to read it', keyNote: 'Bands are for the top metre. Typical inflow to the main dams per 10 mm of rain, December–April storms since 1988; the same reading can still give very different storms.',
    keyYield: { dry: 'about 0.4–0.9 mln m³ per 10 mm', wetting: 'about 0.8–1.4 mln m³ per 10 mm', primed: 'about 2.3–4 mln m³ per 10 mm' } as Record<BandKey, string>,
    limitsH: 'What this can and cannot tell you',
    limits: [
      'It explains; it does not forecast. Once rivers are running, last month\u2019s inflow already says what the soil would add.',
      'It is island-wide. The model grid is too coarse to tell one dam\u2019s catchment from the next, and they move together anyway.',
      'It is a model. ERA5-Land is weather reanalysis run through a land model; no Cyprus soil sensors feed it. It cannot see the fractured Troodos rock, springs or aquifers.',
      'Rain here is ERA5 model rain, which can differ from official gauge totals storm by storm.',
    ],
    readArticle: 'Why wet ground matters: the sponge, storm by storm',
    method: 'Method: island mean of six ERA5-Land grid cells in the upper reaches of the main rivers; top metre = depth-weighted mean of the 0–7, 7–28 and 28–100 cm layers. calibrated to the 15-cell, capacity-weighted index of a study of 1988–2026, from which the storm and yield figures come.',
    attrib: 'Weather data by Open-Meteo.com',
  },
  el: {
    nav: 'Υγρασία εδάφους',
    title: 'Πόσο υγρό είναι το έδαφος στην Κύπρο;',
    intro: 'Στην αρχή της περιόδου η βροχή απορροφάται από το έδαφος πριν τρέξουν τα ποτάμια, γι\u2019 αυτό τα φράγματα μπορεί να μένουν ακίνητα μετά από βροχές. Η σελίδα αυτή παρακολουθεί το σφουγγάρι σε όλο το νησί: πόσο νερό κρατά τώρα το πρώτο μέτρο του εδάφους, πώς συγκρίνεται με την ίδια ημερομηνία τα τελευταία 40 χρόνια και πόση βροχή χρειάζεται συνήθως ακόμη για να αρχίσουν οι καταιγίδες να φτάνουν στα φράγματα.',
    proto: 'Πρωτότυπο. Ενημερώνεται μαζί με τα στοιχεία των φραγμάτων.',
    topLabel: 'Πρώτο μέτρο εδάφους',
    topSub: (rank: number, n: number, d: string) => `${rank === 1 ? 'Το πιο υγρό' : `${rank}ο από ${n}`} για τις ${d} σε ${n} χρόνια`,
    deepLabel: 'Στρώμα 28–100 cm',
    deepSub: (rank: number, n: number) => `${rank === 1 ? 'Το πιο υγρό' : `${rank}ο από ${n}`} για την εποχή. Το αργό στρώμα: όταν γεμίσει, οι καταιγίδες αποδίδουν.`,
    rainLabel: 'Βροχή από 1 Οκτωβρίου',
    rainSub: (mm: number) => `Για να υγρανθεί το έδαφος χρειάζονται συνήθως περίπου ${WET_UP_MEDIAN_MM} mm. ${mm >= WET_UP_MEDIAN_MM ? 'Πέρα από το συνηθισμένο όριο.' : `Απομένουν περίπου ${Math.round(WET_UP_MEDIAN_MM - mm)} mm σε μια τυπική χρονιά.`}`,
    band: { dry: 'Ξερό', wetting: 'Υγραίνεται', primed: 'Κορεσμένο' } as Record<BandKey, string>,
    bandSub: { dry: 'Οι καταιγίδες κυρίως απορροφώνται.', wetting: 'Οι καταιγίδες αρχίζουν να φτάνουν στα φράγματα.', primed: 'Οι καταιγίδες απορρέουν καλά.' } as Record<BandKey, string>,
    asOf: (d: string) => `Εκτίμηση μοντέλου (ERA5-Land), όχι μέτρηση. Στοιχεία ως τις ${d}, καθυστέρηση περίπου 6 ημερών.`,
    seasonH: 'Φετινή περίοδος', keyH: 'Πώς να το διαβάσετε', keyNote: 'Οι ζώνες αφορούν το πρώτο μέτρο. Τυπική εισροή στα κύρια φράγματα ανά 10 mm βροχής, καταιγίδες Δεκεμβρίου–Απριλίου από το 1988· η ίδια τιμή μπορεί να δώσει πολύ διαφορετικές καταιγίδες.',
    keyYield: { dry: 'περίπου 0.4–0.9 εκατ. κ.μ. ανά 10 mm', wetting: 'περίπου 0.8–1.4 εκατ. κ.μ. ανά 10 mm', primed: 'περίπου 2.3–4 εκατ. κ.μ. ανά 10 mm' } as Record<BandKey, string>,
    limitsH: 'Τι μπορεί και τι δεν μπορεί να πει',
    limits: [
      'Εξηγεί· δεν προβλέπει. Όταν τα ποτάμια τρέχουν, η εισροή του προηγούμενου μήνα λέει ήδη ό,τι θα πρόσθετε το έδαφος.',
      'Αφορά όλο το νησί. Το πλέγμα του μοντέλου είναι πολύ αραιό για να ξεχωρίσει τη λεκάνη ενός φράγματος από την άλλη, και κινούνται μαζί ούτως ή άλλως.',
      'Είναι μοντέλο. Το ERA5-Land είναι επανανάλυση καιρού μέσα από μοντέλο εδάφους· δεν το τροφοδοτούν αισθητήρες στην Κύπρο. Δεν βλέπει τα ρωγμώδη πετρώματα του Τροόδους, τις πηγές ή τους υδροφορείς.',
      'Η βροχή εδώ είναι βροχή του μοντέλου ERA5 και μπορεί να διαφέρει από τα επίσημα σύνολα των βροχομέτρων.',
    ],
    readArticle: 'Γιατί μετρά το υγρό έδαφος: το σφουγγάρι, καταιγίδα με καταιγίδα',
    method: 'Μέθοδος: μέσος όρος έξι κελιών ERA5-Land στα ανώτερα τμήματα των κύριων ποταμών· πρώτο μέτρο = σταθμισμένος μέσος των στρωμάτων 0–7, 7–28 και 28–100 cm. βαθμονομημένος στον δείκτη 15 κελιών, σταθμισμένο κατά χωρητικότητα, μιας μελέτης 1988–2026, από την οποία προέρχονται τα στοιχεία καταιγίδων και απόδοσης.',
    attrib: 'Δεδομένα καιρού από Open-Meteo.com',
  },
  ru: {
    nav: 'Влажность почвы',
    title: 'Насколько влажна почва на Кипре?',
    intro: 'В начале сезона дождь впитывается в почву раньше, чем потекут реки, поэтому после дождей уровень в дамбах может не меняться. Эта страница следит за «губкой» по всему острову: сколько воды держит верхний метр почвы сейчас, как это соотносится с той же датой за последние 40 лет и сколько ещё дождя обычно нужно, чтобы штормы начали доходить до дамб.',
    proto: 'Прототип. Обновляется вместе с данными по дамбам.',
    topLabel: 'Верхний метр почвы',
    topSub: (rank: number, n: number, d: string) => `${rank === 1 ? 'Самая влажная' : `${rank}-я из ${n}`} на ${d} за ${n} лет`,
    deepLabel: 'Слой 28–100 см',
    deepSub: (rank: number, n: number) => `${rank === 1 ? 'Самый влажный' : `${rank}-й из ${n}`} для этой даты. Медленный слой: когда он наполнен, штормы дают хороший приток.`,
    rainLabel: 'Осадки с 1 октября',
    rainSub: (mm: number) => `Чтобы почва намокла, обычно нужно около ${WET_UP_MEDIAN_MM} мм. ${mm >= WET_UP_MEDIAN_MM ? 'Обычный порог пройден.' : `В типичный год осталось около ${Math.round(WET_UP_MEDIAN_MM - mm)} мм.`}`,
    band: { dry: 'Сухо', wetting: 'Намокает', primed: 'Насыщена' } as Record<BandKey, string>,
    bandSub: { dry: 'Штормы в основном впитываются.', wetting: 'Штормы начинают доходить до дамб.', primed: 'Штормы хорошо стекают.' } as Record<BandKey, string>,
    asOf: (d: string) => `Оценка модели (ERA5-Land), не измерение. Данные по ${d}, отставание около 6 дней.`,
    seasonH: 'Этот сезон', keyH: 'Как это читать', keyNote: 'Уровни относятся к верхнему метру. Типичный приток в основные дамбы на 10 мм осадков, штормы декабря–апреля с 1988 года; при одном и том же значении штормы бывают очень разными.',
    keyYield: { dry: 'около 0.4–0.9 млн м³ на 10 мм', wetting: 'около 0.8–1.4 млн м³ на 10 мм', primed: 'около 2.3–4 млн м³ на 10 мм' } as Record<BandKey, string>,
    limitsH: 'Что это может и чего не может сказать',
    limits: [
      'Объясняет, но не прогнозирует. Когда реки уже текут, приток прошлого месяца уже говорит то, что добавила бы почва.',
      'Данные по острову в целом. Сетка модели слишком грубая, чтобы отличить водосбор одной дамбы от другой, да они и меняются вместе.',
      'Это модель. ERA5-Land — реанализ погоды, пропущенный через модель суши; кипрских датчиков почвы в ней нет. Она не видит трещиноватые породы Троодоса, родники и водоносные горизонты.',
      'Осадки здесь — модельные осадки ERA5, они могут отличаться от официальных данных по осадкомерам.',
    ],
    readArticle: 'Почему важна влажная почва: «губка», шторм за штормом',
    method: 'Метод: среднее по шести ячейкам ERA5-Land в верховьях основных рек; верхний метр — средневзвешенное по глубине слоёв 0–7, 7–28 и 28–100 см. откалибровано по индексу из 15 ячеек, взвешенному по ёмкости дамб, из исследования за 1988–2026, откуда взяты данные о штормах и отдаче.',
    attrib: 'Погодные данные Open-Meteo.com',
  },
};

export function SoilClient() {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const tx = TEXT[language];
  const s = SOIL_SEASON;
  const localePath = (path: string) => (language === defaultLocale ? path || '/' : `/${language}${path}`);
  const asOf = dayLabel(s.asOf, language);
  const band = bandOf(s.current.topNow);
  const article = getArticleBySlug(ARTICLE_SLUG);

  const tiles = [
    { label: tx.topLabel, value: s.current.topNow.toFixed(3), unit: 'm³/m³', sub: tx.topSub(s.rank.top, s.years, asOf), badge: tx.band[band], badgeSub: tx.bandSub[band] },
    { label: tx.deepLabel, value: s.current.deepNow.toFixed(3), unit: 'm³/m³', sub: tx.deepSub(s.rank.deep, s.years) },
    { label: tx.rainLabel, value: `${Math.round(s.current.rainSoFar)}`, unit: 'mm', sub: tx.rainSub(s.current.rainSoFar), meter: Math.min(1, s.current.rainSoFar / WET_UP_MEDIAN_MM) },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 mesh-background transition-colors duration-300">
      <Header hideDateNav />

      <main className="container mx-auto px-4 pb-16 max-w-5xl">
        <Breadcrumb className="mb-6 mt-2">
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href={localePath('/')}>{t('cyprus')}</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{tx.nav}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <p className="mb-3 inline-block rounded-md bg-amber-100 px-2 py-1 text-xs font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">{tx.proto}</p>
        <h1 className="text-3xl font-bold mb-3 text-foreground">{tx.title}</h1>
        <p className="text-base leading-relaxed text-muted-foreground mb-6">{tx.intro}</p>

        <div className="grid gap-4 sm:grid-cols-3 mb-3">
          {tiles.map(tile => (
            <Card key={tile.label} className="glass-card rounded-2xl">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{tile.label}</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">
                  {tile.value} <span className="text-base font-normal text-muted-foreground">{tile.unit}</span>
                </p>
                {tile.badge && (
                  <p className="mt-2 text-sm"><span className="rounded-md bg-water-100 px-2 py-0.5 font-medium text-water-800 dark:bg-water-900/50 dark:text-water-200">{tile.badge}</span> <span className="text-muted-foreground">{tile.badgeSub}</span></p>
                )}
                {tile.meter != null && (
                  <div className="mt-2 h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-2 rounded-full bg-water-500" style={{ width: `${Math.round(tile.meter * 100)}%` }} />
                  </div>
                )}
                <p className="mt-2 text-xs leading-snug text-muted-foreground">{tile.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mb-8 flex items-center gap-1.5 text-xs text-muted-foreground"><Info className="h-3.5 w-3.5 shrink-0" />{tx.asOf(asOf)}</p>

        <div className="space-y-8">
          <h2 className="text-xl font-semibold text-foreground">{tx.seasonH}</h2>
          <SeasonRangeChart />
          <RainToWetUpChart />

          <Card className="glass-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <h2 className="text-base font-semibold text-foreground mb-3">{tx.keyH}</h2>
              <dl className="grid gap-3 sm:grid-cols-3">
                {BANDS.map((b, i) => {
                  const lo = i === 0 ? null : BANDS[i - 1].below;
                  const range = lo == null ? `< ${b.below.toFixed(2)}` : b.below === Infinity ? `≥ ${lo.toFixed(2)}` : `${lo.toFixed(2)}–${b.below.toFixed(2)}`;
                  const isNow = b.key === band;
                  return (
                    <div key={b.key} className={`rounded-xl p-3 ${isNow ? 'bg-water-100 ring-1 ring-water-400 dark:bg-water-900/40' : 'bg-gray-100/60 dark:bg-gray-800/40'}`}>
                      <dt className="text-sm font-medium text-foreground">{tx.band[b.key]} <span className="font-normal tabular-nums text-muted-foreground">{range}</span></dt>
                      <dd className="mt-1 text-xs leading-snug text-muted-foreground">{tx.bandSub[b.key].replace(/\.$/, '')} ({tx.keyYield[b.key]}).</dd>
                    </div>
                  );
                })}
              </dl>
              <p className="mt-3 text-xs leading-snug text-muted-foreground">{tx.keyNote}</p>
            </CardContent>
          </Card>

          <Card className="glass-card rounded-2xl">
            <CardContent className="p-4 sm:p-5">
              <h2 className="text-base font-semibold text-foreground mb-3">{tx.limitsH}</h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                {tx.limits.map(l => <li key={l}>{l}</li>)}
              </ul>
            </CardContent>
          </Card>

          {article && !article.hidden && <Link href={localePath(`/articles/${ARTICLE_SLUG}`)} className="inline-flex items-center gap-2 text-sm text-water-600 dark:text-water-400 hover:underline">
            <FileText className="h-4 w-4" />{tx.readArticle}
          </Link>}

          <p className="text-xs leading-relaxed text-muted-foreground">
            {tx.method} <a href="https://open-meteo.com/" className="underline">{tx.attrib}</a>. Contains modified Copernicus Climate Change Service information 2026.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
