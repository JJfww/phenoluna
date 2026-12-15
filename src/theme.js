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
  shootingstar: '<path d="M16 3.5l1.12 2.96 3.16.15-2.47 1.98.84 3.05L16 9.9l-2.65 1.74.84-3.05-2.47-1.98 3.16-.15z"/><path d="M12.5 12L4 20.5M15 13.5L10.5 18M10.5 9.5l-4 4"/>',
  wildflowers: '<circle cx="12" cy="6" r="1.2"/><path d="M12 4V2M12 8v2M10 6H8M14 6h2M10.6 4.6L9.3 3.3M13.4 7.4l1.3 1.3M10.6 7.4L9.3 8.7M13.4 4.6l1.3-1.3"/><path d="M12 10v11M7 12.5V21M17 14v7M3 21h18"/><path d="M5 9.5c0 2 .9 3 2 3s2-1 2-3c-.7.6-1.3.6-2 0-.7.6-1.3.6-2 0z"/><circle cx="17" cy="12" r="2"/>',
  fallleaf: '<path d="M12 2.5l1.6 3.5 1.9-1-.5 3.5 4.5-1.5-1.3 3 2.3 1-4 3 .5 1.5-4.4-.5h-1.2L7 15.5l.5-1.5-4-3 2.3-1-1.3-3L9 8.5 8.5 5l1.9 1z"/><path d="M12 7v14.5M12 12l3-2.5M12 12.5l-3-2.5"/>',
  garden: '<path d="M9.5 9.5c2.5-2.5 5.5-2 6.5-1s1.5 4-1 6.5L4 20z"/><path d="M15.8 8.2c.5-2 1.5-3.5 3-4.5M15.8 8.2c2-.5 3.5-.4 5 .3M15.8 8.2c.3-1.8 0-3.6-1-5M8 14.5l1.5 1.5M10.5 12l1.2 1.2M6.5 17l1 1"/>',
  spider: '<circle cx="12" cy="13" r="3"/><circle cx="12" cy="8.6" r="1.6"/><path d="M12 7V2M9.4 11.8L6 8.5 4 9.5M9 13l-4-1-2 1.5M9.2 14.4L5.5 16l-1 2.5M10 15.6L8 19l.5 2M14.6 11.8L18 8.5l2 1M15 13l4-1 2 1.5M14.8 14.4l3.7 1.6 1 2.5M14 15.6l2 3.4-.5 2"/>',
  robin: '<path d="M18.6 7.6C18 4.8 14.6 4.8 13.6 8.2C10 9 6.5 12 5 15L2.5 16.6 6 16.9C8.5 18.8 12.5 18.8 15 17 17.5 15 18.5 12.5 18.6 9.9z"/><path d="M18.6 7.8L21 8.8 18.6 9.7M14.5 11c1 2 .5 4.5-1.5 6M10.5 18.5V21M13 18.2V21M8 21h8M20.8 9.4c.6 1.2-.4 2 .2 3.2s-.4 2 .2 3.2"/><circle cx="16.4" cy="7.6" r=".6"/>',
  cardinal: '<path d="M18.6 7.6C18.3 5.8 17 4.8 15.5 4.6L13 2.8l.8 2.7c-.6.8-.4 2-.2 2.7C10 9 7.5 11.5 6.5 14L3 18.8l2.7-.6C8.5 18.8 12.5 18.8 15 17c2.5-2 3.5-4.5 3.6-7.1z"/><path d="M18.6 7.8L21 8.8 18.6 9.7M17.2 7.4c.6.7 1 1.6 1.4 2.5M11 18.6V20M13.5 18.2V20M3 20h18"/><circle cx="16.4" cy="7.6" r=".6"/>',
  bluebird: '<path d="M9.5 15L15 11.5l5.5 3.5M10.5 14.3v7.2h9v-7.2"/><circle cx="15" cy="16.8" r="1.3"/><path d="M15 19.3v.8"/><g transform="translate(5.5 -.6) scale(.6)" stroke-width="2.67"><path d="M18.6 7.6C18 4.8 14.6 4.8 13.6 8.2C10 9 6.5 12 5 15L2.5 16.6 6 16.9C8.5 18.8 12.5 18.8 15 17 17.5 15 18.5 12.5 18.6 9.9z"/><path d="M18.6 7.8L21 8.8 18.6 9.7M10.5 18.5V20M13 18.2V20"/><circle cx="16.4" cy="7.6" r=".6"/></g>',
  eagle: '<circle cx="12" cy="6.3" r="1.7"/><path d="M10.8 8.2c-.3 3 0 6 1.2 8.8 1.2-2.8 1.5-5.8 1.2-8.8M11 16.5l-1.5 4h5l-1.5-4"/><path d="M10.8 9C8 8 5 7.5 2 7.5l2 1.8-1.5 1 2.5.5-1 1.2 3-.2c1.5 0 3 .2 4 .7M13.2 9c2.8-1 5.8-1.5 8.8-1.5l-2 1.8 1.5 1-2.5.5 1 1.2-3-.2c-1.5 0-3 .2-4 .7"/>',
  seagull: '<path d="M2.5 9.5Q6.5 6 10 11.5M14 11.5Q16.5 6.5 21.5 8.5"/><ellipse cx="12" cy="12" rx="3" ry="1.3"/><path d="M15 11.7l1.8-.4M3 19c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/>',
  toad: '<path d="M3.5 17C3.5 12 7 9 11.5 9c2.5 0 4 .5 5.5 1.5l1.5-1c1.3-.1 2.1.8 2 2 .3 1.5-.5 3-2 3.5-1 1.5-2.5 2-4.5 2z"/><circle cx="18.6" cy="11" r=".6"/><path d="M15.5 16.5L17 19.5h2.5M6 15c1.5-.5 4-.3 5.5 1.5s-.5 3-2 3H5.5"/><circle cx="8" cy="12" r=".5"/><circle cx="11" cy="11.5" r=".5"/><circle cx="13.5" cy="13" r=".5"/>',
  slug: '<path d="M3 18.5c0-1.5 2-2.5 5-3 3-.5 5-2 7-4 1.5-1.5 3.5-1.5 4.5 0 1 1.5.7 4-.5 5.5-1.2 1.5-3 1.8-5.5 1.8H3z"/><path d="M17.5 10.6L16.5 6.8M19.6 11.2l1-4M13.5 14.2c1.5 1 3.5 1.1 5.5.4"/><circle cx="16.4" cy="6.1" r=".7"/><circle cx="20.7" cy="6.5" r=".7"/>',
  fox: '<path d="M4 4l5 4.5c1.9-.7 4.1-.7 6 0L20 4l-.5 7c1 1 1.5 2 2 3-3 .5-5.5 2-9.5 6.5C8 16 5.5 14.5 2.5 14c.5-1 1-2 2-3z"/><circle cx="9.3" cy="12.3" r=".7"/><circle cx="14.7" cy="12.3" r=".7"/><path d="M11.2 18.4h1.6l-.8 1z"/>',
  coyote: '<path d="M5 4.5L9 7.5l1.5-.5 1.5-3.5.8 4.5c1.5 1.2 2.5 3 3 5 1.5 1 2.5 3 2.5 5.5V21H8.5c0-2.5 0-4.5.5-6-.5-1.5-.8-3-1-4.5L5.7 6z"/><path d="M17.3 19.5c1.5.3 3 .8 4.2 2M11.5 21v-4"/><circle cx="9.6" cy="8.7" r=".5"/><path d="M21.5 7.5a3 3 0 1 1-3.3-4 2.4 2.4 0 0 0 3.3 4z"/>',
  deer: '<path d="M9.5 10c0-1 1-1.5 2.5-1.5s2.5.5 2.5 1.5c0 3-1 7-2.5 9.5C10.5 17 9.5 13 9.5 10z"/><path d="M9.6 10.2C7.5 10 6 9 5.5 8c2-.4 3.5.4 4.3 1.4M14.4 10.2c2.1-.2 3.6-1.2 4.1-2.2-2-.4-3.5.4-4.3 1.4M10.5 8.6C9.5 6.5 8 5 6 4M8.5 5.6L8 2.5M7 4.6l-3-.8M13.5 8.6c1-2.1 2.5-3.6 4.5-4.6M15.5 5.6l.5-3.1M17 4.6l3-.8"/><circle cx="10.8" cy="11.5" r=".5"/><circle cx="13.2" cy="11.5" r=".5"/><circle cx="12" cy="18.2" r=".7"/>',
  chicken: '<path d="M6.5 9.5c-1 2.5-.5 6 2.5 8 3 2 8 1.5 10-1.5 1.5-2.5 1.5-6 .5-9.5l-2 3-.5-3-1.5 3.5c-2 1.5-4.5 1-5.5-.5.5-1.3.4-3.2-.5-4-1-.9-2.7-.8-3.5.3-.7 1-.4 2.8.5 3.7z"/><path d="M6.3 5.3c-.3-1.2.4-1.9 1.2-1.6.2-.8 1.3-1 1.7-.2.7-.3 1.5.2 1.2 1.2M5.8 6.8L4 7.6l1.8.6M6 8.6c-.5 1 0 1.8.7 1.6M11 13c2 2.5 5 2.5 6.5.5M11 18.8v2.7M14.5 18.9v2.6M9.5 21.5h3M13 21.5h3"/><circle cx="7.6" cy="6.6" r=".5"/>',
  creek: '<path d="M8 2.5C5 6 13 9 9 13s-3 6 1 8.5M15 2.5c-3 3.5 5 6.5 1 10.5s-3 6 1 8.5"/><path d="M11.5 7c.8.6 1.6.6 2.4 0M11 15.5c.8.6 1.6.6 2.4 0M3 18.5l1-2 1 2M19 8.5l1-2 1 2"/>',
  pond: '<ellipse cx="12" cy="17" rx="9.5" ry="3.5"/><path d="M6 17.2c0-.7 1.4-1.2 3-1.2s3 .5 3 1.2-1.4 1.2-3 1.2-3-.5-3-1.2zM9 17.2l2-1"/><path d="M17 15.5V4.5M19.5 15.8V7.5M16.2 6.5c0-1.5 1.6-1.5 1.6 0v3c0 1.5-1.6 1.5-1.6 0zM18.7 9c0-1.5 1.6-1.5 1.6 0v2.5c0 1.5-1.6 1.5-1.6 0z"/>',
  lake: '<path d="M2 12h20M4 12l2-5 2 5M8.5 12L11 5l2.5 7M14 12l2-4.5 2 4.5M18 12l1.5-3.5L21 12M5 15.5h5M14 15.5h4M7 18.5h9M4 21h4M12 21h7"/>',
  ice: '<path d="M3.5 14.5L8 9.5h13l-4.5 5z"/><path d="M10 9.5l1.5 2.2-1.5 1.3 1 1.5M15 9.5l-.5 2 2 1-1 2"/><path d="M3 18.5c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/>',
  waves: '<path d="M2 19c4 0 5-10 11-11 4.5-.7 7.5 2.5 6.5 5-.7 1.8-3.2 2-3.9.4-.5-1.3.6-2.4 1.7-1.9M6 19c1.5-2 2.5-5 5-7M2 21.5c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/>',
  ocean: '<path d="M12 3v12H5zM13.5 5v10h5zM4 15.5h16l-2.5 3h-11z"/><path d="M2 21.5c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/>',
  beach: '<path d="M4.5 10a7.5 6 0 0 1 15 0c-1.2-.8-2.5-.8-3.75 0-1.25-.8-2.5-.8-3.75 0-1.25-.8-2.5-.8-3.75 0-1.25-.8-2.5-.8-3.75 0z"/><path d="M12 4v15M2 21c3-1.5 6-2 10-2s7 .5 10 2"/>',
  seashell: '<path d="M12 20.5L4.5 11C4 7 7.5 4 12 4s8 3 7.5 7z"/><path d="M12 20.5L8.2 4.7M12 20.5V4M12 20.5l3.8-15.8M12 20.5L5.2 8M12 20.5L18.8 8M10 20.5h4l-.5 1.5h-3z"/>',
  palmtree: '<path d="M11 21.5c.5-5.5 1.5-9.5 1.5-13M12.5 8.5C10 5.5 6 5.5 3.5 8M12.5 8.5c-2-.5-5 1-6.5 4M12.5 8.5c2.5-3 6.5-3 8.5-.5M12.5 8.5c2 -.5 5 1 6 4M12.5 8.5c-.5-2.5 0-4.5 2-6M11.2 18h1.4M11.6 15h1.4M12 12h1.2M7 21.5h10"/>',
  rock: '<path d="M3 19c0-4 2-8 6-9.5 2-1 5-1 7 .5 3 1.5 5 5 5 9z"/><path d="M9 9.5l2 4.5 4-1M11 14l-2 5M15 13l1.5 6M2 19h20"/>',
  hill: '<path d="M2 20.5c3-6 9-6 12 0M10.65 16.72C13 13 18 12.5 22 15.5M2 20.5h20"/>',
  mountain: '<path d="M2 20L9 7l4 6 3-4 6 11z"/><path d="M6.3 12l1.3 1.2L9 12l1.6 1.4 1.7-1.4"/>',
  trail: '<path d="M5 21.5c3-4.5 10-4.5 8-8.5s-4-3.5-1-6M14 21.5c2-3.5 6-5.5 2.5-9S12 9.5 13 7M5 13V5M2.5 6H8l1 1-1 1H2.5z"/>',
  duck: '<path d="M4.3 10.3c.2 1.2 1.2 2 2.7 2.2-2 1-2.5 3.5-1 5h11c2.5 0 4-2 4.5-5-2 1-4 1-6.5 0-2.5-.8-5-.5-6 0 .8-.8 1-2 .6-3.3-.6-1.8-2.8-2.4-4.3-1.5-.8.5-1.2 1.5-1 2.8z"/><path d="M4.4 9.4L2 10.2l2.4.7M10.5 14.5c2 1.3 5 1.3 7-.5M2 20.5c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/><circle cx="6.7" cy="9" r=".5"/>',
};

// The stamp picker shows one group at a time. Every stamp is in exactly one group.
export const STAMP_GROUPS = [
  { name: 'Weather & sky', stamps: ['sun', 'sunset', 'cloud', 'rain', 'storm', 'fog', 'wind', 'snowflake', 'rainbow', 'moon', 'stars', 'shootingstar'] },
  { name: 'Plants', stamps: ['tree', 'evergreen', 'leaf', 'sprout', 'daffodil', 'berries', 'acorn', 'mushroom', 'garden'] },
  { name: 'Bugs & insects', stamps: ['butterfly', 'caterpillar', 'bee', 'ladybug', 'dragonfly', 'firefly', 'web', 'spider'] },
  { name: 'Birds', stamps: ['bird', 'owl', 'eagle', 'duck', 'flock', 'feather', 'nest'] },
  { name: 'Other wildlife', stamps: ['tracks', 'rabbit', 'frog', 'fish', 'snail', 'turtle', 'toad', 'slug', 'fox', 'coyote', 'deer'] },
  { name: 'Water & land', stamps: ['creek', 'pond', 'lake', 'ice', 'waves', 'ocean', 'beach', 'seashell', 'palmtree', 'rock', 'hill', 'mountain', 'trail'] },
  { name: 'Other', stamps: ['dog', 'cat', 'child', 'heart', 'house', 'campfire', 'chicken'] },
];
// Taken out of the picker but kept drawn, so days that already used them still show them.
export const RETIRED_STAMPS = ['robin', 'cardinal', 'bluebird', 'seagull', 'tulip', 'wildflowers', 'fallleaf'];
// The word under a stamp in the picker; the stamp's key otherwise. The note says which bird or flower.
const STAMP_LABELS = { bird: 'songbird', duck: 'waterfowl', daffodil: 'flower', shootingstar: 'shooting star', web: 'spider web', palmtree: 'palm tree', fallleaf: 'fall leaf' };
export const stampLabel = (name) => STAMP_LABELS[name] || name;
export const groupOfStamp = (name) => Math.max(0, STAMP_GROUPS.findIndex((g) => g.stamps.includes(name)));

// Short line for the printed wheel: what you typed, or the first sentence of the note.
export const PRINT_LIMIT = 50;
const firstSentence = (note) => (note || '').trim().split(/(?<=[.!?])\s|\n/)[0].trim();
const tidy = (text) => text.replace(/[\s,;:—–-]+$/, '').trim();
const capital = (text) => (text ? text[0].toUpperCase() + text.slice(1) : text);
// Natural places to cut a long sentence, best first.
const BREAKS = [/;\s/g, /\s[—–]\s|\s-\s/g, /,\s/g, /\s(?:and|but|so|because|while|when|as|then|until|after|before|with)\s/gi];

// Shortens one sentence to fit the print: cut at a natural break, else at a word, with "…".
export function shortenLine(text, limit = PRINT_LIMIT) {
  let t = text.trim().replace(/^(today|so|well)[,\s]+/i, '');
  t = capital(t);
  if (t.length <= limit) return t;
  for (const pattern of BREAKS) {
    let best = '';
    for (const m of t.matchAll(pattern)) {
      const head = tidy(t.slice(0, m.index));
      if (head.length <= limit && head.length >= 12) best = head;
    }
    if (best) return best;
  }
  const cut = t.slice(0, limit - 1);
  const space = cut.lastIndexOf(' ');
  return `${tidy(space > 12 ? cut.slice(0, space) : cut)}…`;
}

// The line used on the printed wheel when none was typed: the note's first sentence if it fits,
// else the stamp's words if they fit, else the first sentence shortened. Always fits PRINT_LIMIT.
export function autoPrintLine(entry) {
  const sentence = firstSentence(entry?.note);
  if (sentence.length <= PRINT_LIMIT) return sentence;
  const label = (wonderOf(entry)?.label || '').trim();
  if (label && label.length <= PRINT_LIMIT) return label;
  return shortenLine(sentence);
}
export const printLineOf = (entry) => (entry?.printLine ?? '').trim() || autoPrintLine(entry);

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
