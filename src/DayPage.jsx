import { useEffect, useRef, useState } from 'react';
import { dayInfo, longDate, timeText, addDays, getWheel, wheelYearFor } from './astro.js';
import { Icon, Moon, Stamp } from './icons.jsx';
import { STAMP_GROUPS, groupOfStamp, stampLabel, fontStyle, PRINT_LIMIT, autoPrintLine, printLineOf, wonderOf, promptFor } from './theme.js';
import { emptyEntry } from './db.js';
import { saveMedia, deleteMedia, shrinkImage, useMediaUrl, canTranscribe, startDictation, appendSpoken } from './media.js';

const hm = (ms) => `${Math.floor(ms / 36e5)} h ${Math.round((ms % 36e5) / 6e4)} m`;

function SkyCard({ info }) {
  const events = [];
  if (info.sabbat) events.push(`${info.sabbat.name} · ${info.sabbat.sub}${info.sabbat.time ? ` at ${timeText(info.sabbat.time)}` : ''}`);
  if (info.full) events.push(`Full ${info.full.name.replace(' Moon', '')} Moon at ${timeText(info.full.time)}${info.full.blue ? ' · blue moon' : ''}`);
  else if (info.quarter) events.push(`${info.phase} at ${timeText(info.quarter.time)}`);
  if (info.eclipse) events.push(`${info.eclipse.kind[0].toUpperCase()}${info.eclipse.kind.slice(1)} at ${timeText(info.eclipse.time)}`);
  const toFull = info.full ? 'Full tonight' : info.daysToFull === 1 ? `${info.nextFull.name} tomorrow` : `${info.nextFull.name} in ${info.daysToFull} days`;
  return (
    <section className="card sky">
      <div className="row gap16 center">
        <Moon size={76} angle={info.angle} lit={info.lit} label={`${info.phase}, ${Math.round(info.lit * 100)} percent lit`} />
        <div className="stack gap2">
          <span className="serif big">{info.phase}</span>
          <span className="muted">{Math.round(info.lit * 100)}% lit · {toFull}</span>
          {info.moon && <span className="muted">Moonrise {timeText(info.moon.rise)} · Moonset {timeText(info.moon.set)}</span>}
        </div>
      </div>
      {events.map((e) => <div key={e} className="chip">{e}</div>)}
      {info.sun ? (
        <div className="grid3 muted small">
          <div>Sunrise<br /><span className="value">{timeText(info.sun.rise)}</span></div>
          <div>Sunset<br /><span className="value">{timeText(info.sun.set)}</span></div>
          <div>Daylight<br /><span className="value">{info.daylight ? hm(info.daylight) : '—'}</span></div>
        </div>
      ) : <p className="muted small">Add your location in Settings to see sunrise, sunset, moonrise and moonset.</p>}
    </section>
  );
}

function MediaItem({ id, onRemove, partnerMedia }) {
  const m = useMediaUrl(id, partnerMedia);
  const [sure, setSure] = useState(false);
  if (!m) return null;
  return (
    <figure className="media">
      {m.kind === 'voice'
        ? <audio controls src={m.url} preload="metadata" aria-label={`Voice note, ${m.seconds || ''} seconds`} />
        : <img src={m.url} alt={m.kind === 'sketch' ? 'Sketch' : 'Photo'} />}
      {onRemove && (
        <button className="link small" onClick={() => (sure ? onRemove(id) : setSure(true))} onBlur={() => setSure(false)}>
          {sure ? 'Tap again to remove' : 'Remove'}
        </button>
      )}
    </figure>
  );
}

function PartnerPage({ partner, entry }) {
  return (
    <section className="paper" style={{ '--ink': partner.ink }}>
      <div className="row between"><span className="label">{(partner.name || 'Partner').toUpperCase()}’S PAGE</span></div>
      {wonderOf(entry) && (
        <div className="first">
          <Stamp name={wonderOf(entry).stamp} size={32} color={partner.ink} />
          <div className="stack gap2">
            {wonderOf(entry).first && <span className="label">A FIRST OF THE YEAR</span>}
            <span style={fontStyle(partner.font, 18)}>{wonderOf(entry).label}</span>
          </div>
        </div>
      )}
      {entry.note && <p className="hand" style={fontStyle(partner.font)}>{entry.note}</p>}
      {(entry.media || []).map((id) => <MediaItem key={id} id={id} partnerMedia={partner.media} />)}
    </section>
  );
}

export default function DayPage({ dayKey, settings, entry: saved, partners, showPartners, onSave, onNav }) {
  const info = dayInfo(dayKey, settings.location);
  const [entry, setEntry] = useState(saved || emptyEntry(dayKey));
  const [stampsOpen, setStampsOpen] = useState(false);
  const [stampGroup, setStampGroup] = useState(null);
  const [listening, setListening] = useState(null);
  const [heard, setHeard] = useState('');
  const [problem, setProblem] = useState('');
  const timer = useRef();
  const latest = useRef(entry);
  const w = getWheel(wheelYearFor(dayKey));
  const index = w.index.get(dayKey);

  useEffect(() => { const e = saved || emptyEntry(dayKey); setEntry(e); latest.current = e; setStampsOpen(false); setProblem(''); }, [dayKey]); // eslint-disable-line react-hooks/exhaustive-deps
  // Save anything still waiting when leaving the day.
  useEffect(() => () => { if (timer.current) { clearTimeout(timer.current); onSave(latest.current); } }, [dayKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const change = (patch, now = false) => {
    const next = { ...latest.current, ...patch, updatedAt: Date.now() };
    setEntry(next);
    latest.current = next;
    clearTimeout(timer.current);
    if (now) { timer.current = null; onSave(next); } else timer.current = setTimeout(() => { timer.current = null; onSave(next); }, 600);
  };

  const addFile = (kind) => async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const id = await saveMedia(await shrinkImage(file), kind, dayKey);
      change({ media: [...latest.current.media, id] }, true);
    } catch { setProblem('That picture couldn’t be added. Try another one.'); }
  };

  // Voice: what you say is typed into the note.
  const toggleVoice = () => {
    setProblem('');
    if (listening) { listening.stop(); return; }
    try {
      setListening(startDictation({
        onFinal: (text) => { if (latest.current.date === dayKey) change({ note: appendSpoken(latest.current.note, text) }); },
        onInterim: setHeard,
        onEnd: (trouble) => { setListening(null); if (timer.current) { clearTimeout(timer.current); timer.current = null; onSave(latest.current); } if (trouble) setProblem(trouble); },
      }));
    } catch { setProblem('Voice to text isn’t available here. Tap the microphone on your keyboard instead.'); }
  };
  useEffect(() => () => listening?.stop(), [dayKey, listening]);

  const wonder = wonderOf(entry);
  // The stamped highlight of the day: any wonder, and maybe a first.
  const setWonder = (patch, now) => {
    const current = wonderOf(latest.current) || { label: '', stamp: 'sunset', first: false };
    change({ wonder: { ...current, ...patch }, first: null }, now);
  };
  const removeMedia = async (id) => { change({ media: latest.current.media.filter((x) => x !== id) }, true); await deleteMedia(id); };
  const line = printLineOf(entry);
  const over = line.length - PRINT_LIMIT;
  const theirs = showPartners ? partners.filter((p) => p.byDate[dayKey]) : [];

  return (
    <div className="page">
      <header className="daynav">
        <button className="iconbtn" aria-label="Previous day" onClick={() => onNav(addDays(dayKey, -1))}><Icon name="left" /></button>
        <div className="center-text">
          <h1 className="serif">{longDate(dayKey)}</h1>
          <p className="muted small">{dayKey.slice(0, 4)}{index !== undefined && ` · Day ${index + 1} of ${w.days.length}`}</p>
        </div>
        <button className="iconbtn" aria-label="Next day" onClick={() => onNav(addDays(dayKey, 1))}><Icon name="right" /></button>
      </header>

      <SkyCard info={info} />

      <section className="paper" style={{ '--ink': settings.ink }}>
        <div className="row between">
          <span className="label">MY PAGE</span>
          <span className="tiny">Saved on this phone</span>
        </div>
        <label className="sr" htmlFor="note">Today’s note</label>
        <textarea id="note" className="hand" style={fontStyle(settings.font)} rows={5} value={entry.note} placeholder={promptFor(dayKey)} onChange={(e) => change({ note: e.target.value })} />
        <div className="stack gap4">
          <label className="tiny" htmlFor="printline">Line for the printed wheel</label>
          <input id="printline" className="printline" value={entry.printLine ?? ''} placeholder={autoPrintLine(entry) || 'A few words for the poster'} onChange={(e) => change({ printLine: e.target.value })} />
          <span className={`tiny ${over > 0 ? 'warn' : ''}`}>{line ? (over > 0 ? `${over} characters too long for the print` : (entry.printLine ?? '').trim() ? `Fits on the print · ${PRINT_LIMIT - line.length} left` : 'Filled in for you. Type here to change it.') : 'Filled in from your note, or type your own.'}</span>
        </div>

        {wonder ? (
          <div className="first">
            <button className="stampbtn" aria-label="Change stamp" onClick={() => setStampsOpen(!stampsOpen)}><Stamp name={wonder.stamp} size={36} color={settings.ink} /></button>
            <div className="stack gap4 grow">
              <label className="label" htmlFor="wonderlabel">{wonder.first ? 'A FIRST OF THE YEAR' : 'SOMETHING I NOTICED'}</label>
              <input id="wonderlabel" className="hand firstinput" style={fontStyle(settings.font, 17)} value={wonder.label} placeholder={wonder.first ? 'First daffodil' : 'A painted sky at sunset'} onChange={(e) => setWonder({ label: e.target.value })} />
              <label className="check"><input type="checkbox" checked={!!wonder.first} onChange={(e) => setWonder({ first: e.target.checked }, true)} />It’s a first of the year</label>
            </div>
            <button className="iconbtn" aria-label="Remove the stamp" onClick={() => { change({ wonder: null, first: null }, true); setStampsOpen(false); }}><Icon name="close" size={18} /></button>
          </div>
        ) : null}
        {stampsOpen && (
          <div className="stamps" role="group" aria-label="Choose a stamp">
            <div className="stampgroups full" role="tablist">
              {STAMP_GROUPS.map((g, gi) => {
                const on = gi === (stampGroup ?? groupOfStamp(wonder?.stamp));
                return <button key={g.name} role="tab" aria-selected={on} className={`sgroup ${on ? "on" : ""}`} onClick={() => setStampGroup(gi)}>{g.name}</button>;
              })}
            </div>
            {STAMP_GROUPS[stampGroup ?? groupOfStamp(wonder?.stamp)].stamps.map((s) => (
              <button key={s} className={`stampbtn ${wonder?.stamp === s ? 'on' : ''}`} aria-pressed={wonder?.stamp === s} onClick={() => { setWonder({ stamp: s }, true); setStampsOpen(false); setStampGroup(null); }}>
                <Stamp name={s} size={30} color={settings.ink} /><span>{stampLabel(s)}</span>
              </button>
            ))}
            <p className="tiny full">New stamps are added from time to time.</p>
          </div>
        )}

        {listening && <p className="tiny listening" aria-live="polite">{heard ? `Hearing: “${heard}”` : 'Listening… speak your note, then tap Done.'}</p>}
        {entry.media.map((id) => <MediaItem key={id} id={id} onRemove={removeMedia} />)}
        {problem && <p className="warn small" role="alert">{problem}</p>}
      </section>

      <div className="tools">
        {canTranscribe() && (
          <button className={listening ? 'rec' : ''} onClick={toggleVoice}><Icon name={listening ? 'stop' : 'mic'} />{listening ? 'Done' : 'Voice'}</button>
        )}
        <label className="toolbtn"><Icon name="photo" />Photo<input type="file" accept="image/*" onChange={addFile('photo')} /></label>
        <label className="toolbtn"><Icon name="sketch" />Sketch<input type="file" accept="image/*" onChange={addFile('sketch')} /></label>
        <button onClick={() => { if (!wonder) setWonder({}, true); setStampsOpen(true); }}><Icon name="stamp" />Stamp</button>
      </div>
      <p className="tiny muted pad">{canTranscribe() ? 'Tap Voice and talk: your words are typed into the note.' : 'Tip: tap the microphone on your keyboard to talk instead of type.'}</p>

      {theirs.map((p) => <PartnerPage key={p.id} partner={p} entry={p.byDate[dayKey]} />)}
    </div>
  );
}
