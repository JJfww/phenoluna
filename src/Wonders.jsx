import { useState } from 'react';
import { shortDate } from './astro.js';
import { Stamp } from './icons.jsx';
import { fontStyle, wonderOf } from './theme.js';

// Every stamped observation of the year, in order. Firsts are one kind of wonder.
export default function Wonders({ wheel, entries, settings, partners, showPartners, onOpen }) {
  const [onlyFirsts, setOnlyFirsts] = useState(false);
  const rows = [];
  for (const d of wheel.days) {
    const mine = wonderOf(entries[d.key]);
    if (mine) rows.push({ key: d.key, who: settings, wonder: mine, mine: true });
    if (showPartners) for (const p of partners) { const w = wonderOf(p.byDate[d.key]); if (w) rows.push({ key: d.key, who: p, wonder: w }); }
  }
  const shown = onlyFirsts ? rows.filter((r) => r.wonder.first) : rows;
  return (
    <div className="page">
      <header className="pagehead">
        <h1 className="serif">Wonders</h1>
        <p className="muted small">A painted sky, a first daffodil, a storm that never came: everything you stamped this year, in order.</p>
        <div className="toggle self-start" role="group" aria-label="Which wonders to show">
          <button aria-pressed={!onlyFirsts} className={!onlyFirsts ? 'on' : ''} onClick={() => setOnlyFirsts(false)}>All</button>
          <button aria-pressed={onlyFirsts} className={onlyFirsts ? 'on' : ''} onClick={() => setOnlyFirsts(true)}>Firsts</button>
        </div>
      </header>
      {shown.length === 0 && <p className="muted pad small">{onlyFirsts ? 'No firsts yet. When you stamp something, tick “It’s a first of the year.”' : 'Nothing stamped yet. On any day page, tap Stamp to mark something you noticed.'}</p>}
      <ul className="firstlist">
        {shown.map((r) => (
          <li key={`${r.key}-${r.mine ? 'me' : r.who.id}`}>
            <button onClick={() => onOpen(r.key)}>
              <span className="stampdisc"><Stamp name={r.wonder.stamp} size={30} color={r.who.ink} /></span>
              <span className="stack gap2 grow">
                <span style={{ ...fontStyle(r.who.font, 17), color: '#2A2733' }}>{r.wonder.label || 'Something I noticed'}</span>
                <span className="tiny">{shortDate(r.key)}{r.wonder.first && ' · A first'}{!r.mine && ` · ${r.who.name || 'Partner'}`}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
