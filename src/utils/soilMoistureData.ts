// Soil moisture page data (PROTOTYPE). Static tables from the research in
// community/research/SOIL-MOISTURE-RESEARCH.md (ERA5-Land via Open-Meteo, a model,
// not measurements). "Top metre" is the depth-weighted mean of the 0–7, 7–28 and
// 28–100 cm layers, in m³ of water per m³ of soil.
//
// The research index is the capacity-weighted mean of 15 cells; the daily
// season series in soilMoistureSeason.ts uses the six-cell island mean the memo
// recommends for a feed, linearly calibrated to the 15-cell index.

/** One storm of 2025/26: soil the night before, and what the 18 main dams took in. */
export interface SoilStorm {
  start: string; end: string;
  rainMm: number;          // ERA5 island rain over the storm
  inflow: number;          // mln m³, first day to 7 days after the last
  per10: number;           // mln m³ per 10 mm
  sm7: number; sm28: number; // 7–28 cm and 28–100 cm before the storm
  rainSoFar: number;       // ERA5 mm since 1 October
  name?: string;
}

export const STORMS_2025_26: SoilStorm[] = [
  { start: '2025-11-12', end: '2025-11-13', rainMm: 15.8, inflow: 0.03, per10: 0.02, sm7: 0.140, sm28: 0.153, rainSoFar: 12 },
  { start: '2025-11-29', end: '2025-11-30', rainMm: 16.6, inflow: 0.47, per10: 0.28, sm7: 0.156, sm28: 0.152, rainSoFar: 34 },
  { start: '2025-12-05', end: '2025-12-11', rainMm: 45.7, inflow: 1.06, per10: 0.23, sm7: 0.188, sm28: 0.152, rainSoFar: 51, name: 'Byron' },
  { start: '2025-12-21', end: '2025-12-31', rainMm: 66.3, inflow: 2.20, per10: 0.33, sm7: 0.284, sm28: 0.165, rainSoFar: 101 },
  { start: '2026-01-08', end: '2026-01-13', rainMm: 34.7, inflow: 5.17, per10: 1.49, sm7: 0.320, sm28: 0.205, rainSoFar: 168 },
  { start: '2026-01-22', end: '2026-01-24', rainMm: 39.6, inflow: 5.40, per10: 1.36, sm7: 0.317, sm28: 0.230, rainSoFar: 207 },
  { start: '2026-01-27', end: '2026-02-02', rainMm: 27.7, inflow: 7.45, per10: 2.69, sm7: 0.367, sm28: 0.250, rainSoFar: 247 },
  { start: '2026-02-10', end: '2026-02-14', rainMm: 55.4, inflow: 15.73, per10: 2.84, sm7: 0.343, sm28: 0.276, rainSoFar: 285 },
  { start: '2026-02-17', end: '2026-02-18', rainMm: 17.6, inflow: 8.11, per10: 4.61, sm7: 0.371, sm28: 0.307, rainSoFar: 341 },
  { start: '2026-03-14', end: '2026-03-15', rainMm: 41.8, inflow: 17.09, per10: 4.09, sm7: 0.294, sm28: 0.301, rainSoFar: 374 },
  { start: '2026-03-18', end: '2026-03-26', rainMm: 81.7, inflow: 31.40, per10: 3.84, sm7: 0.367, sm28: 0.305, rainSoFar: 416 },
  { start: '2026-04-01', end: '2026-04-07', rainMm: 66.1, inflow: 15.21, per10: 2.30, sm7: 0.370, sm28: 0.346, rainSoFar: 504 },
];

/** Inflow per 10 mm of rain by top-metre wetness, Dec–Apr half-months with ≥10 mm, 1988–2026. */
export interface YieldBin { lo: number | null; hi: number | null; n: number; median: number; q1: number; q3: number }
export const YIELD_BY_WETNESS: YieldBin[] = [
  { lo: null, hi: 0.20, n: 40, median: 0.424, q1: 0.241, q3: 0.752 },
  { lo: 0.20, hi: 0.22, n: 33, median: 0.874, q1: 0.374, q3: 1.194 },
  { lo: 0.22, hi: 0.24, n: 48, median: 0.788, q1: 0.376, q3: 1.753 },
  { lo: 0.24, hi: 0.26, n: 38, median: 1.132, q1: 0.615, q3: 2.281 },
  { lo: 0.26, hi: 0.28, n: 30, median: 1.431, q1: 0.805, q3: 2.854 },
  { lo: 0.28, hi: 0.30, n: 34, median: 2.284, q1: 1.408, q3: 3.918 },
  { lo: 0.30, hi: 0.32, n: 17, median: 3.148, q1: 2.625, q3: 3.808 },
  { lo: 0.32, hi: null, n: 55, median: 4.012, q1: 2.351, q3: 5.195 },
];

/**
 * Per water year (starting 1 October of `year`): ERA5 mm from 1 October until the
 * island top metre first reached 0.24 (null: never), the date it did, last season's
 * official island rain, and the top metre on 1 October and the following 1 May.
 */
export interface WetUpYear { year: number; rainTo024: number | null; date024: string | null; lastSeasonMm: number; oct1: number; may1: number | null }
export const WET_UP: WetUpYear[] = [
  { year: 1988, rainTo024: 169, date024: '1988-12-17', lastSeasonMm: 625, oct1: 0.166, may1: 0.232 },
  { year: 1989, rainTo024: 201, date024: '1990-02-07', lastSeasonMm: 481, oct1: 0.157, may1: 0.220 },
  { year: 1990, rainTo024: 233, date024: '1991-03-18', lastSeasonMm: 363, oct1: 0.155, may1: 0.210 },
  { year: 1991, rainTo024: 208, date024: '1991-12-08', lastSeasonMm: 282, oct1: 0.151, may1: 0.276 },
  { year: 1992, rainTo024: 127, date024: '1992-12-01', lastSeasonMm: 637, oct1: 0.167, may1: 0.257 },
  { year: 1993, rainTo024: 157, date024: '1994-01-30', lastSeasonMm: 509, oct1: 0.163, may1: 0.249 },
  { year: 1994, rainTo024: 165, date024: '1994-11-21', lastSeasonMm: 417, oct1: 0.166, may1: 0.253 },
  { year: 1995, rainTo024: 151, date024: '1996-01-04', lastSeasonMm: 493, oct1: 0.159, may1: 0.278 },
  { year: 1996, rainTo024: 241, date024: '1997-02-21', lastSeasonMm: 383, oct1: 0.162, may1: 0.239 },
  { year: 1997, rainTo024: 160, date024: '1997-12-15', lastSeasonMm: 399, oct1: 0.170, may1: 0.243 },
  { year: 1998, rainTo024: 155, date024: '1998-12-24', lastSeasonMm: 388, oct1: 0.155, may1: 0.253 },
  { year: 1999, rainTo024: 287, date024: '2000-04-21', lastSeasonMm: 473, oct1: 0.157, may1: 0.243 },
  { year: 2000, rainTo024: 180, date024: '2001-01-19', lastSeasonMm: 363, oct1: 0.159, may1: 0.209 },
  { year: 2001, rainTo024: 154, date024: '2001-12-04', lastSeasonMm: 468, oct1: 0.152, may1: 0.276 },
  { year: 2002, rainTo024: 131, date024: '2002-12-21', lastSeasonMm: 604, oct1: 0.162, may1: 0.298 },
  { year: 2003, rainTo024: 139, date024: '2003-12-18', lastSeasonMm: 561, oct1: 0.163, may1: 0.254 },
  { year: 2004, rainTo024: 175, date024: '2005-01-16', lastSeasonMm: 545, oct1: 0.161, may1: 0.231 },
  { year: 2005, rainTo024: 197, date024: '2006-02-07', lastSeasonMm: 412, oct1: 0.157, may1: 0.223 },
  { year: 2006, rainTo024: 202, date024: '2007-02-06', lastSeasonMm: 360, oct1: 0.155, may1: 0.207 },
  { year: 2007, rainTo024: 196, date024: '2008-02-17', lastSeasonMm: 479, oct1: 0.153, may1: 0.185 },
  { year: 2008, rainTo024: 181, date024: '2009-01-31', lastSeasonMm: 272, oct1: 0.158, may1: 0.250 },
  { year: 2009, rainTo024: 154, date024: '2009-12-16', lastSeasonMm: 527, oct1: 0.175, may1: 0.235 },
  { year: 2010, rainTo024: 167, date024: '2011-01-29', lastSeasonMm: 546, oct1: 0.157, may1: 0.267 },
  { year: 2011, rainTo024: 137, date024: '2012-01-02', lastSeasonMm: 465, oct1: 0.172, may1: 0.269 },
  { year: 2012, rainTo024: 161, date024: '2012-12-08', lastSeasonMm: 655, oct1: 0.163, may1: 0.261 },
  { year: 2013, rainTo024: null, date024: null, lastSeasonMm: 543, oct1: 0.164, may1: 0.185 },
  { year: 2014, rainTo024: 181, date024: '2015-01-03', lastSeasonMm: 315, oct1: 0.158, may1: 0.276 },
  { year: 2015, rainTo024: 167, date024: '2016-01-19', lastSeasonMm: 562, oct1: 0.164, may1: 0.200 },
  { year: 2016, rainTo024: 141, date024: '2017-01-03', lastSeasonMm: 309, oct1: 0.151, may1: 0.252 },
  { year: 2017, rainTo024: 171, date024: '2018-01-05', lastSeasonMm: 413, oct1: 0.157, may1: 0.226 },
  { year: 2018, rainTo024: 176, date024: '2018-12-19', lastSeasonMm: 447, oct1: 0.159, may1: 0.322 },
  { year: 2019, rainTo024: 166, date024: '2019-12-24', lastSeasonMm: 785, oct1: 0.177, may1: 0.306 },
  { year: 2020, rainTo024: 124, date024: '2020-12-06', lastSeasonMm: 626, oct1: 0.169, may1: 0.226 },
  { year: 2021, rainTo024: 167, date024: '2021-12-30', lastSeasonMm: 350, oct1: 0.158, may1: 0.257 },
  { year: 2022, rainTo024: 193, date024: '2023-01-16', lastSeasonMm: 512, oct1: 0.162, may1: 0.235 },
  { year: 2023, rainTo024: 208, date024: '2024-01-16', lastSeasonMm: 466.4, oct1: 0.157, may1: 0.234 },
  { year: 2024, rainTo024: 192, date024: '2025-01-26', lastSeasonMm: 375.5, oct1: 0.159, may1: 0.198 },
  { year: 2025, rainTo024: 168, date024: '2026-01-01', lastSeasonMm: 312, oct1: 0.149, may1: 0.311 },
  { year: 2026, rainTo024: null, date024: null, lastSeasonMm: 616.5, oct1: 0.179, may1: null },
];

export const WET_UP_MEDIAN_MM = 168;
export const WET_UP_IQR_MM: [number, number] = [155, 193];

/**
 * This season's wet-up as the sponge article tells it: ERA5 rain from 1 October to the
 * day the top metre first reached 0.24 (preliminary, six-cell series). Fixed on purpose: the tracker's data moves with every update, the
 * article must not.
 */
export const ARTICLE_SEASON = { year: 2026, rainTo024: 161, date024: '2026-12-04' };

/**
 * How big the sponge is, for the article's volume chart. Top-metre index: a typical
 * 1 October reads about 0.16, the wet-up mark is 0.24 and the median winter peak is
 * about 0.15 above the autumn low; 0.01 m³/m³ over 1 m = 10 mm. Spread over the
 * whole island (9,251 km²) as a rough order of magnitude: the index describes the
 * mountain catchments. Dams: the 21 on the site, capacity and inflow for 2025/26
 * (bulletin of 30 September 2026).
 */
export const SPONGE = {
  areaKm2: 9251,
  wetUpRainMm: WET_UP_MEDIAN_MM,
  wetUpStoredMm: 80,
  peakStoredMm: 150,
  damCapacity: 300,
  damInflow2025_26: 123,
};

/** Bands for the "how wet is the ground" reading, from the yield table. */
export const BANDS = [
  { key: 'dry', below: 0.22 },
  { key: 'wetting', below: 0.28 },
  { key: 'primed', below: Infinity },
] as const;
export type BandKey = typeof BANDS[number]['key'];
export const bandOf = (topMetre: number): BandKey => BANDS.find(b => topMetre < b.below)!.key;
