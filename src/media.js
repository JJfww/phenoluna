import { useEffect, useState } from 'react';
import { get, put, remove, newId } from './db.js';

// Photos are shrunk before saving so a year of them fits comfortably on the phone.
export async function shrinkImage(file, max = 1600, quality = 0.82) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b || file), 'image/jpeg', quality));
}

export async function saveMedia(blob, kind, date, extra = {}) {
  const item = { id: newId(), kind, date, type: blob.type, blob, createdAt: Date.now(), ...extra };
  await put('media', item);
  return item.id;
}
export const deleteMedia = (id) => remove('media', id);

// Load a saved photo or voice note as a URL the page can show or play.
export function useMediaUrl(id, partnerMedia) {
  const [item, setItem] = useState(null);
  useEffect(() => {
    let url; let live = true;
    (async () => {
      const m = partnerMedia ? partnerMedia[id] : await get('media', id);
      if (!m || !live) return;
      url = URL.createObjectURL(m.blob);
      setItem({ ...m, url });
    })();
    return () => { live = false; if (url) URL.revokeObjectURL(url); };
  }, [id, partnerMedia]);
  return item;
}

// Voice to text with the phone's own speech service (Apple's or Google's, the same one
// keyboard dictation uses). Only the words are kept. Days saved before Dec 2026 may
// still hold voice clips; DayPage plays those.
const Recognition = () => typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
export const canTranscribe = () => !!Recognition();

const DICTATION_PROBLEMS = {
  'not-allowed': 'PhenoLuna isn’t allowed to use the microphone or speech recognition. You can allow it in your phone’s settings, or tap the microphone on your keyboard instead.',
  'service-not-allowed': 'Voice to text isn’t available here. Tap the microphone on your keyboard instead.',
  'network': 'Voice to text needs an internet connection. You can also tap the microphone on your keyboard.',
  'audio-capture': 'The microphone isn’t available right now.',
  'no-speech': 'I didn’t catch anything. Tap Voice and try again.',
};

// onFinal(text) for each finished phrase, onInterim(text) while talking, onEnd(problem?) once.
export function startDictation({ onFinal, onInterim, onEnd }) {
  const rec = new (Recognition())();
  rec.lang = navigator.language || 'en-US';
  rec.continuous = true;
  rec.interimResults = true;
  let problem = '';
  let ended = false;
  let stopped = false;
  rec.onresult = (e) => {
    if (ended) return;
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const text = e.results[i][0].transcript;
      if (e.results[i].isFinal) onFinal(text); else interim += text;
    }
    onInterim(interim);
  };
  rec.onerror = (e) => { if (e.error !== 'aborted') problem = DICTATION_PROBLEMS[e.error] || 'Voice to text stopped. Tap Voice to try again.'; };
  rec.onend = () => { if (ended) return; ended = true; onInterim(''); onEnd(problem); };
  rec.start();
  return { stop: () => { if (stopped || ended) return; stopped = true; rec.stop(); } };
}

// Adds a spoken phrase to the note: a space or new sentence as needed, first letter capitalized.
export function appendSpoken(note, spoken) {
  let text = spoken.trim();
  if (!text) return note;
  const before = (note || '').replace(/\s+$/, '');
  const newSentence = !before || /[.!?]$/.test(before);
  if (newSentence) text = text[0].toUpperCase() + text.slice(1);
  return before ? `${before} ${text}` : text;
}
