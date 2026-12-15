import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/fraunces/400.css';
import '@fontsource/fraunces/400-italic.css';
import '@fontsource/caveat/500.css';
import './styles.css';
import './about.css';
import { startCounting } from './analytics.js';
import Wheel from './Wheel.jsx';
import { Icon, Moon, Stamp } from './icons.jsx';
import { getWheel, wheelYearFor, keyOf, shortDate, dayInfo } from './astro.js';
import { detectPlatform, INSTALL } from './install.js';
import { PROMPTS } from './theme.js';

const APP = '../';

function Install() {
  const [platform, setPlatform] = useState(detectPlatform());
  const [prompt, setPrompt] = useState(null);
  useEffect(() => {
    const keep = (e) => { e.preventDefault(); setPrompt(e); };
    window.addEventListener('beforeinstallprompt', keep);
    return () => window.removeEventListener('beforeinstallprompt', keep);
  }, []);
  const it = INSTALL[platform];
  return (
    <section id="install" className="section">
      <h2 className="serif">Put it on your phone</h2>
      <p>PhenoLuna is a web app: no App Store needed. Add it to your Home Screen once and it opens like any other app, works without a signal, and your phone keeps your notes safe.</p>
      <div className="tabrow" role="tablist" aria-label="Your phone and browser">
        {Object.entries(INSTALL).map(([k, v]) => (
          <button key={k} role="tab" aria-selected={platform === k} className={platform === k ? 'on' : ''} onClick={() => setPlatform(k)}>{v.tab}</button>
        ))}
      </div>
      <div className="installcard" role="tabpanel">
        <ol className="steps">{it.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        {it.note && <p className="small muted">{it.note}</p>}
        {prompt && platform === 'android' && <button className="btn gold" onClick={() => prompt.prompt()}>Install PhenoLuna</button>}
        <a className="btn gold" href={APP}>Open PhenoLuna</a>
      </div>
    </section>
  );
}

function About() {
  const today = keyOf(new Date());
  const year = wheelYearFor(today);
  const w = getWheel(year);
  const info = dayInfo(today);
  return (
    <div className="about">
      <header className="hero">
        <Moon size={56} angle={info.angle} lit={info.lit} label={`Tonight’s moon: ${info.phase}`} />
        <h1 className="serif">PhenoLuna</h1>
        <p className="eyebrow">A NATURE & MOON JOURNAL</p>
        <p className="lede">Notice the natural world, one small observation a day.</p>
        <p className="muted">From one winter solstice to the next, with the moon and the seasons around it.</p>
        <div className="row gap8 wrap center-row">
          <a className="btn gold" href={APP}>Open PhenoLuna</a>
          <a className="btn outline" href="#install">Add it to your phone</a>
        </div>
      </header>

      <section className="section">
        <h2 className="serif">The name</h2>
        <p><strong><em>Phenology</em></strong> (from the Greek <em>phaino</em>, “to appear”) is the study of when things appear in nature: the first bloom, the returning birds, the first frost, the leaves turning. Gardeners, farmers and naturalists have kept phenology notes for centuries.</p>
        <p><strong><em>Luna</em></strong> is the moon, the oldest calendar there is, keeping time while the seasons turn.</p>
      </section>

      <section className="section">
        <h2 className="serif">Why</h2>
        <p>Most of what happens outside goes by without our noticing. PhenoLuna is a quiet place to stop and write it down: a painted sky at sunset, the first daffodil, a day that threatened rain and never did, the night the frogs started singing.</p>
        <p>A few words is enough. Over a year, the small notes add up to a record of your own patch of the world, turning with the moon and the seasons.</p>
      </section>

      <figure className="wheelfig">
        <Wheel year={year} todayKey={today} entries={{}} partners={[]} showPartners={false} ink="#2B3A67" onPick={() => {}} />
        <figcaption className="small muted">This year’s wheel, {shortDate(w.startKey)}, {w.startKey.slice(0, 4)} to {shortDate(w.endKey)}, {w.endKey.slice(0, 4)}. It starts at the top on the winter solstice and turns clockwise. Every day is a tick, every new and full moon is drawn, and the solstices, equinoxes and cross-quarter days are marked in gold. Your notes appear as dots.</figcaption>
      </figure>

      <section className="section">
        <h2 className="serif">What you can do</h2>
        <div className="features">
          <div className="feature">
            <Icon name="today" size={26} />
            <h3>Write a few words a day</h3>
            <p>Each day offers a gentle question, like “{PROMPTS[0]}” or “{PROMPTS[2]}” Type, or tap the microphone on your keyboard and just talk.</p>
          </div>
          <div className="feature">
            <div className="stamprow"><Stamp name="sunset" size={26} /><Stamp name="cloud" size={26} /><Stamp name="daffodil" size={26} /><Stamp name="bird" size={26} /></div>
            <h3>Stamp what you noticed</h3>
            <p>Mark a day’s wonder with a drawn stamp: a sunset, a rainbow, a butterfly. Tick “first of the year” for the first snow or the first firefly, and find them all again under Wonders.</p>
          </div>
          <div className="feature">
            <Icon name="photo" size={26} />
            <h3>Photos, sketches and voice</h3>
            <p>Add a photo or a picture of your own sketch. Or tap Voice and just talk: your words are typed into the day’s note.</p>
          </div>
          <div className="feature">
            <Moon size={26} angle={110} lit={0.68} label="" />
            <h3>The sky, every day</h3>
            <p>The moon’s phase and how full it is, the named full moons, eclipses, and sunrise, sunset, moonrise and moonset where you are. All worked out on your phone, with no internet needed.</p>
          </div>
          <div className="feature">
            <span className="inkpair" aria-hidden="true"><span style={{ background: '#2B3A67' }} /><span style={{ background: '#A4522E' }} /></span>
            <h3>Keep a wheel together</h3>
            <p>Each person keeps their own wheel in their own ink and handwriting. Send someone your backup file and your notes appear beside theirs.</p>
          </div>
          <div className="feature">
            <Icon name="wheel" size={26} />
            <h3>Print your year <span className="soon">(in development)</span></h3>
            <p>After a full year, you’ll have printing options: a poster of your own wheel with a short line for every day, one wheel for two people in both your inks, or a booklet of every note. Keep writing; the printing comes once your year is done.</p>
          </div>
        </div>
      </section>

      <Install />

      <section id="privacy" className="section">
        <h2 className="serif">Your notes are yours</h2>
        <ul className="plain">
          <li><strong>No account, no sign-in, no ads.</strong></li>
          <li><strong>Everything you write stays on your phone,</strong> including photos and sketches. Nothing is sent to us, and we can’t see it.</li>
          <li><strong>Location</strong> is asked for only to work out sunrise and moon times. It’s rounded and kept on your phone. You can skip it.</li>
          <li><strong>The camera, photos and microphone</strong> are used only when you tap Photo, Sketch or Voice.</li>
          <li><strong>Voice to text</strong> uses your phone’s own speech service, the same one as keyboard dictation, so Apple or Google may process what you say to turn it into words. Only the words are saved, on your phone; no recording is kept.</li>
          <li><strong>Sharing happens only when you choose to.</strong> A backup file goes wherever you send it, and nowhere else.</li>
          <li><strong>Visits are counted, anonymously.</strong> Cloudflare Web Analytics tells us roughly how many people open PhenoLuna and on what kind of device. It uses no cookies and learns nothing about you or your notes. You can turn it off in Settings.</li>
          <li>The app’s files are served by GitHub Pages, which, like any web host, may keep basic visit logs such as IP addresses.</li>
        </ul>
        <p className="small muted">Last updated December 14, 2026.</p>
      </section>

      <section className="section">
        <h2 className="serif">Backups</h2>
        <p>Because there’s no account, your notes live only on your phone. In Settings, tap <strong>Save a backup</strong> every week or so and keep the file in Files, iCloud Drive or Google Drive. On a new phone, <strong>Restore from my backup</strong> brings everything back.</p>
      </section>

      <footer className="foot small muted">
        <p>PhenoLuna is free. Questions or ideas? Write to <a href="mailto:hello@phenoluna.app">hello@phenoluna.app</a>.</p>
        <p>Sky calculations by Astronomy Engine. Typefaces: Fraunces, Inter, Caveat, Kalam and Cormorant Garamond.</p>
      </footer>
    </div>
  );
}

startCounting();
createRoot(document.getElementById('root')).render(<StrictMode><About /></StrictMode>);
