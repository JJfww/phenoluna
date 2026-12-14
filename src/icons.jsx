import { STAMPS } from './theme.js';

const P = {
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  today: '<path d="M5 4h14v17H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  wonders: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  photo: '<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6l1.5-2.5h4L15.5 6"/>',
  sketch: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
  stamp: '<path d="M9 3h6v5l2 3H7l2-3z"/><path d="M5 14h14v3H5zM7 20h10"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  location: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  save: '<path d="M12 3v12M7 10l5 5 5-5M4 19h16"/>',
  open: '<path d="M12 15V3M7 8l5-5 5 5M4 19h16"/>',
};

export function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: P[name] }} />;
}

export function Stamp({ name, size = 32, color = 'currentColor', label }) {
  if (!STAMPS[name]) return null;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} dangerouslySetInnerHTML={{ __html: STAMPS[name] }} />;
}

// The moon as it looks that night (northern hemisphere): angle 0 new, 180 full.
export function moonPath(cx, cy, r, angle, lit) {
  if (lit < 0.015 || lit > 0.985) return null;
  const wax = angle < 180;
  const rx = Math.abs(1 - 2 * lit) * r;
  const limb = wax ? 1 : 0;
  const term = wax ? (lit < 0.5 ? 0 : 1) : (lit < 0.5 ? 1 : 0);
  return `M${cx} ${cy - r}A${r} ${r} 0 0 ${limb} ${cx} ${cy + r}A${rx} ${r} 0 0 ${term} ${cx} ${cy - r}Z`;
}

export function MoonShape({ cx = 0, cy = 0, r, angle, lit, light = '#F1E6C8', dark = '#2A3050', stroke }) {
  const d = moonPath(cx, cy, r, angle, lit);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={lit > 0.985 ? light : dark} stroke={stroke} strokeWidth={stroke ? 0.8 : undefined} />
      {d && <path d={d} fill={light} />}
    </g>
  );
}

export function Moon({ size, angle, lit, label }) {
  const r = size / 2 - 1;
  return (
    <svg width={size} height={size} viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} role="img" aria-label={label}>
      <MoonShape r={r} angle={angle} lit={lit} />
    </svg>
  );
}
