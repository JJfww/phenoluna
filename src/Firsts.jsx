import { shortDate } from './astro.js';
import { Stamp } from './icons.jsx';
import { fontStyle } from './theme.js';

export default function Firsts({ wheel, entries, settings, partners, showPartners, onOpen }) {
  const rows = [];
  for (const d of wheel.days) {
    const mine = entries[d.key];
    if (mine?.first) rows.push({ key: d.key, who: settings, first: mine.first, mine: true });
    if (showPartners) for (const p of partners) if (p.byDate[d.key]?.first) rows.push({ key: d.key, who: p, first: p.byDate[d.key].first });
  }
  return (
    <div className="page">
      <header className="pagehead">
        <h1 className="serif">Firsts</h1>
        <p className="muted small">The first daffodil, the first snow: every first of the year, in order.</p>
      </header>
      {rows.length === 0 && <p className="muted pad">No firsts yet. On any day page, tap “A first” to mark one with a stamp.</p>}
      <ul className="firstlist">
        {rows.map((r) => (
          <li key={`${r.key}-${r.mine ? 'me' : r.who.id}`}>
            <button onClick={() => onOpen(r.key)}>
              <span className="stampdisc"><Stamp name={r.first.stamp} size={30} color={r.who.ink} /></span>
              <span className="stack gap2 grow">
                <span style={{ ...fontStyle(r.who.font, 17), color: '#2A2733' }}>{r.first.label || 'A first'}</span>
                <span className="tiny">{shortDate(r.key)}{!r.mine && ` · ${r.who.name || 'Partner'}`}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
