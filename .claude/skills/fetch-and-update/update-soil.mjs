#!/usr/bin/env node
/**
 * Refreshes the soil moisture tracker (/soil): fetches the current season from
 * Open-Meteo and rewrites src/utils/soilMoistureSeason.ts. No dependencies.
 *
 *   node .claude/skills/fetch-and-update/update-soil.mjs [--dry-run]
 *
 * Soil: ERA5-Land daily means, rain: ERA5, island mean of six cells, about 6 days
 * behind. Past seasons are kept in data/soil/seasons.json (fixed); the current one
 * is re-fetched whole each run, so preliminary values get replaced by final ones.
 * When a new season starts, the finished one is added to seasons.json; missing
 * seasons (including all of them, on a first run) are fetched, paced.
 * Seasons run 1 October to 30 April; in summer the page stays at 30 April.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const HISTORY = path.join(ROOT, 'data/soil/seasons.json');
const OUT = path.join(ROOT, 'src/utils/soilMoistureSeason.ts');
const DRY = process.argv.includes('--dry-run');

const FIRST = 1987;
const DAYS = 212; // 1 Oct – 30 Apr, 29 Feb dropped
const CELLS = [[34.9, 32.9], [34.8, 32.9], [34.8, 32.7], [35.0, 32.6], [34.9, 33.2], [35.0, 33.0]];
// Six-cell mean -> the study's 15-cell capacity-weighted index (r 0.997, rmse 0.004).
const CAL_TOP = [0.0045, 0.929];
const CAL_DEEP = [0.0008, 0.9484];

// Reference calendar: day index 0 = 1 October.
const REF = Array.from({ length: DAYS }, (_, i) => new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10));
const INDEX = new Map(REF.map((d, i) => [d.slice(5), i]));
const round = (x, n) => (x == null ? null : Math.round(x * 10 ** n) / 10 ** n);
const mean = xs => { const v = xs.filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const now = new Date();
const today = now.toISOString().slice(0, 10);
const currentSeason = now.getUTCMonth() >= 9 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;

async function fetchSeason(year) {
  const end = [`${year + 1}-04-30`, today].sort()[0];
  const url = 'https://archive-api.open-meteo.com/v1/archive'
    + `?latitude=${CELLS.map(c => c[0])}&longitude=${CELLS.map(c => c[1])}`
    + `&start_date=${year}-10-01&end_date=${end}&models=era5_land,era5&timezone=UTC`
    + '&daily=soil_moisture_0_to_7cm_mean,soil_moisture_7_to_28cm_mean,soil_moisture_28_to_100cm_mean,precipitation_sum';
  let cells, error;
  for (let attempt = 1; attempt <= 3 && !cells; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60_000), headers: { Connection: 'close' } });
      const body = await res.json();
      if (!res.ok || !Array.isArray(body) || body.length !== CELLS.length) throw new Error(`HTTP ${res.status} ${JSON.stringify(body).slice(0, 200)}`);
      cells = body;
    } catch (e) {
      error = e;
      if (attempt < 3) await sleep(20_000 * attempt);
    }
  }
  if (!cells) throw error;
  const top = Array(DAYS).fill(null), deep = Array(DAYS).fill(null), rain = Array(DAYS).fill(null);
  cells[0].daily.time.forEach((date, k) => {
    const i = INDEX.get(date.slice(5));
    if (i === undefined) return;
    const vals = cells.map(c => {
      const d = c.daily;
      const a = d.soil_moisture_0_to_7cm_mean_era5_land[k], b = d.soil_moisture_7_to_28cm_mean_era5_land[k], cc = d.soil_moisture_28_to_100cm_mean_era5_land[k];
      return a == null || b == null || cc == null ? null : { top: (7 * a + 21 * b + 72 * cc) / 100, deep: cc, rain: d.precipitation_sum_era5[k] };
    });
    if (vals.some(v => v === null)) return;
    top[i] = round(mean(vals.map(v => v.top)), 5);
    deep[i] = round(mean(vals.map(v => v.deep)), 5);
    rain[i] = round(mean(vals.map(v => v.rain)), 3);
  });
  return { top, deep, rain };
}

const lastIndex = s => s.top.reduce((a, v, i) => (v != null ? i : a), -1);
const quantile = (vals, p) => { const s = [...vals].sort((a, b) => a - b); const k = (s.length - 1) * p, f = Math.floor(k), c = Math.min(f + 1, s.length - 1); return s[f] + (s[c] - s[f]) * (k - f); };
const cumulative = (xs, upto) => { let t = 0; return xs.map((x, i) => (i > upto ? null : round((t += x ?? 0), 1))); };

async function main() {
  const history = fs.existsSync(HISTORY) ? JSON.parse(fs.readFileSync(HISTORY, 'utf8')) : {};
  let season = currentSeason;
  let current = await fetchSeason(season);
  if (lastIndex(current) < 0) { // first days of October: nothing yet, keep the season just ended
    season -= 1;
    current = await fetchSeason(season);
  }
  const last = lastIndex(current);
  if (last < 0) throw new Error(`no data for season ${season}`);

  let added = 0;
  for (let y = FIRST; y < season; y++) {
    if (history[y]) continue;
    if (added) await sleep(8_000);
    history[y] = await fetchSeason(y);
    if (lastIndex(history[y]) !== DAYS - 1) throw new Error(`season ${y} is incomplete`);
    added++;
    console.log(`fetched past season ${y}`);
    if (!DRY) {
      fs.mkdirSync(path.dirname(HISTORY), { recursive: true });
      fs.writeFileSync(HISTORY, `{\n${Object.keys(history).sort().map(k => `"${k}":${JSON.stringify(history[k])}`).join(',\n')}\n}\n`);
    }
  }

  const cal = ([a, b]) => v => (v == null ? null : a + b * v);
  const calibrated = s => ({ top: s.top.map(cal(CAL_TOP)), deep: s.deep.map(cal(CAL_DEEP)), rain: s.rain });
  const years = Object.keys(history).map(Number).filter(y => y < season).sort((a, b) => a - b);
  const past = years.map(y => calibrated(history[y]));
  const cur = calibrated(current);
  const prev = past[past.length - 1];

  const climate = { min: [], p25: [], median: [], p75: [], max: [] };
  for (let i = 0; i < DAYS; i++) {
    const v = past.map(s => s.top[i]).filter(x => x != null);
    for (const [k, p] of [['min', 0], ['p25', 0.25], ['median', 0.5], ['p75', 0.75], ['max', 1]]) climate[k].push(round(quantile(v, p), 4));
  }
  const rank = layer => 1 + past.filter(s => s[layer][last] != null && s[layer][last] > cur[layer][last]).length;
  const total = 1 + past.filter(s => s.top[last] != null).length;
  const rainCum = cumulative(cur.rain, last);
  const asOf = new Date(Date.UTC(season + (last >= 92 ? 1 : 0), +REF[last].slice(5, 7) - 1, +REF[last].slice(8, 10))).toISOString().slice(0, 10);

  const ts = `// GENERATED by .claude/skills/fetch-and-update/update-soil.mjs. Do not edit by hand.
// ERA5-Land daily means via Open-Meteo, island mean of six cells, calibrated to the study's
// 15-cell index. Top metre = (7·[0–7] + 21·[7–28] + 72·[28–100]) / 100 cm, m³/m³. Rain: ERA5.
// Index 0 = 1 October; ${DAYS} days to 30 April (29 Feb dropped). Model estimates, not measurements.
export const SOIL_SEASON = {
  asOf: '${asOf}',
  firstYear: ${years[0]},
  years: ${total},
  dates: ${JSON.stringify(REF)},
  rank: { top: ${rank('top')}, deep: ${rank('deep')} },
  climate: ${JSON.stringify(climate)} as Record<'min' | 'p25' | 'median' | 'p75' | 'max', number[]>,
  current: { year: ${season}, topNow: ${round(cur.top[last], 4)}, deepNow: ${round(cur.deep[last], 4)}, rainSoFar: ${rainCum[last]}, rainCum: ${JSON.stringify(rainCum)} as (number | null)[], top: ${JSON.stringify(cur.top.map(v => round(v, 4)))} as (number | null)[] },
  previous: { year: ${years[years.length - 1]}, rainCum: ${JSON.stringify(cumulative(prev.rain, DAYS - 1))} as number[], top: ${JSON.stringify(prev.top.map(v => round(v, 4)))} as (number | null)[] },
};
`;
  const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  const oldAsOf = old.match(/asOf: '([\d-]+)'/)?.[1];
  if (oldAsOf && asOf < oldAsOf) throw new Error(`fetched data ends ${asOf}, older than the page's ${oldAsOf}; keeping the page`);
  console.log(`soil: data to ${asOf} (was ${oldAsOf ?? 'none'}); top metre ${round(cur.top[last], 3)} rank ${rank('top')}/${total}; 28-100 cm ${round(cur.deep[last], 3)} rank ${rank('deep')}/${total}; rain since 1 Oct ${rainCum[last]} mm`);
  if (DRY) return console.log('dry run: nothing written');
  if (ts !== old) fs.writeFileSync(OUT, ts);
  console.log(ts !== old ? 'wrote src/utils/soilMoistureSeason.ts' : 'unchanged');
}

main().then(() => process.exit(0), e => { console.error(`update-soil: ${e.message ?? e}`); process.exit(1); });
