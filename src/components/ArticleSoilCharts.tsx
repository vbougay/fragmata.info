"use client";

/**
 * Charts for the soil moisture article (DRAFT): two storms, the 2025/26 storms as
 * soil glasses, the wetting front day by day, yield by
 * wetness, rain to wet up by season, and the summer reset. Static tables from
 * the research (src/utils/soilMoistureData.ts); ERA5-Land model estimates.
 */

import React from 'react';
import { ChartFrame } from '@/components/ChartFrame';
import { useLanguage } from '@/context/LanguageContext';
import { STORMS_2025_26, YIELD_BY_WETNESS, WET_UP, WET_UP_MEDIAN_MM, WET_UP_IQR_MM, ARTICLE_SEASON, SPONGE } from '@/utils/soilMoistureData';
import { FRONT_2025_26 } from '@/utils/soilMoistureFront';
import { L, ACCENT, SHALLOW, RAIN, MUTED, RECORD, fmt, season, dayLabel, SOURCE, AxisText, Note, Grid, useTip, MONTHS_SHORT } from '@/components/SoilCharts';

/** Storm names as the articles spell them. */
const stormName = (name: string, lang: string) => (name === 'Byron' && lang === 'ru' ? 'Байрон' : name);

/* ================= 2a. One number, two storms ================= */

export function TwoStormsChart() {
  const { language } = useLanguage();
  const byron = STORMS_2025_26.find(r => r.name === 'Byron')!;
  const march = STORMS_2025_26.find(r => r.start === '2026-03-18')!;
  const ratio = march.per10 / byron.per10;
  const t = L({
    en: {
      title: `Same 10 mm of rain, ${Math.round(ratio)} times the water`,
      sub: 'What every 10 mm of rain brought the 18 main dams in two storms of last winter. Byron fell on ground that had barely begun to wet; the March storm fell on soil that was soaked to a metre down.',
      rows: [
        { label: 'Storm Byron', when: '5–11 December 2025', ground: 'ground still dry' },
        { label: 'The March storm', when: '18–26 March 2026', ground: 'ground soaked' },
      ],
      unit: 'mln. m³ per 10 mm', each: 'Each square is about 0.25 mln. m³.',
    },
    el: {
      title: `Τα ίδια 10 mm βροχής, ${Math.round(ratio)} φορές περισσότερο νερό`,
      sub: 'Τι έφερε κάθε 10 mm βροχής στα 18 κύρια φράγματα σε δύο καταιγίδες του περσινού χειμώνα. Ο Byron έπεσε σε έδαφος που μόλις είχε αρχίσει να υγραίνεται· η καταιγίδα του Μαρτίου σε έδαφος μουσκεμένο ως ένα μέτρο βάθος.',
      rows: [
        { label: 'Καταιγίδα Byron', when: '5–11 Δεκεμβρίου 2025', ground: 'έδαφος ακόμη ξερό' },
        { label: 'Καταιγίδα Μαρτίου', when: '18–26 Μαρτίου 2026', ground: 'μουσκεμένο έδαφος' },
      ],
      unit: 'εκατ. κ.μ. ανά 10 mm', each: 'Κάθε τετράγωνο είναι περίπου 0.25 εκατ. κ.μ.',
    },
    ru: {
      title: `Те же 10 мм дождя — в ${Math.round(ratio)} раз больше воды`,
      sub: 'Сколько воды приносили 18 основным дамбам каждые 10 мм осадков в двух штормах прошлой зимы. Байрон пришёлся на почву, которая только начала намокать; мартовский шторм — на почву, промокшую на метр вглубь.',
      rows: [
        { label: 'Шторм Байрон', when: '5–11 декабря 2025', ground: 'почва ещё сухая' },
        { label: 'Мартовский шторм', when: '18–26 марта 2026', ground: 'почва промокла' },
      ],
      unit: 'млн. м³ на 10 мм', each: 'Каждый квадрат — около 0.25 млн. м³.',
    },
  }, language);

  const UNIT = 0.25, sq = 30, gap = 6;
  const W = 1000, rowH = 92, m = { t: 14, l: 250 };
  const H = m.t + 2 * rowH + 24;
  return (
    <ChartFrame name="soil-two-storms" title={t.title} subtitle={t.sub} source={`${L({ en: 'Inflow: Cyprus Water Development Department bulletins, 18 main dams, first day of the storm to 7 days after. Rain: ERA5 model, island mean.', el: 'Εισροή: δελτία Τμήματος Αναπτύξεως Υδάτων, 18 κύρια φράγματα, από την πρώτη μέρα της καταιγίδας ως 7 μέρες μετά. Βροχή: μοντέλο ERA5, μέσος όρος νησιού.', ru: 'Приток: бюллетени Департамента водного развития, 18 основных дамб, с первого дня шторма до 7 дней после. Осадки: модель ERA5, среднее по острову.' }, language)} ${L(SOURCE, language)}`} height={H} minWidth={560}>
      {[byron, march].map((r, i) => {
        const y = m.t + i * rowH;
        const n = Math.max(1, Math.round(r.per10 / UNIT));
        const wet = i === 1;
        return (
          <g key={r.start}>
            <text x={0} y={y + 20} className="fill-current text-[21px] font-semibold text-gray-900 dark:text-gray-100">{t.rows[i].label}</text>
            <AxisText x={0} y={y + 42}>{t.rows[i].when} · {fmt(r.rainMm, 0)} {language === 'ru' ? 'мм' : 'mm'}</AxisText>
            <text x={0} y={y + 62} className="fill-current text-[16px]" fill={wet ? ACCENT : SHALLOW} style={{ fill: wet ? ACCENT : SHALLOW }}>{t.rows[i].ground}</text>
            {Array.from({ length: n }, (_, k) => (
              <rect key={k} x={m.l + k * (sq + gap)} y={y + 6} width={sq} height={sq} rx={6} fill={RAIN} opacity={wet ? 1 : 0.6} />
            ))}
            <text x={m.l + n * (sq + gap) + 8} y={y + 26} className="fill-current text-[24px] font-semibold tabular-nums text-gray-900 dark:text-gray-100">{fmt(r.per10, 2)}</text>
            <AxisText x={m.l + n * (sq + gap) + 8} y={y + 48}>{t.unit}</AxisText>
          </g>
        );
      })}
      <AxisText x={m.l} y={H - 6}>{t.each}</AxisText>
    </ChartFrame>
  );
}

/* ================= 2b. Soil glasses, storm by storm ================= */

export function StormGlassesChart() {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const st = STORMS_2025_26;
  const t = L({
    en: {
      title: 'Last winter the deeper soil had to fill before the dams did',
      sub: 'Each storm of 2025/26 as two glasses: how full the upper soil (7–28 cm) and the layer below it (28–100 cm) were the night before. Underneath, what the 18 main dams took in for every 10 mm of rain. By late December the upper glass had filled fast while the lower one had barely moved, and storms still brought little. Once the lower glass filled, the dams started to fill too.',
      shallow: 'Upper soil, 7–28 cm', deep: 'Deeper soil, 28–100 cm', yield: 'Inflow per 10 mm of rain, mln. m³', unit: 'mln. m³',
      rain: 'rain', inflow: 'inflow', topFull: 'top filling,', bottomEmpty: 'bottom empty', dry: 'dry', wet: 'soaked',
    },
    el: {
      title: 'Πέρσι το βαθύτερο έδαφος έπρεπε να γεμίσει πριν από τα φράγματα',
      sub: 'Κάθε καταιγίδα του 2025/26 ως δύο ποτήρια: πόσο γεμάτο ήταν το ανώτερο έδαφος (7–28 cm) και το στρώμα από κάτω (28–100 cm) το προηγούμενο βράδυ. Από κάτω, τι πήραν τα 18 κύρια φράγματα για κάθε 10 mm βροχής. Στα τέλη Δεκεμβρίου το πάνω ποτήρι είχε γεμίσει γρήγορα ενώ το κάτω σχεδόν δεν είχε αλλάξει, και οι καταιγίδες έφερναν ακόμη λίγο νερό. Μόλις γέμισε το κάτω ποτήρι, άρχισαν να γεμίζουν και τα φράγματα.',
      shallow: 'Ανώτερο έδαφος, 7–28 cm', deep: 'Βαθύτερο έδαφος, 28–100 cm', yield: 'Εισροή ανά 10 mm βροχής, εκατ. κ.μ.', unit: 'εκατ. κ.μ.',
      rain: 'βροχή', inflow: 'εισροή', topFull: 'πάνω γεμίζει,', bottomEmpty: 'κάτω άδειο', dry: 'ξερό', wet: 'μουσκεμένο',
    },
    ru: {
      title: 'Прошлой зимой глубокий слой почвы должен был наполниться раньше дамб',
      sub: 'Каждый эпизод дождей 2025/26 — как два стакана: насколько были полны верхний слой почвы (7–28 см) и слой под ним (28–100 см) накануне. Внизу — сколько получили 18 основных дамб на каждые 10 мм осадков. К концу декабря верхний стакан быстро наполнился, а нижний почти не сдвинулся, и дожди приносили мало. Как только наполнился нижний, начали наполняться и дамбы.',
      shallow: 'Верхний слой, 7–28 см', deep: 'Нижний слой, 28–100 см', yield: 'Приток на 10 мм осадков, млн. м³', unit: 'млн. м³',
      rain: 'осадки', inflow: 'приток', topFull: 'верх наполняется,', bottomEmpty: 'низ пуст', dry: 'сухо', wet: 'промокло',
    },
  }, language);

  const W = 1000, H = 430, m = { l: 80, r: 2 };
  const col = (W - m.l - m.r) / st.length;
  const gT = 34, gH = 140, gW = 24;          // glasses
  const lo = 0.12, hi = 0.40;
  const fill = (v: number) => Math.max(2, ((v - lo) / (hi - lo)) * gH);
  const base = H - 24, bMax = 5, bH = 150;    // bars
  const by = (v: number) => (v / bMax) * bH;
  const gap = st.findIndex(r => r.start === '2025-12-21');

  return (
    <>
      <ChartFrame name="soil-storm-glasses" title={t.title} subtitle={t.sub} source={`${L(SOURCE, language)} ${L({ en: 'Inflow: Cyprus Water Development Department bulletins, 18 main dams.', el: 'Εισροή: δελτία Τμήματος Αναπτύξεως Υδάτων, 18 κύρια φράγματα.', ru: 'Приток: бюллетени Департамента водного развития, 18 основных дамб.' }, language)}`} height={H}
        legend={[{ color: SHALLOW, label: t.shallow }, { color: ACCENT, label: t.deep }, { color: RAIN, label: t.yield }]}>
        <AxisText x={0} y={gT + 10}>{t.wet}</AxisText>
        <AxisText x={0} y={gT + gH}>{t.dry}</AxisText>
        {[0, 1, 2, 3, 4, 5].map(v => (
          <g key={v}><Grid x1={m.l} x2={W - m.r} y1={base - by(v)} y2={base - by(v)} /><AxisText x={m.l - 6} y={base - by(v) + 3} textAnchor="end">{v}</AxisText></g>
        ))}
        {st.map((r, i) => {
          const cx = m.l + i * col + col / 2;
          const tip = `<b>${dayLabel(r.start, language)}${r.start !== r.end ? `–${dayLabel(r.end, language)}` : ''}${r.name ? ` · ${stormName(r.name, language)}` : ''}</b><br/>7–28 cm: ${fmt(r.sm7, 3)} · 28–100 cm: ${fmt(r.sm28, 3)}<br/>${t.rain}: ${fmt(r.rainMm)} mm · ${t.inflow}: ${fmt(r.inflow, 2)} ${t.unit}<br/>${fmt(r.per10, 2)} ${t.unit} / 10 mm`;
          return (
            <g key={r.start} onMouseMove={e => show(e, tip)} onMouseLeave={hide}>
              <rect x={cx - col / 2} y={0} width={col} height={H} fill={i === gap ? RECORD : 'transparent'} opacity={i === gap ? 0.06 : 1} />
              {([[r.sm7, SHALLOW, -15], [r.sm28, ACCENT, 15]] as const).map(([v, c, dx]) => (
                <g key={c}>
                  <rect x={cx + dx - gW / 2} y={gT} width={gW} height={gH} rx={5} fill="none" className="stroke-current text-gray-300 dark:text-gray-600" strokeWidth={1.5} />
                  <rect x={cx + dx - gW / 2 + 3} y={gT + gH - fill(v) + 1} width={gW - 6} height={fill(v) - 4} rx={3} fill={c} opacity={0.9} />
                </g>
              ))}
              <AxisText x={cx} y={gT + gH + 20} textAnchor="middle">{dayLabel(r.start, language)}</AxisText>
              {r.name && <Note x={cx} y={gT + gH + 38} textAnchor="middle">{stormName(r.name, language)}</Note>}
              <rect x={cx - 13} y={base - by(r.per10)} width={26} height={Math.max(2, by(r.per10))} rx={3} fill={RAIN} opacity={r.per10 < 0.5 ? 0.55 : 1} />
              <Note x={cx} y={base - by(r.per10) - 6} textAnchor="middle">{fmt(r.per10, 1)}</Note>
            </g>
          );
        })}
        {gap >= 0 && (
          <Note x={m.l + gap * col + col / 2} y={gT - 10} textAnchor="middle">
            <tspan style={{ fill: SHALLOW }}>{t.topFull}</tspan> <tspan style={{ fill: ACCENT }}>{t.bottomEmpty}</tspan>
          </Note>
        )}
      </ChartFrame>
      {node}
    </>
  );
}

/* ================= 2c. The wetting front, day by day ================= */

/**
 * Soil water by depth, 0–100 cm, from ERA5-Land's three layer means. The model has no
 * detail inside a layer, so the shape is ours: linear through the two thin top layers,
 * then a front that fades smoothly from the 28 cm value to the soil below (`base`), its reach solved so
 * that the 28–100 cm layer keeps the model's mean. Returns [cm, m³/m³] points.
 */
const DRY_SOIL = 0.157; // 28–100 cm before the first storms of 2025/26
const DEEP_STEPS = 12;
function soilProfile(sm0: number, sm7: number, sm28: number, base: number): [number, number][] {
  const v28 = Math.max(Math.min(sm7, DRY_SOIL), sm7 + (sm7 - sm0) * 0.3);
  const steps = Array.from({ length: DEEP_STEPS }, (_, k) => (k + 1) / DEEP_STEPS);
  let deep: (u: number) => number;
  const share = (sm28 - base) / (v28 - base);
  if (v28 <= DRY_SOIL + 0.002) deep = () => sm28;                         // before the rains: nothing sinking
  else if (v28 <= base + 0.002 || share >= 0.99) deep = u => v28 + 2 * (sm28 - v28) * u; // drying from the top
  else {
    const fade = (u: number, reach: number) => Math.exp(-((u / reach) ** 2));
    let lo = 0.01, hi = 12;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      let mean = 0;
      for (let j = 0; j < 40; j++) mean += fade((j + 0.5) / 40, mid) / 40;
      if (mean < share) lo = mid; else hi = mid;
    }
    deep = u => base + (v28 - base) * fade(u, lo);
  }
  return [[0, sm0], [3.5, sm0], [17.5, sm7], [28, v28], ...steps.map((u): [number, number] => [28 + 72 * u, deep(u)])];
}
const FRONT_PROFILES = (() => {
  const { sm0, sm7, sm28 } = FRONT_2025_26;
  let wetThrough = false, bottom = DRY_SOIL;
  return sm0.map((v, i) => {
    // Once the front has reached a metre, new rain sinks into wet soil, not dry.
    const p = soilProfile(v, sm7[i], sm28[i], wetThrough ? Math.min(bottom, sm28[i]) : DRY_SOIL);
    bottom = p[p.length - 1][1];
    if (bottom > DRY_SOIL + 0.01 && bottom >= sm28[i] * 0.97) wetThrough = true;
    return p;
  });
})();

export function WettingFrontChart() {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const gid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const f = FRONT_2025_26;
  const N = f.sm0.length;
  const t = L({
    en: {
      title: 'Watch the water sink: last winter, day by day',
      sub: 'The soil from the surface down to one metre, every day from October 2025 to April 2026; the bluer, the wetter. Rain on top, the dams’ weekly inflow underneath. The wet colour reaches the top layers within days of each storm but takes until February to get a metre down, and the dams’ inflow grows as it sinks.',
      rain: 'Rain, mm/day', inflow: 'Inflow to the main dams, mln. m³ per week', dry: 'dry', wet: 'wet', depth: 'depth',
      surface: 'surface', m1: '1 m',
    },
    el: {
      title: 'Δείτε το νερό να κατεβαίνει στο έδαφος: ο περσινός χειμώνας μέρα με τη μέρα',
      sub: 'Το έδαφος από την επιφάνεια ως ένα μέτρο βάθος, κάθε μέρα από τον Οκτώβριο του 2025 ως τον Απρίλιο του 2026· όσο πιο μπλε, τόσο πιο υγρό. Πάνω η βροχή, κάτω η εβδομαδιαία εισροή στα φράγματα. Το υγρό χρώμα φτάνει στα πάνω στρώματα μέσα σε μέρες από κάθε καταιγίδα, αλλά χρειάζεται ως τον Φεβρουάριο για να φτάσει ένα μέτρο κάτω, και η εισροή στα φράγματα μεγαλώνει όσο κατεβαίνει.',
      rain: 'Βροχή, mm/ημέρα', inflow: 'Εισροή στα κύρια φράγματα, εκατ. κ.μ. την εβδομάδα', dry: 'ξερό', wet: 'υγρό', depth: 'βάθος',
      surface: 'επιφάνεια', m1: '1 m',
    },
    ru: {
      title: 'Как вода уходит вглубь: прошлая зима день за днём',
      sub: 'Почва от поверхности до глубины одного метра, каждый день с октября 2025 по апрель 2026; чем синее, тем влажнее. Сверху — осадки, внизу — недельный приток в дамбы. Синий цвет доходит до верхних слоёв за несколько дней после каждого дождя, но до метра добирается только к февралю, и чем глубже он уходит, тем больше приток в дамбы.',
      rain: 'Осадки, мм/сутки', inflow: 'Приток в основные дамбы, млн. м³ в неделю', dry: 'сухо', wet: 'влажно', depth: 'глубина',
      surface: 'поверхность', m1: '1 м',
    },
  }, language);

  const W = 1000, m = { l: 106, r: 20 };
  const rainT = 24, rainH = 50;
  const soilT = rainT + rainH + 10, soilH = 170;
  const inT = soilT + soilH + 26, inH = 90;
  const H = inT + inH + 30;
  const dx = (W - m.l - m.r) / N;
  const x = (i: number) => m.l + i * dx;
  const yDepth = (cm: number) => soilT + (cm / 100) * soilH;
  // Dry ochre earth → blue by water content, through a slate midpoint so the mix stays clean.
  const colour = (v: number) => {
    const u = Math.max(0, Math.min(1, (v - 0.165) / (0.38 - 0.165)));
    const earth = [190, 156, 112], damp = [118, 134, 156], water = [28, 92, 190];
    const [from, to, w] = u < 0.5 ? [earth, damp, u * 2] : [damp, water, u * 2 - 1];
    const c = from.map((f0, k) => Math.round(f0 + (to[k] - f0) * w));
    return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  };
  const profiles = FRONT_PROFILES;
  const rMax = 40, iMax = Math.max(...f.weeklyInflow);
  const months = [0, 31, 61, 92, 123, 151, 182];
  const mIdx = [9, 10, 11, 0, 1, 2, 3];
  const day = (i: number) => new Date(Date.parse(f.start) + i * 86400000).toISOString().slice(0, 10);

  return (
    <>
      <ChartFrame name="soil-wetting-front" title={t.title} subtitle={t.sub} source={`${L(SOURCE, language)} ${L({ en: 'Island mean of six cells. The model gives one average per layer (0–7, 7–28 and 28–100 cm); how the water spreads within a layer is our interpolation. Inflow: Cyprus Water Development Department bulletins, 18 main dams, interpolated between bulletins.', el: 'Μέσος όρος έξι κελιών. Το μοντέλο δίνει έναν μέσο όρο ανά στρώμα (0–7, 7–28 και 28–100 cm)· η κατανομή του νερού μέσα σε κάθε στρώμα είναι δική μας παρεμβολή. Εισροή: δελτία Τμήματος Αναπτύξεως Υδάτων, 18 κύρια φράγματα, με παρεμβολή μεταξύ δελτίων.', ru: 'Среднее по шести ячейкам. Модель даёт одно среднее на слой (0–7, 7–28 и 28–100 см); распределение воды внутри слоя — наша интерполяция. Приток: бюллетени Департамента водного развития, 18 основных дамб, с интерполяцией между бюллетенями.' }, language)}`} height={H}>
        {/* rain */}
        <AxisText x={m.l} y={rainT - 8}>{t.rain}</AxisText>
        {f.rain.map((v, i) => v > 0.5 && (
          <rect key={i} x={x(i)} y={rainT + rainH - (Math.min(v, rMax) / rMax) * rainH} width={Math.max(1, dx - 0.5)} height={(Math.min(v, rMax) / rMax) * rainH} fill={ACCENT} opacity={0.55} />
        ))}
        {/* soil strip */}
        <defs>
          {profiles.map((p, i) => (
            <linearGradient key={i} id={`${gid}-${i}`} x1="0" y1="0" x2="0" y2="1">
              {p.map(([cm, v]) => <stop key={cm} offset={cm / 100} stopColor={colour(v)} />)}
            </linearGradient>
          ))}
        </defs>
        {profiles.map((_, i) => (
          <rect key={i} x={x(i)} y={soilT} width={dx + 0.6} height={soilH} fill={`url(#${gid}-${i})`} shapeRendering="crispEdges" />
        ))}
        {[25, 50, 75].map(cm => <line key={cm} x1={m.l - 5} x2={m.l} y1={yDepth(cm)} y2={yDepth(cm)} stroke={MUTED} />)}
        <AxisText x={m.l - 8} y={yDepth(0) + 8} textAnchor="end">{t.surface}</AxisText>
        {[25, 50, 75].map(cm => <AxisText key={cm} x={m.l - 8} y={yDepth(cm) + 5} textAnchor="end">{cm} {language === 'ru' ? 'см' : 'cm'}</AxisText>)}
        <AxisText x={m.l - 8} y={yDepth(100)} textAnchor="end">{t.m1}</AxisText>
        {/* weekly inflow */}
        <AxisText x={m.l} y={inT - 6}>{t.inflow}</AxisText>
        {f.weeklyInflow.map((v, w) => (
          <rect key={w} x={x(w * 7) + 1} y={inT + inH - (v / iMax) * inH} width={7 * dx - 2} height={Math.max(1, (v / iMax) * inH)} rx={1.5} fill={RAIN} />
        ))}
        <AxisText x={W - m.r} y={inT + 8} textAnchor="end">{fmt(iMax, 0)}</AxisText>
        {months.map((d, i) => (
          <AxisText key={d} x={x(d)} y={H - 10}>{L(MONTHS_SHORT, language)[mIdx[i]]}</AxisText>
        ))}
        {/* hover */}
        {Array.from({ length: N }, (_, i) => i).map(i => (
          <rect key={i} x={x(i)} y={rainT} width={dx} height={inT + inH - rainT} fill="transparent"
            onMouseMove={e => show(e, `<b>${dayLabel(day(i), language)}</b><br/>0–7 cm: ${fmt(f.sm0[i], 3)}<br/>7–28 cm: ${fmt(f.sm7[i], 3)}<br/>28–100 cm: ${fmt(f.sm28[i], 3)}<br/>${t.rain}: ${fmt(f.rain[i])}`)}
            onMouseLeave={hide} />
        ))}
      </ChartFrame>
      {node}
    </>
  );
}

/* ================= 3. Wet ground pays ================= */

export function WetnessYieldChart({ now }: { now?: number }) {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const t = L({
    en: {
      title: 'Wet ground turns rain into inflow about ten times better than dry ground',
      sub: 'Inflow to the main dams per 10 mm of rain, by how wet the top metre was beforehand. Half-months with at least 10 mm, December to April, 1988–2026. The dot is the typical (median) case, the bar the middle half: the same wetness can still give very different storms. There is no switch, just a steady bend upward.',
      median: 'Typical (median)', range: 'Middle half', unit: 'mln. m³ per 10 mm', axis: 'Top metre before the rain, m³/m³', n: 'half-months', now: 'now',
    },
    el: {
      title: 'Το υγρό έδαφος μετατρέπει τη βροχή σε εισροή περίπου δέκα φορές καλύτερα από το ξερό',
      sub: 'Εισροή στα κύρια φράγματα ανά 10 mm βροχής, ανάλογα με το πόσο υγρό ήταν το πρώτο μέτρο του εδάφους. Δεκαπενθήμερα με τουλάχιστον 10 mm, Δεκέμβριος–Απρίλιος, 1988–2026. Η κουκκίδα είναι η τυπική (διάμεση) περίπτωση, η μπάρα το μεσαίο 50%: η ίδια υγρασία μπορεί να δώσει πολύ διαφορετικές καταιγίδες. Δεν υπάρχει διακόπτης, μόνο μια σταθερή καμπύλη προς τα πάνω.',
      median: 'Τυπική (διάμεσος)', range: 'Μεσαίο 50%', unit: 'εκατ. κ.μ. ανά 10 mm', axis: 'Πρώτο μέτρο πριν τη βροχή, m³/m³', n: 'δεκαπενθήμερα', now: 'τώρα',
    },
    ru: {
      title: 'Влажная почва превращает дождь в приток примерно в десять раз лучше сухой',
      sub: 'Приток в основные дамбы на 10 мм осадков в зависимости от влажности верхнего метра почвы. Половины месяцев с осадками от 10 мм, декабрь–апрель, 1988–2026. Точка — типичный случай (медиана), полоса — средние 50%: при одной и той же влажности дожди дают очень разный приток. Порога нет, только плавный изгиб вверх.',
      median: 'Типично (медиана)', range: 'Средние 50%', unit: 'млн. м³ на 10 мм', axis: 'Верхний метр перед дождём, м³/м³', n: 'периодов', now: 'сейчас',
    },
  }, language);

  const bins = YIELD_BY_WETNESS;
  const W = 1000, H = 340, m = { t: 20, r: 24, b: 48, l: 56 };
  const bw = (W - m.l - m.r) / bins.length;
  const y = (v: number) => (H - m.b) - (v / 6) * (H - m.b - m.t);
  const label = (b: typeof bins[number]) => b.lo == null ? `< ${fmt(b.hi!, 2)}` : b.hi == null ? `> ${fmt(b.lo, 2)}` : `${fmt(b.lo, 2)}–${fmt(b.hi, 2)}`;
  const nowIdx = now == null ? -1 : bins.findIndex(b => (b.lo == null || now >= b.lo) && (b.hi == null || now < b.hi));
  const shade = (i: number) => `hsl(${205 + i * 2}, ${45 + i * 5}%, ${70 - i * 5}%)`;

  return (
    <>
      <ChartFrame name="soil-yield-by-wetness" title={t.title} subtitle={t.sub} source={`${L(SOURCE, language)} ${L({ en: 'Inflow estimated from WDD storage records.', el: 'Εισροή εκτιμημένη από τα στοιχεία αποθέματος του ΤΑΥ.', ru: 'Приток оценён по данным Департамента о запасах.' }, language)}`} height={H} minWidth={560}
        legend={[{ color: ACCENT, label: t.median }, { color: '#b9d3f0', label: t.range }]}>
        {[0, 1, 2, 3, 4, 5, 6].map(v => (
          <g key={v}><Grid x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} /><AxisText x={m.l - 8} y={y(v) + 3} textAnchor="end">{v}</AxisText></g>
        ))}
        <AxisText x={m.l} y={m.t - 6}>{t.unit}</AxisText>
        {bins.map((b, i) => {
          const cx = m.l + i * bw + bw / 2;
          return (
            <g key={i} onMouseMove={e => show(e, `<b>${label(b)}</b><br/>${t.median}: ${fmt(b.median, 2)}<br/>${t.range}: ${fmt(b.q1, 2)}–${fmt(b.q3, 2)}<br/>${b.n} ${t.n}`)} onMouseLeave={hide}>
              <rect x={m.l + i * bw} y={m.t} width={bw} height={H - m.t - m.b} fill={i === nowIdx ? ACCENT : 'transparent'} opacity={i === nowIdx ? 0.06 : 1} />
              <rect x={cx - 14} y={y(b.q3)} width={28} height={y(b.q1) - y(b.q3)} rx={4} fill={shade(i)} opacity={0.55} />
              <circle cx={cx} cy={y(b.median)} r={7} fill={shade(i)} stroke="white" strokeWidth={2} />
              <Note x={cx + 12} y={y(b.median) + 4}>{fmt(b.median, 1)}</Note>
              <AxisText x={cx} y={H - m.b + 16} textAnchor="middle">{label(b)}</AxisText>
              {i === nowIdx && <Note x={cx} y={H - m.b + 32} textAnchor="middle" fill={ACCENT}>▲ {t.now}</Note>}
            </g>
          );
        })}
        <AxisText x={(W + m.l) / 2} y={H - 2} textAnchor="middle">{t.axis}</AxisText>
      </ChartFrame>
      {node}
    </>
  );
}

/* ================= 4. Rain it took to wet up ================= */

export function WetUpChart() {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const s = { current: ARTICLE_SEASON };
  const rows = WET_UP.map(r => r.year === s.current.year ? { ...r, ...s.current } : r);

  const t = L({
    en: {
      title: `Every autumn the ground takes about ${WET_UP_MEDIAN_MM} mm of rain before the rivers start to pay`,
      sub: `Rain from 1 October until the island's top metre of soil first reached 0.24 m³/m³, the point where storms begin to yield well. Usually ${WET_UP_IQR_MM[0]}–${WET_UP_IQR_MM[1]} mm, a little less after a wet year and a little more after a dry one. In 2013/14 it never got there. This season: ${s.current.rainTo024} mm, reached around 4 December (preliminary).`,
      past: 'Past seasons', last: 'Last season', now: 'This season', median: `Median, ${WET_UP_MEDIAN_MM} mm`, never: 'never reached', reached: 'reached', lastRain: 'previous season rain (official)',
    },
    el: {
      title: `Κάθε φθινόπωρο το έδαφος παίρνει περίπου ${WET_UP_MEDIAN_MM} mm βροχής πριν αρχίσουν να αποδίδουν τα ποτάμια`,
      sub: `Βροχή από την 1η Οκτωβρίου μέχρι να φτάσει για πρώτη φορά το πρώτο μέτρο του εδάφους τα 0.24 m³/m³, το σημείο όπου οι καταιγίδες αρχίζουν να αποδίδουν. Συνήθως ${WET_UP_IQR_MM[0]}–${WET_UP_IQR_MM[1]} mm, λίγο λιγότερα μετά από υγρή χρονιά και λίγο περισσότερα μετά από ξερή. Το 2013/14 δεν έφτασε ποτέ. Φέτος: ${s.current.rainTo024} mm, γύρω στις 4 Δεκεμβρίου (προκαταρκτικό).`,
      past: 'Προηγούμενες περίοδοι', last: 'Περσινή', now: 'Φετινή', median: `Διάμεσος, ${WET_UP_MEDIAN_MM} mm`, never: 'δεν έφτασε', reached: 'έφτασε', lastRain: 'βροχή προηγ. περιόδου (επίσημη)',
    },
    ru: {
      title: `Каждую осень почва забирает около ${WET_UP_MEDIAN_MM} мм дождя, прежде чем реки начинают давать воду`,
      sub: `Осадки с 1 октября до момента, когда верхний метр почвы острова впервые достиг 0.24 м³/м³ — с этого уровня дожди начинают давать хороший приток. Обычно ${WET_UP_IQR_MM[0]}–${WET_UP_IQR_MM[1]} мм, чуть меньше после влажного года и чуть больше после сухого. В 2013/14 этот уровень так и не был достигнут. В этом сезоне: ${s.current.rainTo024} мм, около 4 декабря (предварительно).`,
      past: 'Прошлые сезоны', last: 'Прошлый сезон', now: 'Этот сезон', median: `Медиана, ${WET_UP_MEDIAN_MM} мм`, never: 'не достигнуто', reached: 'достигнуто', lastRain: 'осадки прошлого сезона (офиц.)',
    },
  }, language);

  const W = 1000, H = 320, m = { t: 24, r: 20, b: 36, l: 50 };
  const bw = (W - m.l - m.r) / rows.length;
  const y = (v: number) => (H - m.b) - (v / 300) * (H - m.b - m.t);
  const lastYear = s.current.year - 1;

  return (
    <>
      <ChartFrame name="soil-wet-up" title={t.title} subtitle={t.sub} source={`${L(SOURCE, language)} ${L({ en: 'Rain: ERA5, island mean.', el: 'Βροχή: ERA5, μέσος όρος νησιού.', ru: 'Осадки: ERA5, среднее по острову.' }, language)}`} height={H}
        legend={[{ color: MUTED, label: t.past }, { color: '#555b63', label: t.last }, { color: ACCENT, label: t.now }, { color: RECORD, label: t.median, dashed: true }]}>
        {[0, 100, 200, 300].map(v => (
          <g key={v}><Grid x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} /><AxisText x={m.l - 8} y={y(v) + 3} textAnchor="end">{v}</AxisText></g>
        ))}
        <AxisText x={m.l} y={m.t - 8}>{language === 'ru' ? 'мм' : 'mm'}</AxisText>
        <rect x={m.l} y={y(WET_UP_IQR_MM[1])} width={W - m.l - m.r} height={y(WET_UP_IQR_MM[0]) - y(WET_UP_IQR_MM[1])} fill={RECORD} opacity={0.06} />
        {rows.map((r, i) => {
          const bx = m.l + i * bw + bw * 0.15, w = bw * 0.7;
          const isNow = r.year === s.current.year, isLast = r.year === lastYear;
          const v = r.rainTo024;
          const tip = `<b>${season(r.year)}</b><br/>${v == null ? t.never : `${v} mm, ${t.reached} ${dayLabel(r.date024!, language)}`}<br/>${t.lastRain}: ${Math.round(r.lastSeasonMm)} mm`;
          return (
            <g key={r.year} onMouseMove={e => show(e, tip)} onMouseLeave={hide}>
              <rect x={m.l + i * bw} y={m.t} width={bw} height={H - m.t - m.b} fill="transparent" />
              {v == null
                ? <text x={bx + w / 2} y={H - m.b - 6} textAnchor="middle" className="fill-current text-[10px] text-gray-400">×</text>
                : <rect x={bx} y={y(v)} width={w} height={(H - m.b) - y(v)} rx={2}
                    fill={isNow ? ACCENT : isLast ? '#555b63' : MUTED} opacity={isNow || isLast ? 1 : 0.55} />}
              {isNow && <Note x={bx + w} y={Math.min(y(v ?? 0), y(262)) - 6} textAnchor="end">{v} {language === 'ru' ? 'мм' : 'mm'} ↓</Note>}
              {((r.year % 5 === 0 && s.current.year - r.year > 2) || isNow) &&<AxisText x={bx + w / 2} y={H - m.b + 16} textAnchor="middle" fontWeight={isNow ? 700 : 400}>{season(r.year)}</AxisText>}
            </g>
          );
        })}
        <line x1={m.l} x2={W - m.r} y1={y(WET_UP_MEDIAN_MM)} y2={y(WET_UP_MEDIAN_MM)} stroke={RECORD} strokeDasharray="5 4" strokeWidth={1.5} />
      </ChartFrame>
      {node}
    </>
  );
}

/* ================= 4b. How big the sponge is ================= */

export function SpongeVolumeChart() {
  const { language } = useLanguage();
  const num = (v: number) => v.toLocaleString(language === 'el' ? 'el' : language === 'ru' ? 'ru' : 'en');
  const vol = (mm: number) => Math.round(mm * SPONGE.areaKm2 / 1000 / 10) * 10; // mln m³
  const rain = vol(SPONGE.wetUpRainMm), stored = vol(SPONGE.wetUpStoredMm), peak = vol(SPONGE.peakStoredMm);
  const t = L({
    en: {
      title: `Before the rivers run, the ground takes in about ${fmt(stored / SPONGE.damCapacity, 1)} times what all the dams can hold`,
      sub: `Water across the island's ${SPONGE.areaKm2.toLocaleString('en')} km², from a typical dry 1 October. A rough sum: the soil index describes the mountain catchments, not the lowlands, so read it as an order of magnitude.`,
      rows: [
        { label: 'Rain until the ground is wet', note: `${SPONGE.wetUpRainMm} mm` },
        { label: 'Soil water at the winter peak', note: `about ${SPONGE.peakStoredMm} mm, usually February` },
        { label: 'All the dams we follow, full', note: '21 dams' },
        { label: 'What reached them in 2025/26', note: 'a wet winter' },
      ],
      kept: 'stays in the top metre', lost: 'back to the air', cap: 'capacity', inflow: 'inflow',
      unit: 'mln. m³', each: 'Each square is 10 mln. m³.',
    },
    el: {
      title: `Πριν τρέξουν τα ποτάμια, το έδαφος ρουφά περίπου ${fmt(stored / SPONGE.damCapacity, 1)} φορές όσα χωρούν όλα τα φράγματα`,
      sub: `Νερό σε όλα τα ${SPONGE.areaKm2.toLocaleString('el')} km² του νησιού, από μια τυπική ξερή 1η Οκτωβρίου. Χοντρικός λογαριασμός: ο δείκτης περιγράφει τις ορεινές λεκάνες, όχι τα πεδινά, άρα δείχνει την τάξη μεγέθους.`,
      rows: [
        { label: 'Βροχή ώσπου να υγρανθεί το έδαφος', note: `${SPONGE.wetUpRainMm} mm` },
        { label: 'Νερό στο έδαφος στο χειμερινό μέγιστο', note: `περίπου ${SPONGE.peakStoredMm} mm τον Φεβρουάριο` },
        { label: 'Όλα τα φράγματα που παρακολουθούμε, γεμάτα', note: '21 φράγματα' },
        { label: 'Όσα έφτασαν σε αυτά το 2025/26', note: 'ένας υγρός χειμώνας' },
      ],
      kept: 'μένει στο πρώτο μέτρο', lost: 'επιστρέφει στον αέρα', cap: 'χωρητικότητα', inflow: 'εισροή',
      unit: 'εκατ. κ.μ.', each: 'Κάθε τετράγωνο είναι 10 εκατ. κ.μ.',
    },
    ru: {
      title: `Прежде чем потекут реки, земля впитывает примерно в ${fmt(stored / SPONGE.damCapacity, 1)} раза больше, чем вмещают все дамбы`,
      sub: `Вода на всех ${SPONGE.areaKm2.toLocaleString('ru')} км² острова, начиная с типичного сухого 1 октября. Оценка грубая: индекс почвы описывает горные водосборы, а не равнины, так что это порядок величины.`,
      rows: [
        { label: 'Дождь, пока земля не намокнет', note: `${SPONGE.wetUpRainMm} мм` },
        { label: 'Вода в почве на зимнем пике', note: `около ${SPONGE.peakStoredMm} мм, обычно в феврале` },
        { label: 'Все дамбы, за которыми мы следим, полные', note: '21 дамба' },
        { label: 'Сколько пришло в них за 2025/26', note: 'влажная зима' },
      ],
      kept: 'остаётся в верхнем метре', lost: 'уходит обратно в воздух', cap: 'ёмкость', inflow: 'приток',
      unit: 'млн. м³', each: 'Каждый квадрат — 10 млн. м³.',
    },
  }, language);

  const UNIT = 10, PER_LINE = 40, sq = 14, gap = 3, step = sq + gap;
  const W = 1000, m = { t: 8, l: 300 }, rowGap = 26;
  type Seg = { n: number; fill: string; outline?: boolean; opacity?: number };
  const rows: { segs: Seg[]; total: number; tag: string }[] = [
    { segs: [{ n: Math.round(stored / UNIT), fill: ACCENT }, { n: Math.round((rain - stored) / UNIT), fill: MUTED, opacity: 0.45 }], total: rain, tag: `${num(stored)} ${t.kept} · ${num(rain - stored)} ${t.lost}` },
    { segs: [{ n: Math.round(peak / UNIT), fill: ACCENT }], total: peak, tag: '' },
    { segs: [{ n: Math.round(SPONGE.damCapacity / UNIT), fill: RAIN, outline: true }], total: SPONGE.damCapacity, tag: t.cap },
    { segs: [{ n: Math.round(SPONGE.damInflow2025_26 / UNIT), fill: RAIN }], total: SPONGE.damInflow2025_26, tag: t.inflow },
  ];
  const wrap = (text: string, max = 24) => text.split(' ').reduce<string[]>((ls, w) => {
    const last = ls[ls.length - 1];
    if (last && (last + ' ' + w).length <= max) ls[ls.length - 1] = last + ' ' + w; else ls.push(w);
    return ls;
  }, []);
  const labels = t.rows.map(row => wrap(row.label));
  const heights = rows.map((r, i) => Math.max(labels[i].length * 22 + 30, Math.ceil(r.segs.reduce((a, s) => a + s.n, 0) / PER_LINE) * step + 30));
  const H = m.t + heights.reduce((a, b) => a + b, 0) + rowGap * (rows.length - 1) + 24;
  let y0 = m.t;

  return (
    <ChartFrame name="soil-volume" title={t.title} subtitle={t.sub} source={`${L(SOURCE, language)} ${L({ en: 'Dams: Cyprus Water Development Department.', el: 'Φράγματα: Τμήμα Αναπτύξεως Υδάτων.', ru: 'Дамбы: Департамент водного развития.' }, language)}`} height={H} minWidth={560}
      legend={[{ color: ACCENT, label: t.kept }, { color: MUTED, label: t.lost }, { color: RAIN, label: `${t.cap} / ${t.inflow}` }]}>
      {rows.map((r, i) => {
        const y = y0; y0 += heights[i] + rowGap;
        let k = 0;
        const cells = r.segs.flatMap((s, si) => Array.from({ length: s.n }, () => {
          const col = k % PER_LINE, line = Math.floor(k / PER_LINE); k++;
          const x = m.l + col * step, yy = y + line * step;
          return s.outline
            ? <rect key={`${si}-${k}`} x={x + 0.75} y={yy + 0.75} width={sq - 1.5} height={sq - 1.5} rx={3} fill="none" stroke={s.fill} strokeWidth={1.5} />
            : <rect key={`${si}-${k}`} x={x} y={yy} width={sq} height={sq} rx={3} fill={s.fill} opacity={s.opacity ?? 1} />;
        }));
        const lines = Math.ceil(k / PER_LINE);
        return (
          <g key={i}>
            <text x={0} y={y + 14} className="fill-current text-[18px] font-semibold text-gray-900 dark:text-gray-100">
              {labels[i].map((l, j) => <tspan key={j} x={0} dy={j ? 22 : 0}>{l}</tspan>)}
            </text>
            <AxisText x={0} y={y + 14 + labels[i].length * 22}>{t.rows[i].note}</AxisText>
            {cells}
            <text x={m.l} y={y + lines * step + 20} className="fill-current text-[18px] font-semibold tabular-nums text-gray-900 dark:text-gray-100">
              {num(r.total)} {t.unit}{r.tag ? <tspan className="font-normal text-gray-500 dark:text-gray-400"> · {r.tag}</tspan> : null}
            </text>
          </g>
        );
      })}
      <AxisText x={m.l} y={H - 4}>{t.each}</AxisText>
    </ChartFrame>
  );
}

/* ================= 5. The sponge resets every summer ================= */

export function SpongeResetChart() {
  const { language } = useLanguage();
  const { show, hide, node } = useTip();
  const t = L({
    en: {
      title: 'Whatever the winter, the long Cyprus summer dries the soil back to the same level',
      sub: 'The top metre of soil on 1 October (orange) and the following 1 May (blue). Spring readings swing with the rain, but by autumn the ground is back in a narrow band (0.149–0.179), after wet winters and dry ones alike. A run of dry years does not leave the soil a deeper hole to fill; the aquifers below are another matter, and this model cannot see them.',
      oct: '1 October', may: '1 May',
    },
    el: {
      title: 'Όποιος κι αν είναι ο χειμώνας, το μακρύ κυπριακό καλοκαίρι στεγνώνει το έδαφος στο ίδιο επίπεδο',
      sub: 'Το πρώτο μέτρο του εδάφους την 1η Οκτωβρίου (πορτοκαλί) και την επόμενη 1η Μαΐου (μπλε). Οι ανοιξιάτικες τιμές ακολουθούν τη βροχή, αλλά ως το φθινόπωρο το έδαφος επιστρέφει σε μια στενή ζώνη (0.149–0.179), τόσο μετά από υγρούς όσο και μετά από ξερούς χειμώνες. Μια σειρά ξερών χρόνων δεν αφήνει στο έδαφος βαθύτερη τρύπα· οι υδροφορείς από κάτω είναι άλλο θέμα, και αυτό το μοντέλο δεν τους βλέπει.',
      oct: '1η Οκτωβρίου', may: '1η Μαΐου',
    },
    ru: {
      title: 'Какой бы ни была зима, долгое кипрское лето высушивает почву до одного и того же уровня',
      sub: 'Верхний метр почвы 1 октября (оранжевый) и следующего 1 мая (синий). Весенние значения зависят от дождей, но к осени почва возвращается в узкую полосу (0.149–0.179) — и после влажных зим, и после сухих. Серия сухих лет не оставляет в почве более глубокой «ямы»; водоносные горизонты ниже — другое дело, и эта модель их не видит.',
      oct: '1 октября', may: '1 мая',
    },
  }, language);

  const rows = WET_UP;
  const W = 1000, H = 300, m = { t: 20, r: 20, b: 36, l: 56 };
  const bw = (W - m.l - m.r) / rows.length;
  const y = (v: number) => (H - m.b) - ((v - 0.14) / (0.34 - 0.14)) * (H - m.b - m.t);
  const OCT = '#e07b39';

  return (
    <>
      <ChartFrame name="soil-sponge-reset" title={t.title} subtitle={t.sub} source={L(SOURCE, language)} height={H}
        legend={[{ color: OCT, label: t.oct }, { color: ACCENT, label: t.may }]}>
        {[0.15, 0.2, 0.25, 0.3].map(v => (
          <g key={v}><Grid x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} /><AxisText x={m.l - 8} y={y(v) + 3} textAnchor="end">{fmt(v, 2)}</AxisText></g>
        ))}
        <rect x={m.l} y={y(0.179)} width={W - m.l - m.r} height={y(0.149) - y(0.179)} fill={OCT} opacity={0.08} />
        {rows.map((r, i) => {
          const cx = m.l + i * bw + bw / 2;
          return (
            <g key={r.year} onMouseMove={e => show(e, `<b>${season(r.year)}</b><br/>${t.oct} ${r.year}: ${fmt(r.oct1, 3)}<br/>${t.may} ${r.year + 1}: ${r.may1 != null ? fmt(r.may1, 3) : '–'}`)} onMouseLeave={hide}>
              <rect x={m.l + i * bw} y={m.t} width={bw} height={H - m.t - m.b} fill="transparent" />
              {r.may1 != null && <line x1={cx} x2={cx} y1={y(r.oct1)} y2={y(r.may1)} stroke={MUTED} strokeWidth={2} opacity={0.6} />}
              <circle cx={cx} cy={y(r.oct1)} r={4} fill={OCT} />
              {r.may1 != null && <circle cx={cx} cy={y(r.may1)} r={4} fill={ACCENT} />}
              {r.year % 5 === 0 && <AxisText x={cx} y={H - m.b + 16} textAnchor="middle">{season(r.year)}</AxisText>}
            </g>
          );
        })}
      </ChartFrame>
      {node}
    </>
  );
}
