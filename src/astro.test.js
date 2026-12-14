import { describe, expect, it } from 'vitest';
import { dayInfo, getWheel, wheelStartKey, wheelYearFor, addDays, timeText } from './astro.js';

// Run with TZ=America/Chicago (see package.json).
describe('the 2026–2027 wheel', () => {
  const w = getWheel(2026);
  it('runs solstice to the day before the next solstice', () => {
    expect(w.startKey).toBe('2026-12-21');
    expect(w.endKey).toBe('2027-12-20');
    expect(w.days).toHaveLength(365);
  });
  it('puts every date on its real weekday', () => {
    expect(w.days[0]).toMatchObject({ key: '2026-12-21', wd: 1 }); // Monday
    expect(w.days[w.index.get('2027-01-01')].wd).toBe(5); // Friday
    expect(w.days[w.index.get('2027-07-04')].wd).toBe(0); // Sunday
    expect(w.days[w.index.get('2027-12-20')].wd).toBe(1); // Monday
    for (const d of w.days) expect(new Date(d.y, d.m, d.d).getDay()).toBe(d.wd);
  });
  it('names the 13 full moons', () => {
    expect(w.fulls.map((f) => `${f.key} ${f.name}`)).toEqual([
      '2026-12-23 Cold Moon', '2027-01-22 Wolf Moon', '2027-02-20 Snow Moon', '2027-03-22 Worm Moon',
      '2027-04-20 Pink Moon', '2027-05-20 Flower Moon', '2027-06-18 Strawberry Moon', '2027-07-18 Buck Moon',
      '2027-08-17 Sturgeon Moon', '2027-09-15 Harvest Moon', '2027-10-15 Hunter’s Moon', '2027-11-13 Beaver Moon',
      '2027-12-13 Cold Moon']);
    expect(w.fulls.find((f) => f.blue)).toMatchObject({ key: '2027-05-20', blue: 'seasonal' });
    expect(timeText(w.fulls[0].time)).toMatch(/7:28/);
  });
  it('places the equinoxes, solstice and cross-quarter days', () => {
    expect(w.sabbats.map((s) => `${s.key} ${s.name}`)).toEqual([
      '2026-12-21 Yule', '2027-02-01 Imbolc', '2027-03-20 Ostara', '2027-05-01 Beltane',
      '2027-06-21 Litha', '2027-08-01 Lammas', '2027-09-23 Mabon', '2027-10-31 Samhain']);
  });
  it('finds the eclipses', () => {
    expect(w.eclipses.map((e) => e.key)).toEqual(['2027-02-06', '2027-02-20', '2027-07-18', '2027-08-02', '2027-08-17']);
  });
});

describe('which wheel a date belongs to', () => {
  it('starts with the 2026 wheel even before the first solstice', () => {
    expect(wheelYearFor('2026-12-13')).toBe(2026);
    expect(wheelYearFor('2027-12-20')).toBe(2026);
    expect(wheelYearFor('2027-12-21')).toBe(2027);
    expect(wheelStartKey(2027)).toBe('2027-12-21');
  });
});

describe('a day', () => {
  it('describes the solstice sky', () => {
    const d = dayInfo('2026-12-21', { lat: 38.97, lon: -95.24 });
    expect(d.phase).toBe('Waxing gibbous');
    expect(Math.round(d.lit * 100)).toBe(92);
    expect(d.daysToFull).toBe(2);
    expect(d.sabbat.name).toBe('Yule');
    expect(timeText(d.sun.rise)).toMatch(/7:3\d/);
    expect(timeText(d.moon.rise)).toMatch(/2:33/);
  });
  it('names quarter days', () => {
    expect(dayInfo('2027-01-07').phase).toBe('New moon');
    expect(dayInfo(addDays('2027-01-07', 1)).phase).toBe('Waxing crescent');
  });
});
