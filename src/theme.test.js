import { describe, expect, it } from 'vitest';
import { wonderOf, promptFor, PROMPTS, printLineOf, STAMPS, STAMP_GROUPS, groupOfStamp, RETIRED_STAMPS } from './theme.js';

describe('wonders', () => {
  it('reads older first-only entries as firsts', () => {
    expect(wonderOf({ first: { label: 'First snow', stamp: 'snowflake' } })).toEqual({ label: 'First snow', stamp: 'snowflake', first: true });
    expect(wonderOf({ wonder: { label: 'A painted sky', stamp: 'sunset', first: false } }).first).toBe(false);
    expect(wonderOf({ note: 'x' })).toBeNull();
  });
  it('has a stamp for skies and weather', () => {
    for (const s of ['sunset', 'cloud', 'rain', 'rainbow', 'wind', 'moon', 'stars']) expect(STAMPS[s]).toBeTruthy();
  });
  it('gives each day a prompt that changes day to day', () => {
    expect(PROMPTS).toContain(promptFor('2026-12-21'));
    expect(promptFor('2026-12-21')).not.toBe(promptFor('2026-12-22'));
  });
  it('uses the first sentence for the print line', () => {
    expect(printLineOf({ note: 'Cloudy all day but it never rained. Wind from the south.' })).toBe('Cloudy all day but it never rained.');
  });
  it('puts every stamp in exactly one category, and keeps the old stamps', () => {
    const grouped = STAMP_GROUPS.flatMap((g) => g.stamps);
    expect(new Set(grouped).size).toBe(grouped.length);
    expect([...grouped, ...RETIRED_STAMPS].sort()).toEqual(Object.keys(STAMPS).sort());
    for (const old of ['sunset', 'cloud', 'rain', 'rainbow', 'wind', 'snowflake', 'moon', 'stars', 'tree', 'leaf', 'daffodil', 'mushroom', 'bird', 'butterfly', 'caterpillar', 'firefly']) expect(STAMPS[old]).toBeTruthy();
    expect(STAMP_GROUPS[groupOfStamp('frog')].name).toBe('Other wildlife');
    expect(groupOfStamp('gone')).toBe(0);
  });
});

import { appendSpoken } from './media.js';
describe('voice to text', () => {
  it('adds spoken words to the note', () => {
    expect(appendSpoken('', 'saw a heron at the creek')).toBe('Saw a heron at the creek');
    expect(appendSpoken('Cold morning.', 'frost on the grass')).toBe('Cold morning. Frost on the grass');
    expect(appendSpoken('The geese', 'were loud today')).toBe('The geese were loud today');
    expect(appendSpoken('Hello', '   ')).toBe('Hello');
  });
});
