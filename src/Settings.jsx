import { useRef, useState } from 'react';
import { INKS, FONTS, fontStyle } from './theme.js';
import { Icon } from './icons.jsx';
import { makeBackup, backupFileName, readBackup, restoreOwn, savePartner } from './backup.js';
import { remove } from './db.js';
import { counting, setCounting } from './analytics.js';

export function useLocation(onFound) {
  const [status, setStatus] = useState('');
  const find = () => {
    if (!navigator.geolocation) { setStatus('This phone can’t share its location with the app.'); return; }
    setStatus('Finding you…');
    navigator.geolocation.getCurrentPosition(
      (p) => { setStatus(''); onFound({ lat: Math.round(p.coords.latitude * 100) / 100, lon: Math.round(p.coords.longitude * 100) / 100 }); },
      () => setStatus('Location wasn’t allowed. You can try again, or skip it.'),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 864e5 },
    );
  };
  return [find, status];
}

export function InkAndFont({ settings, onChange }) {
  return (
    <>
      <fieldset className="stack gap8">
        <legend className="label">YOUR INK</legend>
        <div className="inks">
          {INKS.map((i) => (
            <button key={i.color} className={`ink ${settings.ink === i.color ? 'on' : ''}`} aria-pressed={settings.ink === i.color} onClick={() => onChange({ ink: i.color })}>
              <span style={{ background: i.color }} />{i.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="stack gap8">
        <legend className="label">YOUR WRITING</legend>
        {Object.entries(FONTS).map(([k, f]) => (
          <button key={k} className={`fontpick ${settings.font === k ? 'on' : ''}`} aria-pressed={settings.font === k} onClick={() => onChange({ font: k })}>
            <span style={{ ...fontStyle(k, 18), color: settings.ink }}>First daffodil by the mailbox</span>
            <span className="tiny">{f.name}</span>
          </button>
        ))}
      </fieldset>
    </>
  );
}

async function shareOrDownload(blob, name) {
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'PhenoLuna backup' }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return true;
}

export default function Settings({ settings, onChange, partners, onReload, persisted, entryCount }) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const ownRef = useRef(); const theirRef = useRef();
  const [findMe, locStatus] = useLocation((location) => onChange({ location }));

  const backup = async () => {
    setBusy(true); setMsg('');
    try {
      const data = await makeBackup(settings);
      const done = await shareOrDownload(new Blob([JSON.stringify(data)], { type: 'application/json' }), backupFileName(settings));
      if (done) { onChange({ lastBackup: Date.now() }); setMsg('Backup made. Keep it somewhere safe, like Files or iCloud Drive, and send it to anyone who shares your wheel.'); }
    } catch { setMsg('The backup couldn’t be made. Please try again.'); }
    setBusy(false);
  };

  const load = (own) => async (e) => {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    setBusy(true); setMsg('');
    try {
      const data = readBackup(await file.text());
      const same = data.person.id === settings.personId;
      if (own && !same && entryCount > 0) {
        setMsg('That backup was made on a different wheel, and this phone already has entries. To see it alongside yours, use “Add someone’s wheel.”');
      } else if (own || same) {
        // On a new phone, restoring your backup makes this phone your wheel again.
        if (!same) await onChange({ personId: data.person.id, name: data.person.name || settings.name, ink: data.person.ink || settings.ink, font: data.person.font || settings.font });
        const n = await restoreOwn(data);
        setMsg(n ? `Brought back ${n} ${n === 1 ? 'day' : 'days'} from your backup.` : 'Everything in that backup is already here.');
      } else {
        const p = await savePartner(data);
        setMsg(`${p.name}’s wheel is added. Switch to “Both” on the wheel to see it.`);
      }
      await onReload();
    } catch (err) { setMsg(err.message || 'That file couldn’t be read.'); }
    setBusy(false);
  };

  const days = settings.lastBackup ? Math.floor((Date.now() - settings.lastBackup) / 864e5) : null;
  return (
    <div className="page">
      <header className="pagehead"><h1 className="serif">Settings</h1></header>
      <section className="card light stack gap16">
        <div className="stack gap4">
          <label className="label" htmlFor="name">YOUR NAME</label>
          <input id="name" className="field" value={settings.name} onChange={(e) => onChange({ name: e.target.value })} placeholder="Shown on shared and printed wheels" />
        </div>
        <InkAndFont settings={settings} onChange={onChange} />
      </section>

      <section className="card light stack gap8">
        <h2 className="label">LOCATION</h2>
        <p className="small">{settings.location ? `Sunrise, sunset and moon times are for ${settings.location.lat}, ${settings.location.lon}.` : 'Add your location for sunrise, sunset, moonrise and moonset. It stays on this phone.'}</p>
        <div className="row gap8">
          <button className="btn" onClick={findMe}><Icon name="location" size={18} />{settings.location ? 'Update' : 'Use my location'}</button>
          {settings.location && <button className="btn ghost" onClick={() => onChange({ location: null })}>Remove</button>}
        </div>
        {locStatus && <p className="small" role="status">{locStatus}</p>}
      </section>

      <section className="card light stack gap8">
        <h2 className="label">BACKUP AND SHARING</h2>
        <p className="small">Your wheel lives only on this phone. Save a backup now and then. The same file lets someone else see your wheel in their app.</p>
        <p className="small">{days === null ? 'No backup yet.' : days === 0 ? 'Last backup: today.' : `Last backup: ${days} ${days === 1 ? 'day' : 'days'} ago.`}</p>
        <button className="btn" disabled={busy} onClick={backup}><Icon name="save" size={18} />Save a backup</button>
        <label className="btn ghost"><Icon name="open" size={18} />Add someone’s wheel<input ref={theirRef} type="file" accept="application/json,.json" onChange={load(false)} /></label>
        <label className="btn ghost"><Icon name="open" size={18} />Restore from my backup<input ref={ownRef} type="file" accept="application/json,.json" onChange={load(true)} /></label>
        {msg && <p className="small note" role="status">{msg}</p>}
        {partners.length > 0 && (
          <ul className="partners">
            {partners.map((p) => (
              <li key={p.id}>
                <span className="dot" style={{ background: p.ink }} />
                <span className="grow">{p.name}<br /><span className="tiny">Updated {new Date(p.exportedAt || p.importedAt).toLocaleDateString()}</span></span>
                <RemovePartner onRemove={async () => { await remove('partners', p.id); await onReload(); }} />
              </li>
            ))}
          </ul>
        )}
        <p className="tiny">To see someone’s newest entries, ask them for a fresh backup and add it again. It replaces their older copy.</p>
      </section>

      <section className="card light stack gap8">
        <h2 className="label">PRINTING (IN DEVELOPMENT)</h2>
        <p className="small">After a full year, you’ll have printing options: your own wheel as a poster, one wheel for two people in both your inks, or a booklet of every note. The “line for the printed wheel” on each day is what shows on the poster.</p>
      </section>

      <section className="card light stack gap8">
        <h2 className="label">KEEPING IT SAFE</h2>
        <p className="small">Add PhenoLuna to your Home Screen and open it from there: your phone then keeps its data for good. <a href="./about/#install">How to add it</a></p>
        <p className="tiny">{persisted ? 'This phone has agreed to keep PhenoLuna’s storage.' : 'Storage isn’t locked in yet. Opening from the Home Screen helps.'}</p>
        <CountVisits />
        <p className="tiny">Moon, sun and season times are worked out on this phone. Nothing you write is sent anywhere. <a href="./about/#privacy">Privacy</a> · <a href="./about/">About PhenoLuna</a></p>
      </section>
    </div>
  );
}

function CountVisits() {
  const [on, setOn] = useState(counting);
  const change = (e) => { setCounting(e.target.checked); setOn(e.target.checked); };
  return <label className="check"><input type="checkbox" checked={on} onChange={change} />Count my visits (anonymous, no cookies)</label>;
}

function RemovePartner({ onRemove }) {
  const [sure, setSure] = useState(false);
  return <button className="link small" onClick={() => (sure ? onRemove() : setSure(true))} onBlur={() => setSure(false)}>{sure ? 'Tap again to remove' : 'Remove'}</button>;
}
