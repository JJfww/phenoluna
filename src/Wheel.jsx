import { useMemo } from 'react';
import { getWheel, moonOn, dateOf } from './astro.js';
import { MoonShape } from './icons.jsx';
import { glow, wonderOf } from './theme.js';

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SEASON_FILL = ['#1F2A44', '#1E3330', '#33301F', '#3A2722'];

const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const f = (n) => n.toFixed(2);

// The year as a circle: the opening solstice at the top, running clockwise.
export default function Wheel({ year, todayKey, selectedKey, entries, partners, showPartners, ink, onPick }) {
  const w = getWheel(year);
  const N = w.days.length;
  const ang = (i) => (-90 + ((i + 0.5) / N) * 360) * (Math.PI / 180);
  const edge = (i) => (-90 + (i / N) * 360) * (Math.PI / 180);
  const deg = (i) => -90 + ((i + 0.5) / N) * 360;
  const upright = (r, d) => { const [x, y] = polar(r, (d * Math.PI) / 180); const n = ((d % 360) + 360) % 360; return `translate(${f(x)} ${f(y)}) rotate(${f(n > 0 && n < 180 ? d - 90 : d + 90)})`; };
  const band = (r1, r2, i0, i1) => {
    const a0 = edge(i0); const a1 = edge(i1); const large = (i1 - i0) / N > 0.5 ? 1 : 0;
    const [x1, y1] = polar(r2, a0); const [x2, y2] = polar(r2, a1); const [x3, y3] = polar(r1, a1); const [x4, y4] = polar(r1, a0);
    return `M${f(x1)} ${f(y1)}A${r2} ${r2} 0 ${large} 1 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${r1} ${r1} 0 ${large} 0 ${f(x4)} ${f(y4)}Z`;
  };

  const months = useMemo(() => {
    const starts = w.days.filter((d) => d.d === 1).map((d) => d.i);
    const spans = []; let s = 0;
    for (const x of starts) { spans.push([s, x]); s = x; }
    spans.push([s, N]);
    return spans;
  }, [w, N]);

  const seasonEdges = [...w.seasonStarts.map((s) => w.index.get(s.key)), N];
  const inWheel = w.index.has(todayKey);
  const markIndex = w.index.get(selectedKey) ?? (inWheel ? w.index.get(todayKey) : 0);
  const markKey = w.days[markIndex].key;
  const m = moonOn(markKey);
  const until = Math.round((dateOf(w.startKey) - dateOf(todayKey)) / 864e5);

  const pick = (e) => {
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const r = Math.hypot(p.x, p.y);
    if (r < 58 || r > 185) return;
    let a = (Math.atan2(p.y, p.x) * 180) / Math.PI + 90;
    if (a < 0) a += 360;
    onPick(w.days[Math.min(N - 1, Math.floor((a / 360) * N))].key);
  };

  const [mx, my] = polar(180, ang(markIndex));
  return (
    <svg className="wheel" viewBox="-185 -185 370 370" onClick={pick} role="img" aria-label={`The year from ${w.startKey} to ${w.endKey} as a wheel. Tap a day to open it.`}>
      {[0, 1, 2, 3].map((k) => <path key={k} d={band(58, 106, seasonEdges[k], seasonEdges[k + 1])} fill={SEASON_FILL[k]} />)}
      <circle r="146" fill="none" stroke="#343B57" />
      <circle r="176" fill="none" stroke="#343B57" />
      {months.map(([i0, i1]) => {
        const [x1, y1] = polar(176, edge(i0)); const [x2, y2] = polar(106, edge(i0));
        return (
          <g key={i0}>
            <text transform={upright(163, (deg(i0) + deg(i1 - 1)) / 2)} textAnchor="middle" dominantBaseline="middle" fontSize="9" letterSpacing="1.2" fill="#B9B4C6">{MON[w.days[i0].m].toUpperCase()}</text>
            {i0 > 0 && <line x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} stroke="#343B57" />}
          </g>
        );
      })}
      {w.days.map((d) => {
        const sun = d.wd === 0; const [x1, y1] = polar(146, ang(d.i)); const [x2, y2] = polar(sun ? 139 : 142.5, ang(d.i));
        return <line key={d.key} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} stroke={sun ? '#8F8AA6' : '#4A5170'} strokeWidth={sun ? 1 : 0.6} />;
      })}
      {w.quarters.filter((q) => q.quarter === 0 || q.quarter === 2).map((q) => {
        const [x, y] = polar(126, ang(q.i));
        return <MoonShape key={q.key} cx={x} cy={y} r={5} angle={q.quarter ? 180 : 0} lit={q.quarter ? 1 : 0} dark="#161A2B" stroke="#8F8AA6" />;
      })}
      {w.days.map((d) => {
        const mine = entries[d.key];
        const theirs = showPartners ? partners.filter((p) => p.byDate[d.key]) : [];
        if (!mine && !theirs.length) return null;
        return (
          <g key={`e${d.key}`}>
            {mine && (() => { const [x, y] = polar(118, ang(d.i)); return <circle cx={f(x)} cy={f(y)} r={wonderOf(mine) ? 3.4 : 2.2} fill={glow(ink)} />; })()}
            {theirs.map((p, n) => { const [x, y] = polar(111 - 5 * n, ang(d.i)); return <circle key={p.id} cx={f(x)} cy={f(y)} r={wonderOf(p.byDate[d.key]) ? 3 : 2} fill="none" stroke={glow(p.ink)} strokeWidth="1.3" />; })}
          </g>
        );
      })}
      {w.sabbats.map((s) => {
        const [x, y] = polar(106, ang(s.i));
        return (
          <g key={s.key}>
            <circle cx={f(x)} cy={f(y)} r={s.major ? 3 : 2.2} fill="#E2BE73" />
            {s.major && <text transform={upright(92, deg(s.i))} textAnchor="middle" dominantBaseline="middle" fontFamily="Fraunces, serif" fontStyle="italic" fontSize="10" fill="#E2BE73">{s.name}</text>}
          </g>
        );
      })}
      <line x1={f((mx / 180) * 58)} y1={f((my / 180) * 58)} x2={f(mx)} y2={f(my)} stroke="#E2BE73" strokeWidth="1.5" />
      <circle cx={f(mx)} cy={f(my)} r="3.5" fill="#E2BE73" />
      <circle r="58" fill="#161A2B" stroke="#343B57" />
      <MoonShape cx={0} cy={-18} r={14} angle={m.angle} lit={m.lit} />
      {until > 0 && !selectedKey ? (
        <>
          <text y="14" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="15" fill="#EDE6D6">Begins in {until}</text>
          <text y="30" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#B9B4C6">{until === 1 ? 'DAY' : 'DAYS'}</text>
        </>
      ) : (
        <>
          <text y="16" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fill="#EDE6D6">Day {markIndex + 1}</text>
          <text y="32" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#B9B4C6">OF {N}</text>
        </>
      )}
    </svg>
  );
}
