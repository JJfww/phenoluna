import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { put, get, getAll, loadSettings, emptyEntry } from './db.js';
import { makeBackup, readBackup, restoreOwn, savePartner } from './backup.js';

describe('backups', () => {
  it('round-trips entries and media, and never overwrites a newer day', async () => {
    const settings = await loadSettings();
    expect(settings.personId).toBeTruthy();
    await put('entries', { ...emptyEntry('2026-12-21'), note: 'Solstice', media: ['m1'], updatedAt: 5 });
    await put('media', { id: 'm1', kind: 'photo', type: 'image/jpeg', blob: new Blob(['abc'], { type: 'image/jpeg' }) });
    const backup = JSON.parse(JSON.stringify(await makeBackup({ ...settings, name: 'Jen' })));
    expect(readBackup(JSON.stringify(backup)).entries).toHaveLength(1);

    await put('entries', { ...emptyEntry('2026-12-21'), note: 'Edited later', updatedAt: 9 });
    backup.entries.push({ ...emptyEntry('2026-12-22'), note: 'Only in backup', updatedAt: 3 });
    expect(await restoreOwn(backup)).toBe(1);
    expect((await get('entries', '2026-12-21')).note).toBe('Edited later');
    expect((await get('entries', '2026-12-22')).note).toBe('Only in backup');
    const m = await get('media', 'm1');
    expect(await m.blob.text()).toBe('abc');
  });

  it('keeps a partner apart from your own entries', async () => {
    await savePartner({ format: 'lunar-wheel-backup', person: { id: 'p1', name: 'Sam', ink: '#A4522E' }, entries: [{ date: '2027-01-09', note: 'First snow' }], media: {} });
    const partners = await getAll('partners');
    expect(partners[0]).toMatchObject({ id: 'p1', name: 'Sam' });
    expect(await get('entries', '2027-01-09')).toBeUndefined();
  });

  it('rejects other files', () => {
    expect(() => readBackup('{"hello":1}')).toThrow(/isn’t a Lunar Wheel backup/);
  });
});
