// All sky facts are worked out on the phone with astronomy-engine, in the
// phone's own time zone, so the app needs no network and no API key.
import * as A from 'astronomy-engine';

export const FIRST_WHEEL_YEAR = 2026;
const DAY = 864e5;

export const pad = (n) => String(n).padStart(2, '0');
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dateOf = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (key, n) => { const d = dateOf(key); d.setDate(d.getDate() + n); return keyOf(d); };
const noonOf = (key) => { const d = dateOf(key); d.setHours(12); return d; };

// A wheel runs from the local date of one December solstice to the day before the next.
const decSolstice = (year) => A.Seasons(year).dec_solstice.date;
export const wheelStartKey = (year) => keyOf(decSolstice(year));

export function wheelYearFor(key) {
  const y = Number(key.slice(0, 4));
  const year = key >= wheelStartKey(y) ? y : y - 1;
  return Math.max(year, FIRST_WHEEL_YEAR);
}

const MOON_NAMES = ['Wolf', 'Snow', 'Worm', 'Pink', 'Flower', 'Strawberry', 'Buck', 'Sturgeon', 'Harvest', 'Hunter’s', 'Beaver', 'Cold'];
const QUARTERS = ['New moon', 'First quarter', 'Full moon', 'Last quarter'];

const cache = new Map();
export function getWheel(year) {
  if (cache.has(year)) return cache.get(year);
  const startKey = wheelStartKey(year);
  const endKey = addDays(wheelStartKey(year + 1), -1);
  const days = [];
  for (let key = startKey; key <= endKey; key = addDays(key, 1)) {
    const d = dateOf(key);
    days.push({ key, i: days.length, y: d.getFullYear(), m: d.getMonth(), d: d.getDate(), wd: d.getDay() });
  }
  const index = new Map(days.map((d) => [d.key, d.i]));
  const startDate = dateOf(startKey);
  const endDate = dateOf(addDays(endKey, 1));

  const quarters = [];
  for (let q = A.SearchMoonQuarter(new Date(startDate.getTime() - 2 * DAY)); q.time.date < endDate; q = A.NextMoonQuarter(q)) {
    const key = keyOf(q.time.date);
    if (index.has(key)) quarters.push({ key, i: index.get(key), quarter: q.quarter, time: q.time.date });
  }

  // Seasons: the solstice that opens the wheel, then the next year's equinoxes and solstice.
  const s = A.Seasons(year + 1);
  const seasonStarts = [
    { key: startKey, name: 'Yule', sub: 'Winter solstice', time: decSolstice(year), season: 'Winter' },
    { key: keyOf(s.mar_equinox.date), name: 'Ostara', sub: 'Spring equinox', time: s.mar_equinox.date, season: 'Spring' },
    { key: keyOf(s.jun_solstice.date), name: 'Litha', sub: 'Summer solstice', time: s.jun_solstice.date, season: 'Summer' },
    { key: keyOf(s.sep_equinox.date), name: 'Mabon', sub: 'Autumn equinox', time: s.sep_equinox.date, season: 'Autumn' },
  ];
  const y2 = year + 1;
  const crossQuarters = [
    { key: `${y2}-02-01`, name: 'Imbolc', sub: 'Cross-quarter day' },
    { key: `${y2}-05-01`, name: 'Beltane', sub: 'Cross-quarter day' },
    { key: `${y2}-08-01`, name: 'Lammas', sub: 'Cross-quarter day' },
    { key: `${y2}-10-31`, name: 'Samhain', sub: 'Cross-quarter day' },
  ];
  const sabbats = [...seasonStarts.map((x) => ({ ...x, major: true })), ...crossQuarters]
    .map((x) => ({ ...x, i: index.get(x.key) }))
    .sort((a, b) => a.i - b.i);

  // Full moon names: by month, except the full moon nearest the autumn equinox is the
  // Harvest Moon and the one after it the Hunter's Moon. A season with four full moons
  // has a seasonal blue moon, the third.
  const fulls = quarters.filter((q) => q.quarter === 2).map((q) => ({ ...q, name: `${MOON_NAMES[dateOf(q.key).getMonth()]} Moon` }));
  const eq = s.sep_equinox.date.getTime();
  let h = 0;
  fulls.forEach((f, n) => { if (Math.abs(f.time - eq) < Math.abs(fulls[h].time - eq)) h = n; });
  if (Math.abs(fulls[h].time - eq) < 30 * DAY) {
    fulls[h].name = 'Harvest Moon';
    if (fulls[h + 1]) fulls[h + 1].name = 'Hunter’s Moon';
    if (h > 0 && fulls[h - 1].name === 'Harvest Moon') fulls[h - 1].name = 'Sturgeon Moon';
  }
  const bounds = [...seasonStarts.map((x) => x.key), addDays(endKey, 1)];
  for (let k = 0; k < 4; k++) {
    const inSeason = fulls.filter((f) => f.key >= bounds[k] && f.key < bounds[k + 1]);
    if (inSeason.length === 4) inSeason[2].blue = 'seasonal';
  }
  fulls.forEach((f, n) => { if (n > 0 && fulls[n - 1].key.slice(0, 7) === f.key.slice(0, 7)) f.blue = 'monthly'; });

  const eclipses = [];
  for (let e = A.SearchLunarEclipse(startDate); e.peak.date < endDate; e = A.NextLunarEclipse(e.peak)) {
    const key = keyOf(e.peak.date);
    if (index.has(key)) eclipses.push({ key, i: index.get(key), time: e.peak.date, kind: `${e.kind} lunar eclipse` });
  }
  for (let e = A.SearchGlobalSolarEclipse(startDate); e.peak.date < endDate; e = A.NextGlobalSolarEclipse(e.peak)) {
    const key = keyOf(e.peak.date);
    if (index.has(key)) eclipses.push({ key, i: index.get(key), time: e.peak.date, kind: `${e.kind} solar eclipse` });
  }
  eclipses.sort((a, b) => a.i - b.i);

  const wheel = { year, startKey, endKey, days, index, quarters, fulls, sabbats, eclipses, seasonStarts };
  cache.set(year, wheel);
  return wheel;
}

export function moonOn(key) {
  const t = noonOf(key);
  return { angle: A.MoonPhase(t), lit: A.Illumination('Moon', t).phase_fraction };
}

function phaseName(key, wheel) {
  const q = wheel.quarters.find((x) => x.key === key);
  if (q) return QUARTERS[q.quarter];
  const { angle } = moonOn(key);
  if (angle < 90) return 'Waxing crescent';
  if (angle < 180) return 'Waxing gibbous';
  if (angle < 270) return 'Waning gibbous';
  return 'Waning crescent';
}

function riseSet(body, observer, key) {
  const start = dateOf(key);
  const end = dateOf(addDays(key, 1));
  const find = (dir) => { const r = A.SearchRiseSet(body, observer, dir, start, 1); return r && r.date < end ? r.date : null; };
  return { rise: find(+1), set: find(-1) };
}

// Everything the day page shows about the sky on one date.
export function dayInfo(key, location) {
  const wheel = getWheel(wheelYearFor(key));
  const { angle, lit } = moonOn(key);
  const nextFull = wheel.fulls.find((f) => f.key >= key) || getWheel(wheel.year + 1).fulls[0];
  const daysToFull = Math.round((dateOf(nextFull.key) - dateOf(key)) / DAY);
  const info = {
    key, angle, lit, phase: phaseName(key, wheel), nextFull, daysToFull,
    quarter: wheel.quarters.find((q) => q.key === key) || null,
    full: wheel.fulls.find((f) => f.key === key) || null,
    sabbat: wheel.sabbats.find((s) => s.key === key) || null,
    eclipse: wheel.eclipses.find((e) => e.key === key) || null,
    sun: null, moon: null,
  };
  if (location) {
    const obs = new A.Observer(location.lat, location.lon, 0);
    info.sun = riseSet('Sun', obs, key);
    info.moon = riseSet('Moon', obs, key);
    if (info.sun.rise && info.sun.set) info.daylight = info.sun.set - info.sun.rise;
  }
  return info;
}

export const timeText = (d) => (d ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '—');
export const longDate = (key) => dateOf(key).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
export const shortDate = (key) => dateOf(key).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
