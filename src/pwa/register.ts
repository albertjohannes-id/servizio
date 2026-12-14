import { Platform } from 'react-native';

const DISMISS_KEY = 'servizio_v1_install_dismissed';
const DISMISS_MS = 30 * 24 * 60 * 60 * 1000;

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

export type InstallKind =
  | 'installed'
  | 'native'
  | 'ios-iphone'
  | 'ios-ipad'
  | 'ios-other'
  | 'in-app'
  | 'android'
  | 'desktop';

let listening = false;
let deferred: BeforeInstallPromptEvent | null = null;
let accepted = false;
const subscribers = new Set<() => void>();

function notify() {
  subscribers.forEach((fn) => fn());
}

export function subscribeInstall(fn: () => void): () => void {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

export function isInstalledApp(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    accepted ||
    nav.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches
  );
}

/** iPadOS Safari reports itself as a Mac. A touch Mac can match this too. */
function appleForm(): 'iphone' | 'ipad' | null {
  const ua = window.navigator.userAgent;
  if (/iPhone|iPod/i.test(ua)) return 'iphone';
  if (/iPad/i.test(ua)) return 'ipad';
  const touchMac =
    window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  if (!touchMac) return null;
  return 'ipad';
}

export function installKind(): InstallKind {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return 'installed';
  if (isInstalledApp()) return 'installed';
  const ua = window.navigator.userAgent;
  if (/FBAN|FBAV|Instagram|Line\/|MicroMessenger|Twitter/i.test(ua)) return 'in-app';
  const apple = appleForm();
  if (apple) {
    const otherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua);
    if (otherBrowser) return 'ios-other';
    return apple === 'ipad' ? 'ios-ipad' : 'ios-iphone';
  }
  if (deferred) return 'native';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export function installDismissed(): boolean {
  if (typeof localStorage === 'undefined') return false;
  const raw = localStorage.getItem(DISMISS_KEY);
  if (!raw) return false;
  const at = Number(raw);
  return Number.isFinite(at) && Date.now() - at < DISMISS_MS;
}

export function dismissInstallPrompt(): void {
  localStorage.setItem(DISMISS_KEY, String(Date.now()));
  notify();
}

export async function promptNativeInstall(): Promise<boolean> {
  if (!deferred) return false;
  const pending = deferred;
  deferred = null;
  await pending.prompt();
  const choice = await pending.userChoice;
  if (choice.outcome === 'accepted') accepted = true;
  notify();
  return choice.outcome === 'accepted';
}

export function hasNativeInstallPrompt(): boolean {
  return deferred !== null;
}

export function listenForInstallPrompt(): void {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || listening) return;
  listening = true;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferred = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    accepted = true;
    deferred = null;
    notify();
  });
}

function addHead(html: string, marker: string) {
  if (document.head.querySelector(`[data-servizio="${marker}"]`)) return;
  const wrap = document.createElement('template');
  wrap.innerHTML = html.trim();
  const node = wrap.content.firstElementChild;
  if (!node) return;
  node.setAttribute('data-servizio', marker);
  document.head.appendChild(node);
}

/** Runtime tags, so a dev session and the first paint after hydration both advertise the PWA. */
export function installPwaDocument(): void {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  if (!document.querySelector('link[rel="manifest"]')) {
    addHead('<link rel="manifest" href="/manifest.webmanifest" />', 'manifest');
  }
  if (!document.querySelector('link[rel="apple-touch-icon"]')) {
    addHead('<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />', 'apple-icon');
  }
  if (!document.querySelector('meta[name="apple-mobile-web-app-capable"]')) {
    addHead('<meta name="mobile-web-app-capable" content="yes" />', 'web-app');
    addHead('<meta name="apple-mobile-web-app-capable" content="yes" />', 'apple-capable');
    addHead('<meta name="apple-mobile-web-app-status-bar-style" content="default" />', 'apple-status');
    addHead('<meta name="apple-mobile-web-app-title" content="Servizio" />', 'apple-title');
  }
  const viewport = document.querySelector('meta[name="viewport"]');
  const content = viewport?.getAttribute('content') ?? '';
  if (viewport && !content.includes('viewport-fit=cover')) {
    viewport.setAttribute('content', `${content}, viewport-fit=cover`.replace(/^, /, ''));
  }
}

export function registerServiceWorker(): void {
  if (Platform.OS !== 'web' || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  // Expo's dev server must not keep a worker, or it serves a stale bundle.
  if (location.port === '8081' || location.port === '8082' || location.port === '8083') return;
  const secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (!secure) return;
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  }
  void navigator.serviceWorker.register('/sw.js', { scope: '/' });
}
