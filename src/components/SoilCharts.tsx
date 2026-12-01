"use client";

/**
 * Charts for the soil moisture tracker page (PROTOTYPE), plus the shared marks
 * used by ArticleSoilCharts.tsx (the history charts for the article).
 *
 * All values are ERA5-Land model estimates via Open-Meteo, not measurements;
 * inflow is the WDD's. Static tables: src/utils/soilMoistureData.ts and
 * soilMoistureSeason.ts. Plain SVG in ChartFrame, as the article charts.
 */

import React, { useCallback, useState } from 'react';
import { ChartFrame } from '@/components/ChartFrame';
import { useLanguage } from '@/context/LanguageContext';
import { SOIL_SEASON } from '@/utils/soilMoistureSeason';
import { WET_UP, WET_UP_MEDIAN_MM, WET_UP_IQR_MM } from '@/utils/soilMoistureData';

export type Lang = 'en' | 'el' | 'ru';
export const L = <T,>(m: { en: T } & Partial<Record<Lang, T>>, lang: string): T => m[lang as Lang] ?? m.en;

export const ACCENT = '#2f7fd8';   // this season / deep layer
export const SHALLOW = '#d98b2b';  // 7–28 cm
export const RAIN = '#0f9d8a';     // inflow
export const MUTED = '#9aa0a8';
export const RECORD = '#d94f2b';
export const LAST = '#d98b2b';    // last season, dashed

export const fmt = (v: number, d = 1) => v.toFixed(d);

export const SOURCE = {
  en: 'Model estimate: ERA5-Land (Muñoz Sabater 2019, doi:10.24381/cds.e2161bac) via Open-Meteo.com. Contains modified Copernicus Climate Change Service information 2026.',
  el: 'Εκτίμηση μοντέλου: ERA5-Land (Muñoz Sabater 2019, doi:10.24381/cds.e2161bac) μέσω Open-Meteo.com. Περιέχει τροποποιημένες πληροφορίες της Υπηρεσίας Κλιματικής Αλλαγής Copernicus 2026.',
  ru: 'Оценка модели: ERA5-Land (Muñoz Sabater 2019, doi:10.24381/cds.e2161bac) через Open-Meteo.com. Содержит изменённые данные Службы изменения климата Copernicus 2026.',
};

export const MONTHS_SHORT: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  el: ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μάι', 'Ιουν', 'Ιουλ', 'Αυγ', 'Σεπ', 'Οκτ', 'Νοε', 'Δεκ'],
  ru: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
};
export const dayLabel = (iso: string, lang: string) => `${+iso.slice(8, 10)} ${L(MONTHS_SHORT, lang)[+iso.slice(5, 7) - 1]}`;
export const season = (y: number) => `${y}/${String(y + 1).slice(2)}`;

export const AxisText = (p: React.SVGProps<SVGTextElement>) => (
  <text {...p} className="fill-current text-[10px] tabular-nums text-gray-500 dark:text-gray-400" />
);
export const Note = (p: React.SVGProps<SVGTextElement>) => (
  <text {...p} className="fill-current text-[11px] font-medium tabular-nums text-gray-700 dark:text-gray-300" />
);
export const Grid = (p: React.SVGProps<SVGLineElement>) => (
  <line {...p} className="stroke-current text-gray-200 dark:text-gray-700" strokeWidth={1} />
);

export function useTip() {
  const [tip, setTip] = useState<{ x: number; y: number; html: string } | null>(null);
  const show = useCallback((e: React.MouseEvent, html: string) => setTip({ x: e.clientX, y: e.clientY, html }), []);
  const hide = useCallback(() => setTip(null), []);
  const node = tip ? (
    <div
      className="pointer-events-none fixed z-50 whitespace-nowrap rounded border border-gray-200 bg-white px-2 py-1 text-[11px] leading-relaxed tabular-nums text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
      style={{ left: Math.min(tip.x + 12, (typeof window !== 'undefined' ? window.innerWidth : 1e4) - 220), top: tip.y - 52 }}
      dangerouslySetInnerHTML={{ __html: tip.html }}
    />
  ) : null;
  return { show, hide, node };
}

/** Day index from 1 October of the season → x. */
const SEASON_DAYS = 212; // 1 Oct – 30 Apr
const monthTicks = [0, 31, 61, 92, 123, 151, 182]; // Oct..Apr starts (non-leap)
const monthIdx = [9, 10, 11, 0, 1, 2, 3];

/* ================= 1. This season against 40 years ================= */

export function SeasonRangeChart() {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const s = SOIL_SEASON;
  const cur = s.current.top, prev = s.previous.top;
  const lastI = cur.reduce<number>((a, v, i) => (v != null ? i : a), 0);

  const t = L({
    en: {
      title: `The ground is ${s.rank.top === 1 ? 'the wettest' : `the ${ordEn(s.rank.top)} wettest`} for the date in ${s.years} years`,
      sub: `How much water the top metre of soil holds across the island, day by day from 1 October. The darker grey band is the middle half of the ${s.years} seasons since ${s.firstYear}/${String(s.firstYear + 1).slice(2)}; the paler band runs from the driest to the wettest. Blue is this season, to ${dayLabel(s.asOf, 'en')}; the dashed line is last season, when the rivers only began to run in January.`,
      range: 'Middle half of past seasons', ext: 'Driest to wettest', now: `This season, ${season(s.current.year)}`, last: `Last season, ${season(s.previous.year)}`,
      unit: 'm³/m³',
    },
    el: {
      title: `Το έδαφος είναι ${s.rank.top === 1 ? 'το πιο υγρό' : `${s.rank.top}ο πιο υγρό`} για την εποχή εδώ και ${s.years} χρόνια`,
      sub: `Πόσο νερό κρατά το πρώτο μέτρο του εδάφους σε όλο το νησί, μέρα με τη μέρα από την 1η Οκτωβρίου. Η σκουρότερη γκρίζα ζώνη είναι το μεσαίο μισό των ${s.years} περιόδων από το ${s.firstYear}/${String(s.firstYear + 1).slice(2)}· η ανοιχτότερη εκτείνεται από την πιο ξερή ως την πιο υγρή. Μπλε η φετινή περίοδος, ως τις ${dayLabel(s.asOf, 'el')}· διακεκομμένη η περσινή, όταν τα ποτάμια άρχισαν να τρέχουν μόλις τον Ιανουάριο.`,
      range: 'Μεσαίο μισό προηγούμενων περιόδων', ext: 'Από την πιο ξερή ως την πιο υγρή', now: `Φετινή, ${season(s.current.year)}`, last: `Περσινή, ${season(s.previous.year)}`,
      unit: 'm³/m³',
    },
    ru: {
      title: `Почва — ${s.rank.top === 1 ? 'самая влажная' : `${s.rank.top}-я по влажности`} для этой даты за ${s.years} лет`,
      sub: `Сколько воды держит верхний метр почвы по всему острову, день за днём с 1 октября. Тёмно-серая полоса — средняя половина ${s.years} сезонов с ${s.firstYear}/${String(s.firstYear + 1).slice(2)}; светлая — от самого сухого до самого влажного. Синяя — нынешний сезон, по ${dayLabel(s.asOf, 'ru')}; пунктир — прошлый, когда реки потекли только в январе.`,
      range: 'Средняя половина прошлых сезонов', ext: 'От самого сухого до самого влажного', now: `Этот сезон, ${season(s.current.year)}`, last: `Прошлый сезон, ${season(s.previous.year)}`,
      unit: 'м³/м³',
    },
  }, language);

  const W = 1000, H = 360, m = { t: 20, r: 70, b: 34, l: 56 };
  const yMin = 0.12, yMax = 0.38;
  const x = (i: number) => m.l + (i / (SEASON_DAYS - 1)) * (W - m.l - m.r);
  const y = (v: number) => (H - m.b) - ((v - yMin) / (yMax - yMin)) * (H - m.b - m.t);
  const band = (lo: number[], hi: number[]) =>
    lo.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ') + ' ' +
    hi.map((v, i) => [i, v] as const).reverse().map(([i, v]) => `L${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ') + ' Z';
  const line = (vs: (number | null)[]) => vs.map((v, i) => (v == null ? '' : `${i && vs[i - 1] != null ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`)).join(' ');
  const c = s.climate;

  return (
    <>
      <ChartFrame name="soil-season" title={t.title} subtitle={t.sub} source={L(SOURCE, language)} height={H}
        legend={[{ color: ACCENT, label: t.now }, { color: LAST, label: t.last, dashed: true }, { color: 'rgba(154,160,168,0.55)', label: t.range }, { color: 'rgba(154,160,168,0.25)', label: t.ext }]}>
        {[0.15, 0.2, 0.25, 0.3, 0.35].map(v => (
          <g key={v}>
            <Grid x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} />
            <AxisText x={m.l - 8} y={y(v) + 3} textAnchor="end">{fmt(v, 2)}</AxisText>
          </g>
        ))}
        {monthTicks.map((d, i) => (
          <AxisText key={d} x={x(d)} y={H - m.b + 16} textAnchor="start">{L(MONTHS_SHORT, language)[monthIdx[i]]}</AxisText>
        ))}
        <path d={band(c.min, c.max)} fill={MUTED} opacity={0.12} />
        <path d={band(c.p25, c.p75)} fill={MUTED} opacity={0.3} />
        <path d={line(prev)} fill="none" stroke={LAST} strokeWidth={2} strokeDasharray="6 4" />
        <path d={line(cur)} fill="none" stroke={ACCENT} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={x(lastI)} cy={y(cur[lastI]!)} r={5} fill={ACCENT} />
        <Note x={x(lastI) + 9} y={y(cur[lastI]!) - 8}>{fmt(cur[lastI]!, 3)}</Note>
        {/* hover strip */}
        {Array.from({ length: SEASON_DAYS }, (_, i) => i).filter(i => i % 2 === 0).map(i => (
          <rect key={i} x={x(i) - 2.5} y={m.t} width={5} height={H - m.t - m.b} fill="transparent"
            onMouseMove={e => show(e, `<b>${dayLabel(s.dates[i], language)}</b><br/>${t.now}: ${cur[i] != null ? fmt(cur[i]!, 3) : '–'}<br/>${t.last}: ${prev[i] != null ? fmt(prev[i]!, 3) : '–'}<br/>${t.range}: ${fmt(c.p25[i], 3)}–${fmt(c.p75[i], 3)}`)}
            onMouseLeave={hide} />
        ))}
      </ChartFrame>
      {node}
    </>
  );
}

function ordEn(n: number) { return n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'); }

/* ================= 2. Rain towards wetting up ================= */

export function RainToWetUpChart() {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const s = SOIL_SEASON;
  const cur = s.current.rainCum, prev = s.previous.rainCum;
  const lastI = cur.reduce<number>((a, v, i) => (v != null ? i : a), 0);
  const now = cur[lastI] ?? 0;
  // When last season's top metre reached 0.24, from the study's index (so the article agrees).
  const wetDate = WET_UP.find(r => r.year === s.previous.year)?.date024;
  const wi = wetDate ? s.dates.findIndex(d => d.slice(5) === wetDate.slice(5)) : -1;
  const [lo, hi] = WET_UP_IQR_MM;

  const t = L({
    en: {
      title: now >= WET_UP_MEDIAN_MM ? `${Math.round(now)} mm since 1 October: past the usual wetting-up mark` : `${Math.round(now)} mm since 1 October, about ${Math.round(WET_UP_MEDIAN_MM - now)} mm short of the usual wetting-up mark`,
      sub: `Rain added up from 1 October. In a typical season the ground is wet enough for storms to start reaching the dams after about ${WET_UP_MEDIAN_MM} mm (shaded: ${lo}–${hi} mm, the middle half of 38 seasons). It is a rule of thumb, not a switch: where and how hard the rain falls matters too.`,
      now: `This season, ${season(s.current.year)}`, last: `Last season, ${season(s.previous.year)}`, band: `Usual wetting-up range, ${lo}–${hi} mm`,
      wet: 'last season wet up',
    },
    el: {
      title: now >= WET_UP_MEDIAN_MM ? `${Math.round(now)} mm από 1 Οκτωβρίου: πέρα από το συνηθισμένο όριο` : `${Math.round(now)} mm από 1 Οκτωβρίου, περίπου ${Math.round(WET_UP_MEDIAN_MM - now)} mm κάτω από το συνηθισμένο όριο`,
      sub: `Αθροιστική βροχή από την 1η Οκτωβρίου. Σε μια τυπική περίοδο το έδαφος υγραίνεται αρκετά ώστε οι καταιγίδες να αρχίσουν να φτάνουν στα φράγματα μετά από περίπου ${WET_UP_MEDIAN_MM} mm (σκιασμένο: ${lo}–${hi} mm, το μεσαίο μισό 38 περιόδων). Είναι εμπειρικός κανόνας, όχι διακόπτης: μετρά και πού και πόσο έντονα πέφτει η βροχή.`,
      now: `Φετινή, ${season(s.current.year)}`, last: `Περσινή, ${season(s.previous.year)}`, band: `Συνήθες εύρος, ${lo}–${hi} mm`,
      wet: 'πέρσι υγράνθηκε',
    },
    ru: {
      title: now >= WET_UP_MEDIAN_MM ? `${Math.round(now)} мм с 1 октября: обычный порог пройден` : `${Math.round(now)} мм с 1 октября, примерно на ${Math.round(WET_UP_MEDIAN_MM - now)} мм меньше обычного порога`,
      sub: `Осадки нарастающим итогом с 1 октября. В типичный сезон почва намокает настолько, что штормы начинают доходить до дамб, примерно после ${WET_UP_MEDIAN_MM} мм (затенено: ${lo}–${hi} мм, средняя половина 38 сезонов). Это эмпирическое правило, а не переключатель: важно и где, и как сильно идёт дождь.`,
      now: `Этот сезон, ${season(s.current.year)}`, last: `Прошлый сезон, ${season(s.previous.year)}`, band: `Обычный диапазон, ${lo}–${hi} мм`,
      wet: 'прошлый сезон намок',
    },
  }, language);

  // Oct–Jan is where wetting up happens; later months only push the lines off the top.
  const DAYS = 123;
  const W = 1000, H = 300, m = { t: 20, r: 70, b: 34, l: 50 };
  const yMax = 300;
  const x = (i: number) => m.l + (i / (DAYS - 1)) * (W - m.l - m.r);
  const y = (v: number) => (H - m.b) - (Math.min(v, yMax) / yMax) * (H - m.b - m.t);
  const line = (vs: (number | null)[]) => vs.slice(0, DAYS).map((v, i) => (v == null ? '' : `${i && vs[i - 1] != null ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`)).join(' ');

  return (
    <>
      <ChartFrame name="soil-rain-to-wet-up" title={t.title} subtitle={t.sub} source={`${L({ en: 'Rain: ERA5 model, island mean of six cells. Wetting-up range from the study.', el: 'Βροχή: μοντέλο ERA5, μέσος όρος έξι κελιών. Εύρος από τη μελέτη.', ru: 'Осадки: модель ERA5, среднее по шести ячейкам. Диапазон — из исследования.' }, language)} ${L(SOURCE, language)}`} height={H}
        legend={[{ color: ACCENT, label: t.now }, { color: LAST, label: t.last, dashed: true }, { color: 'rgba(154,160,168,0.45)', label: t.band }]}>
        {[0, 100, 200, 300].map(v => (
          <g key={v}><Grid x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} /><AxisText x={m.l - 8} y={y(v) + 3} textAnchor="end">{v}</AxisText></g>
        ))}
        <AxisText x={m.l} y={m.t - 6}>mm</AxisText>
        {monthTicks.slice(0, 4).map((d, i) => (
          <AxisText key={d} x={x(d)} y={H - m.b + 16}>{L(MONTHS_SHORT, language)[monthIdx[i]]}</AxisText>
        ))}
        <rect x={m.l} y={y(hi)} width={W - m.l - m.r} height={y(lo) - y(hi)} fill={MUTED} opacity={0.22} />
        <line x1={m.l} x2={W - m.r} y1={y(WET_UP_MEDIAN_MM)} y2={y(WET_UP_MEDIAN_MM)} stroke={MUTED} strokeWidth={1} />
        <AxisText x={W - m.r + 6} y={y(WET_UP_MEDIAN_MM) + 3}>{WET_UP_MEDIAN_MM} mm</AxisText>
        <path d={line(prev)} fill="none" stroke={LAST} strokeWidth={2} strokeDasharray="6 4" />
        {wi >= 0 && wi < DAYS && (
          <g>
            <circle cx={x(wi)} cy={y(prev[wi])} r={4} fill={LAST} />
            <Note x={x(wi) + 8} y={y(prev[wi]) + 14}>{t.wet}, {dayLabel(s.dates[wi], language)}</Note>
          </g>
        )}
        <path d={line(cur)} fill="none" stroke={ACCENT} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={x(lastI)} cy={y(now)} r={5} fill={ACCENT} />
        <Note x={x(lastI) + 9} y={y(now) - 8}>{Math.round(now)} mm</Note>
        {Array.from({ length: DAYS }, (_, i) => i).map(i => (
          <rect key={i} x={x(i) - 3.5} y={m.t} width={7} height={H - m.t - m.b} fill="transparent"
            onMouseMove={e => show(e, `<b>${dayLabel(s.dates[i], language)}</b><br/>${t.now}: ${cur[i] != null ? `${Math.round(cur[i]!)} mm` : '–'}<br/>${t.last}: ${Math.round(prev[i])} mm`)}
            onMouseLeave={hide} />
        ))}
      </ChartFrame>
      {node}
    </>
  );
}
