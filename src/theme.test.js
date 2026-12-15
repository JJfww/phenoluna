import { describe, expect, it } from 'vitest';
import { wonderOf, promptFor, PROMPTS, printLineOf, shortenLine, PRINT_LIMIT, STAMPS, STAMP_GROUPS, groupOfStamp, RETIRED_STAMPS } from './theme.js';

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

describe('print line', () => {
  const fits = (t) => expect(t.length).toBeLessThanOrEqual(PRINT_LIMIT);
  it('keeps a short first sentence as it is', () => {
    expect(printLineOf({ note: 'First snow. It melted by noon.' })).toBe('First snow.');
  });
  it('uses the stamp words when the sentence is too long', () => {
    const entry = { note: 'Walked down to the creek after lunch and the whole bank was covered in yellow daffodils nodding in the wind', wonder: { label: 'First daffodils', stamp: 'daffodil', first: true } };
    expect(printLineOf(entry)).toBe('First daffodils');
  });
  it('cuts a long sentence at a natural break', () => {
    const t = printLineOf({ note: 'The sky turned pink and orange over the field, and the geese came in low, calling to each other the whole way.' });
    expect(t).toBe('The sky turned pink and orange over the field'); fits(t);
  });
  it('falls back to a word cut with an ellipsis', () => {
    const t = shortenLine('Extraordinarily vivid crimson wildflowers everywhere imaginable throughout the meadow');
    expect(t.endsWith('…')).toBe(true); fits(t);
    expect(t).not.toMatch(/\s…$/);
  });
  it('drops a leading "Today"', () => {
    expect(shortenLine('Today, saw a heron')).toBe('Saw a heron');
  });
  it('lets a typed line win', () => {
    expect(printLineOf({ note: 'A long note here.', printLine: 'Heron!' })).toBe('Heron!');
  });
});
