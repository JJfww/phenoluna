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

// Drawn stamps (24 × 24, stroked) for anything you notice. Ask for more and they get added here.
export const STAMPS = {
  sunset: '<path d="M3 17h18M7 20.5h10"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 6.5V9.5M5.6 9.6l1.7 1.7M18.4 9.6l-1.7 1.7M2.5 14h2M19.5 14h2"/>',
  cloud: '<path d="M7 18.5h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 18.5z"/>',
  rain: '<path d="M12 3.5c3.5 4.6 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.4 6-11z"/><path d="M9.2 15.2a3 3 0 0 0 2.4 2.6"/>',
  rainbow: '<path d="M2.5 18a9.5 9.5 0 0 1 19 0M5.5 18a6.5 6.5 0 0 1 13 0M8.5 18a3.5 3.5 0 0 1 7 0"/>',
  wind: '<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',
  snowflake: '<path d="M12 2.5V21.5M3.8 7.25L20.2 16.75M3.8 16.75L20.2 7.25M9.6 4L12 6.2L14.4 4M9.6 20L12 17.8L14.4 20M4.2 10.6L7.2 9.6L6.6 6.6M19.8 13.4L16.8 14.4L17.4 17.4M4.2 13.4L7.2 14.4L6.6 17.4M19.8 10.6L16.8 9.6L17.4 6.6"/>',
  moon: '<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z"/>',
  stars: '<path d="M9 3.5l1.4 3.6 3.6 1.4-3.6 1.4L9 13.5 7.6 9.9 4 8.5l3.6-1.4zM17 12l.9 2.1 2.1.9-2.1.9L17 18l-.9-2.1-2.1-.9 2.1-.9zM6.5 16.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/>',
  tree: '<path d="M12 21.5v-6.5M12 15c-4.5 0-7-2.5-7-5.5S7.5 4 9.5 4.5C10 3 11 2.5 12 2.5s2 .5 2.5 2C16.5 4 19 6.5 19 9.5S16.5 15 12 15z"/><path d="M12 15l-3-3M12 13l2.5-2.5"/>',
  leaf: '<path d="M4.5 19.5C4.5 10.5 10 4.5 19.5 4.5c0 9.5-6 15-15 15z"/><path d="M4.5 19.5L14 10M8.6 15.4h4.2M11.4 12.6V8.4"/>',
  daffodil: '<circle cx="12" cy="8" r="2.2"/><circle cx="12" cy="3.8" r="2"/><circle cx="15.7" cy="6" r="2"/><circle cx="15.7" cy="10.1" r="2"/><circle cx="12" cy="12.2" r="2"/><circle cx="8.3" cy="10.1" r="2"/><circle cx="8.3" cy="6" r="2"/><path d="M12 14.2V22M12 19c-2.5-1-4-3-4.5-5.5"/>',
  mushroom: '<path d="M3.5 12.5a8.5 7.5 0 0 1 17 0z"/><path d="M9.6 12.5c-.3 3 -.6 5.3-1 8h6.8c-.4-2.7-.7-5-1-8"/><circle cx="9" cy="8.6" r="1"/><circle cx="14.6" cy="9.4" r="1"/>',
  bird: '<path d="M3 14c2.5-1 5-.3 6.5 1.6C10.8 11 14.4 8.4 19.5 9.2L21.5 8l-1 2.6c.6 4.6-3 8.4-8.4 8.4-4.3 0-7.5-2-9.1-5z"/><path d="M9.5 15.6c1.6.4 3.4 0 4.8-1.2"/><circle cx="17.6" cy="10.8" r=".6"/>',
  butterfly: '<path d="M12 7.5v11.5M12 9.5c-2-4-8-5-8-1 0 3 3 4.5 8 4M12 9.5c2-4 8-5 8-1 0 3-3 4.5-8 4M12 12.5c-3 0-6 1.5-5.5 4 .5 2 3.5 1.5 5.5-1.5M12 12.5c3 0 6 1.5 5.5 4-.5 2-3.5 1.5-5.5-1.5M11.2 7.5L9.8 5M12.8 7.5L14.2 5"/>',
  caterpillar: '<circle cx="4.5" cy="15" r="2.4"/><circle cx="8.8" cy="14" r="2.4"/><circle cx="13.1" cy="15" r="2.4"/><circle cx="17.4" cy="13.6" r="2.6"/><path d="M16.6 11.1L15.6 8.4M18.6 11.2L20 8.6M4.5 17.4V19.5M8.8 16.4V19.5M13.1 17.4V19.5"/>',
  firefly: '<ellipse cx="12" cy="14" rx="2.2" ry="3"/><path d="M12 11V9.2M10 12.5c-2-1.5-4-1.2-5 .3M14 12.5c2-1.5 4-1.2 5 .3M12 3v2.2M5.6 5.6l1.6 1.6M18.4 5.6l-1.6 1.6M12 19.5V21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  storm: '<path d="M7 15.5h10.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 15.5z"/><path d="M12.8 13l-2.3 4h3l-2.3 4.5"/>',
  fog: '<path d="M3 8c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 12.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
  evergreen: '<path d="M12 2.5L7 9.5h3l-4.5 6h4L6 20h12l-3.5-4.5h4L14 9.5h3z"/><path d="M12 20v2"/>',
  sprout: '<path d="M12 21v-9M12 12c0-3.5-2.5-6-6.5-6 0 3.5 2.5 6 6.5 6zM12 14.5c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6zM7 21h10"/>',
  tulip: '<path d="M7.5 4.5l2.2 2.2L12 3.5l2.3 3.2 2.2-2.2v4.5a4.5 4.5 0 0 1-9 0z"/><path d="M12 13.5v8M12 19c-1.2-2.2-3.2-3.4-5.5-3.4.4 2.3 2.5 3.6 5.5 3.4z"/>',
  berries: '<circle cx="8.5" cy="15.5" r="3"/><circle cx="15.5" cy="15.5" r="3"/><circle cx="12" cy="19.8" r="2.4"/><path d="M8.5 12.5L12 6l3.5 6.5M12 6c1.5-1.6 4-2 6-1-1.5 1.6-4 2-6 1z"/>',
  acorn: '<path d="M5.5 10.5a6.5 4.5 0 0 1 13 0z"/><path d="M12 6V3.5M6.5 10.5c0 5 2.5 9 5.5 10 3-1 5.5-5 5.5-10"/>',
  bee: '<ellipse cx="12.5" cy="14" rx="5.5" ry="4"/><circle cx="5" cy="14" r="2"/><path d="M10.5 10.3v7.4M13.5 10.1v7.8M18 14h2.2M4.2 12.2L3 10M5.8 12.2l.6-2.3"/><path d="M10.5 10.3c-2-3-.5-6 1.8-5.3 1.6.5 1.4 3 .2 5.2M13.5 10.1c.6-3 3.2-4.3 4.5-2.8 1 1.2-.3 3-2.2 4"/>',
  ladybug: '<circle cx="12" cy="13.5" r="6.5"/><path d="M12 7v13M9.5 7.5a2.5 2.5 0 0 1 5 0M10 5.6L8.6 3.5M14 5.6l1.4-2.1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9.2" cy="16.5" r="1"/><circle cx="14.8" cy="16.5" r="1"/>',
  dragonfly: '<path d="M12 6v15"/><circle cx="12" cy="4.5" r="1.5"/><path d="M12 8c-3-2.5-8-2.5-9-1 1 2 6 2.5 9 1zM12 8c3-2.5 8-2.5 9-1-1 2-6 2.5-9 1zM12 10.5c-2.5-.5-7 .5-7.5 2.3 1.5 1.2 5.5-.5 7.5-2.3zM12 10.5c2.5-.5 7 .5 7.5 2.3-1.5 1.2-5.5-.5-7.5-2.3z"/>',
  web: '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/><path d="M12 8l2.8 1.2L16 12l-1.2 2.8L12 16l-2.8-1.2L8 12l1.2-2.8zM12 4.5l5.3 2.2 2.2 5.3-2.2 5.3-5.3 2.2-5.3-2.2L4.5 12l2.2-5.3z"/>',
  flock: '<path d="M3 9.5q2-2 3.5 0 1.5-2 3.5 0M11 5.5q2-2 3.5 0 1.5-2 3.5 0M13 13.5q2-2 3.5 0 1.5-2 3.5 0M5 17.5q2-2 3.5 0 1.5-2 3.5 0"/>',
  owl: '<path d="M6 4.5l2.5 2.5h7L18 4.5v10a6 6 0 0 1-12 0z"/><circle cx="9.5" cy="11" r="2"/><circle cx="14.5" cy="11" r="2"/><path d="M11.2 13.5L12 15l.8-1.5M9.5 20.3v1.5M14.5 20.3v1.5"/>',
  feather: '<path d="M19.5 4.5C12 5 7 10 6.5 17.5c5.5-.5 11.5-5 13-13z"/><path d="M4 20.5L16 8.5M9.5 15h4M12.5 12l4-.4"/>',
  nest: '<path d="M3.5 13h17c-.5 4-4 6.5-8.5 6.5S4 17 3.5 13z"/><path d="M5.5 15.8h13M8 18.2h8"/><ellipse cx="8.5" cy="10.4" rx="2" ry="2.6"/><ellipse cx="12" cy="9.6" rx="2" ry="2.6"/><ellipse cx="15.5" cy="10.4" rx="2" ry="2.6"/>',
  tracks: '<ellipse cx="12" cy="16" rx="4" ry="3.5"/><ellipse cx="6" cy="10.5" rx="1.8" ry="2.3"/><ellipse cx="9.8" cy="6.5" rx="1.8" ry="2.4"/><ellipse cx="14.2" cy="6.5" rx="1.8" ry="2.4"/><ellipse cx="18" cy="10.5" rx="1.8" ry="2.3"/>',
  rabbit: '<circle cx="12" cy="15" r="5.5"/><path d="M10 9.9C9 6 9 3 10.2 2.8s2 3.5 1.6 7M14 9.9c1-3.9 1-6.9-.2-7.1s-2 3.5-1.6 7"/><circle cx="10" cy="14.5" r=".6"/><circle cx="14" cy="14.5" r=".6"/><path d="M11.2 17l.8.6.8-.6"/>',
  frog: '<ellipse cx="12" cy="14.5" rx="8" ry="5.5"/><circle cx="8.3" cy="8.6" r="2.4"/><circle cx="15.7" cy="8.6" r="2.4"/><circle cx="8.3" cy="8.6" r=".5"/><circle cx="15.7" cy="8.6" r=".5"/><path d="M8 15.5c2.5 1.5 5.5 1.5 8 0"/>',
  fish: '<path d="M3 12c3-4.5 9-6 13.5-2l4-3v10l-4-3C12 18 6 16.5 3 12z"/><circle cx="7.5" cy="11.3" r=".7"/><path d="M10.5 9.5c1 1.5 1 3.5 0 5"/>',
  snail: '<circle cx="10.5" cy="12" r="6"/><path d="M10.5 12a1.5 1.5 0 1 1 1.5 1.5 3 3 0 0 1-3-3 4.5 4.5 0 0 1 4.5-4.5"/><path d="M2.5 18.5h15a3 3 0 0 0 3-3V11M20.5 11l-1-3M20.5 11l1.6-2.6"/>',
  turtle: '<path d="M4 15a7 6 0 0 1 14 0z"/><path d="M8 15l1.5-4h5l1.5 4M18 15c1-2.5 4-2.5 4 0s-2 1.5-4 0M6.5 15v2.5M15.5 15v2.5"/>',
  dog: '<path d="M7 7.5C4.5 6 3 8 3.5 11s1.5 4 3 3.5M17 7.5c2.5-1.5 4 .5 3.5 3.5s-1.5 4-3 3.5"/><path d="M7 7.5C8 6 10 5.5 12 5.5s4 .5 5 2c1 2 1 5 .5 7.5-.8 3.5-3 5.5-5.5 5.5s-4.7-2-5.5-5.5C6 12.5 6 9.5 7 7.5z"/><circle cx="9.8" cy="11.5" r=".7"/><circle cx="14.2" cy="11.5" r=".7"/><path d="M11 15h2l-1 1.2zM12 16.2v1.3"/>',
  cat: '<path d="M5 4.5l3.5 4a8 8 0 0 1 7 0l3.5-4V13A7 6.5 0 0 1 5 13z"/><circle cx="9.5" cy="12.5" r=".7"/><circle cx="14.5" cy="12.5" r=".7"/><path d="M11.2 15h1.6l-.8 1zM12 16v1M2.5 14.5l4.5.5M3 18l4-1.3M21.5 14.5L17 15M21 18l-4-1.3"/>',
  child: '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5v7M12 9.5L7.5 6M12 9.5l4.5-3.5M12 14.5l-3 6.5M12 14.5l3 6.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  house: '<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  campfire: '<path d="M12 3c2.5 3 4.5 5 4.5 8a4.5 4.5 0 0 1-9 0c0-1.5.8-2.8 1.8-3.6.2 1.4.9 2.3 1.9 2.6-.6-2.4 0-4.8.8-7z"/><path d="M5 20.5l14-3M5 17.5l14 3"/>',
};

// The stamp picker shows one group at a time. Every stamp is in exactly one group.
export const STAMP_GROUPS = [
  { name: 'Weather & sky', stamps: ['sun', 'sunset', 'cloud', 'rain', 'storm', 'fog', 'wind', 'snowflake', 'rainbow', 'moon', 'stars'] },
  { name: 'Plants', stamps: ['tree', 'evergreen', 'leaf', 'sprout', 'daffodil', 'tulip', 'berries', 'acorn', 'mushroom'] },
  { name: 'Bugs & insects', stamps: ['butterfly', 'caterpillar', 'bee', 'ladybug', 'dragonfly', 'firefly', 'web'] },
  { name: 'Birds', stamps: ['bird', 'flock', 'owl', 'feather', 'nest'] },
  { name: 'Other wildlife', stamps: ['tracks', 'rabbit', 'frog', 'fish', 'snail', 'turtle'] },
  { name: 'Other', stamps: ['dog', 'cat', 'child', 'heart', 'house', 'campfire'] },
];
export const groupOfStamp = (name) => Math.max(0, STAMP_GROUPS.findIndex((g) => g.stamps.includes(name)));

// Short line for the printed wheel: what you typed, or the first sentence of the note.
export const PRINT_LIMIT = 50;
export const autoPrintLine = (note) => (note || '').trim().split(/(?<=[.!?])\s|\n/)[0].trim();
export const printLineOf = (entry) => (entry?.printLine ?? '').trim() || autoPrintLine(entry?.note);

// Something noticed and stamped. Older entries saved it as `first`; those were all firsts.
export const wonderOf = (entry) => entry?.wonder || (entry?.first ? { ...entry.first, first: true } : null);

// A gentle nudge in the empty note, different each day.
export const PROMPTS = [
  'What did the sky do today?', 'What was the light like?', 'What did you hear outside?',
  'What’s budding, blooming or fading?', 'Which birds or animals did you see?', 'What was the weather really like?',
  'What did the air smell like?', 'Where was the moon?', 'What surprised you outside today?',
  'What changed since yesterday?', 'What did the wind do?', 'What was the most beautiful thing you saw?',
];
export const promptFor = (key) => PROMPTS[Math.floor(new Date(`${key}T12:00:00`).getTime() / 864e5) % PROMPTS.length];
