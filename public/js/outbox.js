// Rezultatele care nu au putut fi trimise (fără internet) se păstrează și se trimit când revine conexiunea.
import { api } from './api.js';
import { toast } from './ui.js';

const KEY = 'je:outbox';
const citeste = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]') || [];
  } catch {
    return [];
  }
};
const scrie = (l) => localStorage.setItem(KEY, JSON.stringify(l.slice(-300)));

/** Pune o cerere POST în așteptare. `local`: o sesiune de joc pornită fără internet (id-ul ei provizoriu). */
export function pune(url, body, local) {
  scrie([...citeste(), { url, body, t: Date.now(), ...(local ? { local } : {}) }]);
}

// Sesiunile pornite fără internet au un id provizoriu („L…”); când se creează pe server, îl înlocuim cu cel adevărat.
const MAP = 'je:outbox-sesiuni';
const sesiuni = () => {
  try {
    return JSON.parse(localStorage.getItem(MAP) || '{}') || {};
  } catch {
    return {};
  }
};
const cuIdAdevarat = (url) => url.replace(/\/sessions\/(L\d+)\//, (m, id) => (sesiuni()[id] ? `/sessions/${sesiuni()[id]}/` : m));
export const esteLocala = (id) => /^L\d+$/.test(String(id));
export const asteapta = (prefix = '') => citeste().filter((x) => x.url.startsWith(prefix)).length;

let ruleaza = false;
/** Trimite cererile în așteptare, în ordine. Întoarce câte au rămas. */
export async function trimite() {
  if (ruleaza) return citeste().length;
  ruleaza = true;
  let trimise = 0;
  try {
    for (;;) {
      const [x] = citeste();
      if (!x) break;
      try {
        if (/\/sessions\/L\d+\//.test(cuIdAdevarat(x.url))) {
          // sesiunea provizorie nu a putut fi creată pe server: rezultatele ei nu mai au unde merge
          throw Object.assign(new Error('sesiune lipsă'), { status: 404 });
        }
        const r = await api.post(cuIdAdevarat(x.url), x.body);
        if (x.local && r?.session?.id) localStorage.setItem(MAP, JSON.stringify({ ...sesiuni(), [x.local]: r.session.id }));
        if (!x.local) trimise++;
      } catch (e) {
        if (e.status === 0 || e.status === 401) break; // tot fără internet / delogat: mai încercăm
        // refuzată de server (ex. sesiune prea veche): o scoatem, ca să nu le blocheze pe celelalte
      }
      scrie(citeste().slice(1));
    }
  } finally {
    ruleaza = false;
  }
  if (trimise) toast(`Internetul a revenit: ${trimise === 1 ? 'un rezultat a fost salvat' : `${trimise} rezultate au fost salvate`}. ✅`);
  return citeste().length;
}

/** POST care, dacă nu e internet, se păstrează și se trimite mai târziu. Întoarce null dacă a rămas în așteptare. */
export async function postSauAsteapta(url, body) {
  // întâi cele vechi, ca ordinea să se păstreze
  if (citeste().length && (await trimite())) {
    pune(url, body);
    return null;
  }
  url = cuIdAdevarat(url);
  if (/\/sessions\/L\d+\//.test(url)) {
    pune(url, body);
    return null;
  }
  try {
    return await api.post(url, body);
  } catch (e) {
    if (e.status !== 0) throw e;
    pune(url, body);
    return null;
  }
}

window.addEventListener('online', () => trimite());
setInterval(() => citeste().length && navigator.onLine !== false && trimite(), 30_000);
if (citeste().length) setTimeout(trimite, 2000);
