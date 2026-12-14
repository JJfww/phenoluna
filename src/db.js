// Everything is kept in IndexedDB on this phone. Nothing here ever clears data on load.
// The app was first called Lunar Wheel. Never rename the database: phones would lose their notes.
const DB_NAME = 'lunar-wheel';
const VERSION = 1;
let dbPromise;

function open() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('entries')) db.createObjectStore('entries', { keyPath: 'date' });
        if (!db.objectStoreNames.contains('media')) db.createObjectStore('media', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('partners')) db.createObjectStore('partners', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function run(store, mode, fn) {
  return open().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const result = fn(tx.objectStore(store));
    tx.oncomplete = () => resolve(result && 'result' in result ? result.result : result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }));
}

export const getAll = (store) => run(store, 'readonly', (s) => s.getAll());
export const get = (store, key) => run(store, 'readonly', (s) => s.get(key));
export const put = (store, value, key) => run(store, 'readwrite', (s) => { s.put(value, key); });
export const remove = (store, key) => run(store, 'readwrite', (s) => { s.delete(key); });

export const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);

export const DEFAULT_SETTINGS = { name: '', ink: '#2B3A67', font: 'caveat', location: null, onboarded: false, lastBackup: null };

export async function loadSettings() {
  const saved = (await get('settings', 'settings')) || {};
  const settings = { ...DEFAULT_SETTINGS, ...saved };
  if (!settings.personId) {
    settings.personId = newId();
    await put('settings', settings, 'settings');
  }
  return settings;
}
export const saveSettings = (settings) => put('settings', settings, 'settings');

export const emptyEntry = (date) => ({ date, note: '', printLine: null, wonder: null, media: [], updatedAt: 0 });
export const isEmptyEntry = (e) => !e || (!e.note.trim() && !e.first && !e.wonder && !(e.media || []).length && !(e.printLine || '').trim());

// Ask the browser not to clear this site's storage when the phone runs low on space.
export async function askToPersist() {
  try { return navigator.storage && navigator.storage.persist ? await navigator.storage.persist() : false; } catch { return false; }
}
