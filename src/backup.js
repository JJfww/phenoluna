// A backup is one JSON file: your settings, every entry, and every photo and voice note.
// The same file is how you share your wheel with someone else.
import { getAll, put, get, emptyEntry } from './db.js';

// Kept from the app's first name so every backup ever made still opens.
export const FORMAT = 'lunar-wheel-backup';

async function blobToDataUrl(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return `data:${blob.type || 'application/octet-stream'};base64,${btoa(bin)}`;
}
export async function dataUrlToBlob(url) {
  const [head, data] = url.split(',');
  const type = head.match(/data:([^;]+)/)?.[1] || 'application/octet-stream';
  const bin = atob(data);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type });
}

export async function makeBackup(settings) {
  const entries = await getAll('entries');
  const media = {};
  for (const m of await getAll('media')) media[m.id] = { ...m, blob: undefined, data: await blobToDataUrl(m.blob) };
  return {
    format: FORMAT, version: 1, exportedAt: new Date().toISOString(),
    person: { id: settings.personId, name: settings.name, ink: settings.ink, font: settings.font },
    entries, media,
  };
}

export function backupFileName(settings) {
  const who = (settings.name || 'my').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'my';
  return `phenoluna-${who}-${new Date().toISOString().slice(0, 10)}.json`;
}

export function readBackup(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('That file isn’t a PhenoLuna backup.'); }
  if (data?.format !== FORMAT || !Array.isArray(data.entries) || !data.person?.id) throw new Error('That file isn’t a PhenoLuna backup.');
  return data;
}

// Your own backup: brings back anything missing and keeps whichever copy of a day is newer.
// It never deletes anything already on this phone.
export async function restoreOwn(data) {
  let restored = 0;
  for (const [id, m] of Object.entries(data.media || {})) {
    if (!(await get('media', id))) await put('media', { ...m, data: undefined, blob: await dataUrlToBlob(m.data) });
  }
  for (const e of data.entries) {
    const mine = await get('entries', e.date);
    if (!mine || (e.updatedAt || 0) > (mine.updatedAt || 0)) {
      await put('entries', { ...emptyEntry(e.date), ...e });
      restored++;
    }
  }
  return restored;
}

// Someone else's wheel: stored apart from yours, replacing their older copy.
export async function savePartner(data) {
  const media = {};
  for (const [id, m] of Object.entries(data.media || {})) media[id] = { ...m, data: undefined, blob: await dataUrlToBlob(m.data) };
  const partner = { id: data.person.id, name: data.person.name || 'Partner', ink: data.person.ink, font: data.person.font, entries: data.entries, media, importedAt: Date.now(), exportedAt: data.exportedAt };
  await put('partners', partner);
  return partner;
}
