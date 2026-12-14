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

export const canRecord = () => typeof window !== 'undefined' && !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported?.(t));
  const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
  const chunks = [];
  const started = Date.now();
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  rec.start();
  return {
    stop: () => new Promise((resolve) => {
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        resolve({ blob: new Blob(chunks, { type: rec.mimeType || type || 'audio/mp4' }), seconds: Math.round((Date.now() - started) / 1000) });
      };
      rec.stop();
    }),
  };
}
