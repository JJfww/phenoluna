// Anonymous visit counts through Cloudflare Web Analytics: no cookies, nothing about the
// person or their notes. Anyone can switch it off for their own phone in Settings, or by
// opening the site once with ?dontcount (handy for the owner's own browsers).

const TOKEN = 'b3026e832cef4ba7a687166d909b4788'; // Cloudflare Web Analytics site token; empty means nothing is counted.
const KEY = 'phenoluna-dont-count';

export function counting() {
  try { return localStorage.getItem(KEY) !== '1'; } catch { return true; }
}

export function setCounting(on) {
  try { on ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, '1'); } catch { /* private mode */ }
}

export function startCounting() {
  try {
    const params = new URLSearchParams(location.search);
    if (params.has('dontcount')) setCounting(false);
    if (params.has('count')) setCounting(true);
  } catch { /* ignore */ }
  if (!TOKEN || !counting() || !import.meta.env.PROD) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN, spa: false }));
  document.head.appendChild(s);
}
