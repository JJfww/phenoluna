export const INKS = [
  { name: 'Midnight', color: '#2B3A67' }, { name: 'Rust', color: '#A4522E' }, { name: 'Moss', color: '#4A6B3A' },
  { name: 'Plum', color: '#6B3A5E' }, { name: 'Lake', color: '#2F6F7A' }, { name: 'Iron gall', color: '#3A3530' },
];
// Lighter versions of each ink, for dots on the dark wheel.
export const INK_GLOW = { '#2B3A67': '#9CC3E6', '#A4522E': '#E8A27C', '#4A6B3A': '#A9CF8E', '#6B3A5E': '#D7A2C8', '#2F6F7A': '#86D0D8', '#3A3530': '#D9D0C0' };
export const glow = (ink) => INK_GLOW[ink] || '#E2BE73';

export const FONTS = {
  caveat: { name: 'Caveat', family: "'Caveat', cursive", scale: 1.45 },
  kalam: { name: 'Kalam', family: "'Kalam', cursive", scale: 1.1 },
  cormorant: { name: 'Cormorant italic', family: "'Cormorant Garamond', serif", scale: 1.3, italic: true },
  fraunces: { name: 'Fraunces', family: "'Fraunces', serif", scale: 1.05 },
};
export const fontStyle = (font, base = 18) => {
  const f = FONTS[font] || FONTS.caveat;
  return { fontFamily: f.family, fontSize: `${Math.round(base * f.scale)}px`, fontStyle: f.italic ? 'italic' : 'normal' };
};

// Drawn stamps (24 × 24, stroked). Ask for more and they get added here.
export const STAMPS = {
  daffodil: '<circle cx="12" cy="8" r="2.2"/><circle cx="12" cy="3.8" r="2"/><circle cx="15.7" cy="6" r="2"/><circle cx="15.7" cy="10.1" r="2"/><circle cx="12" cy="12.2" r="2"/><circle cx="8.3" cy="10.1" r="2"/><circle cx="8.3" cy="6" r="2"/><path d="M12 14.2V22M12 19c-2.5-1-4-3-4.5-5.5"/>',
  caterpillar: '<circle cx="4.5" cy="15" r="2.4"/><circle cx="8.8" cy="14" r="2.4"/><circle cx="13.1" cy="15" r="2.4"/><circle cx="17.4" cy="13.6" r="2.6"/><path d="M16.6 11.1L15.6 8.4M18.6 11.2L20 8.6M4.5 17.4V19.5M8.8 16.4V19.5M13.1 17.4V19.5"/>',
  snowflake: '<path d="M12 2.5V21.5M3.8 7.25L20.2 16.75M3.8 16.75L20.2 7.25M9.6 4L12 6.2L14.4 4M9.6 20L12 17.8L14.4 20M4.2 10.6L7.2 9.6L6.6 6.6M19.8 13.4L16.8 14.4L17.4 17.4M4.2 13.4L7.2 14.4L6.6 17.4M19.8 10.6L16.8 9.6L17.4 6.6"/>',
  bird: '<path d="M3 14c2.5-1 5-.3 6.5 1.6C10.8 11 14.4 8.4 19.5 9.2L21.5 8l-1 2.6c.6 4.6-3 8.4-8.4 8.4-4.3 0-7.5-2-9.1-5z"/><path d="M9.5 15.6c1.6.4 3.4 0 4.8-1.2"/><circle cx="17.6" cy="10.8" r=".6"/>',
  leaf: '<path d="M4.5 19.5C4.5 10.5 10 4.5 19.5 4.5c0 9.5-6 15-15 15z"/><path d="M4.5 19.5L14 10M8.6 15.4h4.2M11.4 12.6V8.4"/>',
  firefly: '<ellipse cx="12" cy="14" rx="2.2" ry="3"/><path d="M12 11V9.2M10 12.5c-2-1.5-4-1.2-5 .3M14 12.5c2-1.5 4-1.2 5 .3M12 3v2.2M5.6 5.6l1.6 1.6M18.4 5.6l-1.6 1.6M12 19.5V21"/>',
  mushroom: '<path d="M3.5 12.5a8.5 7.5 0 0 1 17 0z"/><path d="M9.6 12.5c-.3 3 -.6 5.3-1 8h6.8c-.4-2.7-.7-5-1-8"/><circle cx="9" cy="8.6" r="1"/><circle cx="14.6" cy="9.4" r="1"/>',
  rain: '<path d="M12 3.5c3.5 4.6 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.4 6-11z"/><path d="M9.2 15.2a3 3 0 0 0 2.4 2.6"/>',
};

// Short line for the printed wheel: what you typed, or the first sentence of the note.
export const PRINT_LIMIT = 50;
export const autoPrintLine = (note) => (note || '').trim().split(/(?<=[.!?])\s|\n/)[0].trim();
export const printLineOf = (entry) => (entry?.printLine ?? '').trim() || autoPrintLine(entry?.note);
