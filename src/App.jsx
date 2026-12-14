import { useCallback, useEffect, useMemo, useState } from 'react';
import { getWheel, wheelYearFor, keyOf, longDate, shortDate, timeText, dayInfo } from './astro.js';
import { getAll, put, remove, loadSettings, saveSettings, isEmptyEntry, askToPersist } from './db.js';
import { Icon, Moon } from './icons.jsx';
import Wheel from './Wheel.jsx';
import DayPage from './DayPage.jsx';
import Wonders from './Wonders.jsx';
import Settings, { InkAndFont, useLocation } from './Settings.jsx';
import { detectPlatform, isInstalled, INSTALL } from './install.js';

const QUARTER = ['New moon', 'First quarter', 'Full moon', 'Last quarter'];

function upcoming(fromKey, count) {
  const y = wheelYearFor(fromKey);
  const list = [];
  for (const w of [getWheel(y - 1), getWheel(y), getWheel(y + 1)]) {
    for (const q of w.quarters) list.push({ key: q.key, time: q.time, what: q.quarter === 2 ? `Full ${w.fulls.find((f) => f.key === q.key)?.name || 'moon'}` : QUARTER[q.quarter] });
    for (const s of w.sabbats) list.push({ key: s.key, time: s.time, what: `${s.name} · ${s.sub}` });
    for (const e of w.eclipses) list.push({ key: e.key, time: e.time, what: `${e.kind[0].toUpperCase()}${e.kind.slice(1)}` });
  }
  return list.filter((x) => x.key >= fromKey).sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0)).slice(0, count);
}

function useToday() {
  const [today, setToday] = useState(() => keyOf(new Date()));
  useEffect(() => {
    const tick = () => setToday(keyOf(new Date()));
    const id = setInterval(tick, 60000);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick); };
  }, []);
  return today;
}


function Welcome({ settings, onChange, onDone }) {
  const [findMe, status] = useLocation((location) => onChange({ location }));
  return (
    <div className="page welcome">
      <header className="pagehead">
        <Moon size={64} angle={150} lit={0.93} label="" />
        <h1 className="serif">Welcome to PhenoLuna</h1>
        <p className="muted small name-note"><em>Phenology</em>, from the Greek for “to appear”: noticing when things appear in nature. <em>Luna</em>, the moon that keeps time with them.</p>
        <p className="muted">A place to notice the natural world: a painted sky, the first daffodil, a day that threatened rain and never did. One small note a day, from one winter solstice to the next, with the moon and the seasons around it. Everything you write stays on this phone. <a href="./about/">About PhenoLuna</a></p>
      </header>
      <section className="card light stack gap16">
        <div className="stack gap4">
          <label className="label" htmlFor="wname">YOUR NAME</label>
          <input id="wname" className="field" value={settings.name} onChange={(e) => onChange({ name: e.target.value })} placeholder="First name" />
        </div>
        <InkAndFont settings={settings} onChange={onChange} />
        <div className="stack gap8">
          <span className="label">YOUR LOCATION</span>
          <p className="small">For sunrise, sunset and moonrise times. It never leaves this phone.</p>
          {settings.location ? <p className="small">Location saved.</p> : <button className="btn ghost" onClick={findMe}><Icon name="location" size={18} />Use my location</button>}
          {status && <p className="small" role="status">{status}</p>}
        </div>
        {!isInstalled() && (
          <div className="small note">
            <strong>Add it to your Home Screen</strong> so it opens like an app and your phone keeps your notes safe.
            <ol className="steps">{INSTALL[detectPlatform()].steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <a href="./about/#install">Other phones and browsers</a>
          </div>
        )}
        <button className="btn gold" onClick={onDone}>Begin</button>
      </section>
    </div>
  );
}

export default function App() {
  const today = useToday();
  const [settings, setSettings] = useState(null);
  const [entries, setEntries] = useState({});
  const [partners, setPartners] = useState([]);
  const [tab, setTab] = useState('wheel');
  const [dayKey, setDayKey] = useState(null);
  const [persisted, setPersisted] = useState(false);

  const reload = useCallback(async () => {
    const list = await getAll('entries');
    setEntries(Object.fromEntries(list.map((e) => [e.date, e])));
    const ps = await getAll('partners');
    setPartners(ps.map((p) => ({ ...p, byDate: Object.fromEntries((p.entries || []).filter((e) => !isEmptyEntry({ note: '', media: [], ...e })).map((e) => [e.date, e])) })));
    setSettings(await loadSettings());
  }, []);
  useEffect(() => { reload(); askToPersist().then(setPersisted); }, [reload]);

  const change = useCallback(async (patch) => {
    setSettings((s) => { const next = { ...s, ...patch }; saveSettings(next); return next; });
  }, []);

  const saveEntry = useCallback(async (entry) => {
    if (isEmptyEntry(entry)) {
      await remove('entries', entry.date);
      setEntries((m) => { const n = { ...m }; delete n[entry.date]; return n; });
    } else {
      await put('entries', entry);
      setEntries((m) => ({ ...m, [entry.date]: entry }));
    }
  }, []);

  const year = wheelYearFor(today);
  const wheel = getWheel(year);
  const startedYet = today >= wheel.startKey;
  const homeKey = startedYet ? today : wheel.startKey;
  const info = useMemo(() => settings && dayInfo(homeKey, settings.location), [homeKey, settings]);
  const coming = useMemo(() => upcoming(today, 4), [today]);

  if (!settings) return <div className="loading" aria-busy="true" />;
  if (!settings.onboarded) return <Welcome settings={settings} onChange={change} onDone={() => change({ onboarded: true })} />;

  const open = (key) => { setDayKey(key); setTab('day'); window.scrollTo(0, 0); };
  const showPartners = !!settings.showPartners && partners.length > 0;
  const count = Object.keys(entries).length;
  const sinceBackup = settings.lastBackup ? (Date.now() - settings.lastBackup) / 864e5 : Infinity;

  return (
    <div className="app">
      <main>
        {tab === 'wheel' && (
          <div className="page">
            <header className="homehead">
              <div>
                <h1 className="serif">PhenoLuna</h1>
                <p className="muted small">A nature & moon journal · {shortDate(wheel.startKey)}, {wheel.startKey.slice(0, 4)} – {shortDate(wheel.endKey)}, {wheel.endKey.slice(0, 4)}</p>
              </div>
              {partners.length > 0 && (
                <div className="toggle" role="group" aria-label="Whose entries to show">
                  <button aria-pressed={!showPartners} className={!showPartners ? 'on' : ''} onClick={() => change({ showPartners: false })}>Mine</button>
                  <button aria-pressed={showPartners} className={showPartners ? 'on' : ''} onClick={() => change({ showPartners: true })}>Both</button>
                </div>
              )}
            </header>
            <Wheel year={year} todayKey={today} entries={entries} partners={partners} showPartners={showPartners} ink={settings.ink} onPick={open} />
            {count > 0 && sinceBackup > 7 && (
              <button className="banner" onClick={() => setTab('settings')}>
                {settings.lastBackup ? `It’s been ${Math.floor(sinceBackup)} days since your last backup.` : 'You haven’t saved a backup yet.'} Tap to save one.
              </button>
            )}
            <section className="card sky">
              <div className="row gap16 center">
                <Moon size={44} angle={info.angle} lit={info.lit} label={`${info.phase}, ${Math.round(info.lit * 100)} percent lit`} />
                <div className="stack gap2">
                  <span className="eyebrow">{startedYet ? 'TODAY' : 'THE WHEEL BEGINS'}{info.sabbat ? ` · ${info.sabbat.name.toUpperCase()}` : ''}</span>
                  <span className="serif big">{longDate(homeKey)}</span>
                  <span className="muted small">{info.sabbat?.time ? `${info.sabbat.sub} ${timeText(info.sabbat.time)} · ` : ''}{info.phase}, {Math.round(info.lit * 100)}% lit</span>
                </div>
              </div>
              <button className="btn gold" onClick={() => open(homeKey)}>{startedYet ? 'Write today’s page' : 'Open the solstice page'}</button>
            </section>
            <section className="coming">
              <h2 className="label">COMING UP</h2>
              {coming.map((c) => (
                <button key={c.key + c.what} className="comingrow" onClick={() => open(c.key)}>
                  <span>{c.what}</span><span className="muted">{shortDate(c.key)}{c.time ? ` · ${timeText(c.time)}` : ''}</span>
                </button>
              ))}
            </section>
          </div>
        )}
        {tab === 'day' && (
          <DayPage dayKey={dayKey || homeKey} settings={settings} entry={entries[dayKey || homeKey]} partners={partners} showPartners={partners.length > 0} onSave={saveEntry} onNav={(k) => { setDayKey(k); window.scrollTo(0, 0); }} />
        )}
        {tab === 'wonders' && <Wonders wheel={wheel} entries={entries} settings={settings} partners={partners} showPartners={partners.length > 0} onOpen={open} />}
        {tab === 'settings' && <Settings settings={settings} onChange={change} partners={partners} onReload={reload} persisted={persisted} entryCount={count} />}
      </main>
      <nav className="tabs" aria-label="Sections">
        {[['wheel', 'Wheel'], ['today', 'Today'], ['wonders', 'Wonders'], ['settings', 'Settings']].map(([k, label]) => {
          const active = k === 'today' ? tab === 'day' : tab === k;
          return (
            <button key={k} aria-current={active ? 'page' : undefined} className={active ? 'on' : ''} onClick={() => { if (k === 'today') open(homeKey); else { setTab(k); window.scrollTo(0, 0); } }}>
              <Icon name={k} />{label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
