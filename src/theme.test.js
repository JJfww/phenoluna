import { describe, expect, it } from 'vitest';
import { wonderOf, promptFor, PROMPTS, printLineOf, STAMPS } from './theme.js';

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
});
