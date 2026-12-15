// Works out which "add to Home Screen" steps fit this phone and browser.
export function detectPlatform() {
  if (typeof navigator === 'undefined') return 'computer';
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) return /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua) ? 'ios-other' : 'ios-safari';
  if (/Android/.test(ua)) return 'android';
  return 'computer';
}

export const isInstalled = () => typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true);

export const INSTALL = {
  'ios-safari': {
    tab: 'iPhone · Safari',
    steps: ['Open the app link in Safari.', 'Tap the Share button (the square with an arrow).', 'Scroll down and tap “Add to Home Screen,” then “Add.”', 'Open PhenoLuna from its new icon every time. That’s where your notes are kept.'],
  },
  'ios-other': {
    tab: 'iPhone · Chrome, Edge, Firefox',
    steps: ['Open the app link in your browser.', 'Tap Share: in Chrome it’s in the address bar; in Edge and Firefox it’s in the menu.', 'Tap “Add to Home Screen,” then “Add.”', 'Open PhenoLuna from its new icon every time. That’s where your notes are kept.'],
    note: 'Needs iOS 16.4 or later. On older iPhones, use Safari for this step.',
  },
  android: {
    tab: 'Android',
    steps: ['Open the app link in Chrome.', 'Tap the menu (three dots), then “Install app” or “Add to Home screen.”', 'Open PhenoLuna from its new icon every time. That’s where your notes are kept.'],
    note: 'Samsung Internet and Firefox have the same option in their menus.',
  },
  computer: {
    tab: 'Computer',
    steps: ['Open the app link in Chrome, Edge, Safari or Firefox. It works right in the browser.', 'To keep it in your dock or taskbar, use the install icon in the address bar (Chrome, Edge) or File › Add to Dock (Safari).'],
    note: 'A phone is the best fit: it’s with you when you’re outside.',
  },
};
